import axiosClient from "./apiClient";


// LOGIN.
export const login = (credentials) =>axiosClient.post("/login", credentials);

// LOGOUT.
export const logout = () => axiosClient.post("/logout");

// GET AUTHENTICATED USER.
export const getMe = () => axiosClient.get("/getMe");
