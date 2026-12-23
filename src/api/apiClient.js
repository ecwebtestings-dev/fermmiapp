import axios from "axios";
import { getToken } from "../utils/Tokenstorage";

// ENDPOINTS THAT DON'T NEED A TOKEN
const PUBLIC_ROUTES = [
  { method: "post", path: "/login" },
  { method: "get", path: "/services" },
  { method: "post", path: "/inquiry" },
  { method: "post", path: "/appointments" },
];

const API_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

if (!API_URL) {
  console.error("VITE_API_URL is missing. Check your environment variables.");
}

// AXIOS INSTANCE
const apiClient = axios.create({
  baseURL: `${API_URL}/v1`,
  timeout: 60000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// CHECK WHETHER A REQUEST IS PUBLIC (METHOD + PATH)
const isPublicRequest = (config) => {
  const path = (config?.url || "").split("?")[0].replace(/\/+$/, "");
  const method = (config?.method || "get").toLowerCase();

  return PUBLIC_ROUTES.some(
    (route) => route.method === method && route.path === path,
  );
};

// GET THE TOKEN ATTACHED TO AN AXIOS REQUEST
const getRequestToken = (config) => {
  const headers = config?.headers;

  const authorization =
    headers?.get?.("Authorization") ??
    headers?.Authorization ??
    headers?.authorization;

  if (!authorization) return null;

  return authorization.replace(/^Bearer\s+/i, "");
};

// ATTACH TOKEN TO PROTECTED REQUESTS ONLY
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token && !isPublicRequest(config)) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// EXTRACT FIELD VALIDATION ERRORS
export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors;

  if (!errors) return {};

  return Object.fromEntries(
    Object.entries(errors).map(([field, messages]) => [
      field,
      Array.isArray(messages) ? messages[0] : String(messages),
    ]),
  );
}

// GET ERROR MESSAGE
export function getErrorMessage(error) {
  if (error?.code === "ECONNABORTED") {
    return "The request timed out. Please try again.";
  }

  if (!error?.response) {
    return "Unable to reach the server. Check your internet and try again.";
  }

  const { status, data } = error.response;

  // SESSION EXPIRATION IS HANDLED BY AUTH CONTEXT
  if ([401, 419].includes(status) && !isPublicRequest(error.config)) {
    return "";
  }

  if (status === 422) {
    const firstFieldError = Object.values(getFieldErrors(error))[0];

    return (
      firstFieldError || data?.message || "Please check the form and try again."
    );
  }

  if (status === 429) {
    return "Too many requests. Please wait and try again.";
  }

  if (status === 401) {
    return data?.message || "Invalid email or password.";
  }

  if (status === 403) {
    return data?.message || "You don't have permission to access this.";
  }

  if (status >= 500) {
    return "Server error. Please try again later.";
  }

  return data?.message || "Something went wrong.";
}

// HANDLE API RESPONSE ERRORS
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    // IGNORE NON-SESSION ERRORS AND PUBLIC REQUESTS
    if (![401, 419].includes(status) || isPublicRequest(error.config)) {
      return Promise.reject(error);
    }

    const requestToken = getRequestToken(error.config);
    const currentToken = getToken();

    // IGNORE REQUESTS BELONGING TO AN OLD SESSION
    if (!currentToken || requestToken !== currentToken) {
      return Promise.reject(error);
    }

    // PREVENT MULTIPLE SESSION-EXPIRATION EVENTS
    if (typeof window !== "undefined" && !window.__fermiSessionExpired) {
      window.__fermiSessionExpired = true;
      window.dispatchEvent(new Event("Fermi:session-expired"));
    }

    return Promise.reject(error);
  },
);

export default apiClient;
