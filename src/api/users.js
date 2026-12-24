import apiClient from "./apiClient";

const users_endpoint = "/users";


//CREATE ADMIN
export const createadmin = (adminData) => apiClient.post("/register",adminData);
// Get all users


export const getUsers = (params = {}) =>apiClient.get(users_endpoint, { params });

// Get user activity
export const getUserActivity = (params = {}) =>apiClient.get("/userActivity", { params });

// Get a specific user
export const getUserById = (userId) =>apiClient.get(`${users_endpoint}/${userId}`);

// Update user details
export const updateUser = (userId, userData) =>apiClient.patch(`${users_endpoint}/update/${userId}`, userData);

// Suspend a user
export const suspendUser = (userId) =>apiClient.patch(`${users_endpoint}/suspend/${userId}`);

// Promote a user to admin
export const promoteUserToAdmin = (userId) =>apiClient.patch(`${users_endpoint}/create_admin/${userId}`);

// Demote an admin
export const demoteAdmin = (userId) =>apiClient.patch(`${users_endpoint}/demote_admin/${userId}`);

// Unsuspend a user
export const unsuspendUser = (userId) =>apiClient.patch(`${users_endpoint}/unsuspend/${userId}`);
