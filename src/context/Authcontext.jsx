import { createContext, useContext, useEffect, useState } from "react";

import { login as loginApi, logout as logoutApi, getMe } from "../api/auth";

import {
  getToken,
  getStoredUser,
  saveToken,
  saveUser,
  clearSession,
} from "../utils/Tokenstorage";

import { onSessionExpiry } from "../utils/Sessionevents";

const AuthContext = createContext(null);

// EXTRACT USER FROM API RESPONSE
const extractUser = (response) =>
  response.data?.user ??
  response.data?.data?.user ??
  response.data?.data ??
  response.data;

// EXTRACT TOKEN FROM API RESPONSE
const extractToken = (response) => {
  const data = response?.data?.data ?? response?.data;

  return (
    data?.token?.plainTextToken ??
    (typeof data?.token === "string" ? data.token : null) ??
    data?.access_token ??
    data?.plainTextToken
  );
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  // VERIFY AND RESTORE EXISTING SESSION
  useEffect(() => {
    const initializeAuth = async () => {
      const token = getToken();

      if (!token) {
        setLoading(false);
        return;
      }

      // Restore saved profile while checking the token.
      const savedUser = getStoredUser();

      if (savedUser) {
        setUser(savedUser);
      }

      try {
        const response = await getMe();
        const userData = extractUser(response);

        if (!userData || typeof userData !== "object") {
          throw new Error("Invalid user profile.");
        }

        saveUser(userData);
        setUser(userData);
      } catch (error) {
        const status = error.response?.status;

        // Clear session only when authentication is invalid.
        if (status === 401 || status === 419) {
          clearSession();
          setUser(null);
        } else {
          // Preserve saved session during temporary failures.
          console.error("Unable to verify existing session:", error);

          if (savedUser) {
            setUser(savedUser);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // HANDLE EXPIRED SESSIONS
  useEffect(() => {
    return onSessionExpiry(() => {
      clearSession();
      setUser(null);
      setSessionExpired(true);
    });
  }, []);

  // AUTHENTICATE USING A TOKEN
  const authenticate = async (token, remember = false) => {
    if (!token) {
      throw new Error("No authentication token was returned.");
    }

    saveToken(token, remember);

    setSessionExpired(false);

    if (typeof window !== "undefined") {
      window.__fermiSessionExpired = false;
    }

    try {
      const response = await getMe();
      const userData = extractUser(response);

      if (!userData || typeof userData !== "object") {
        throw new Error("Invalid user profile.");
      }

      saveUser(userData);
      setUser(userData);

      return userData;
    } catch (error) {
      clearSession();
      setUser(null);
      throw error;
    }
  };

  // LOGIN
  const login = async (credentials, remember = false) => {
    const response = await loginApi(credentials);
    const token = extractToken(response);

    return authenticate(token, remember);
  };

  // LOGOUT
  const logout = async () => {
    try {
      if (getToken()) {
        await logoutApi();
      }
    } finally {
      clearSession();
      setUser(null);
      setSessionExpired(false);

      if (typeof window !== "undefined") {
        window.__fermiSessionExpired = false;
      }
    }
  };

  // UPDATE USER PROFILE
  const updateUser = (updatedUser) => {
    if (!updatedUser || typeof updatedUser !== "object") {
      return;
    }

    setUser((currentUser) => {
      if (!currentUser) return null;

      const updatedProfile = {
        ...currentUser,
        ...updatedUser,
      };

      saveUser(updatedProfile);

      return updatedProfile;
    });
  };

  // DISMISS SESSION EXPIRATION MESSAGE
  const dismissSessionTimeout = () => {
    setSessionExpired(false);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    sessionExpired,
    login,
    logout,
    updateUser,
    dismissSessionTimeout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// CUSTOM AUTHENTICATION HOOK
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
};
