import apiClient from "./apiClient";


// LOGIN.
export const login = (credentials) =>apiClient.post("/login", credentials);

// LOGOUT.
export const logout = () => apiClient.post("/logout");



// GET AUTHENTICATED USER.
export const getMe = () => apiClient.get("/getMe");
