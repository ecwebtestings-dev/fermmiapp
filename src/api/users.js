import axiosClient from "./apiClient";

const users_endpoint = "/users";

// Get all users
export const getUsers = (params = {}) =>axiosClient.get(users_endpoint, { params });

// Get user activity
export const getUserActivity = (params = {}) =>axiosClient.get("/userActivity", { params });

// Get a specific user
export const getUserById = (userId) =>axiosClient.get(`${users_endpoint}/${userId}`);

// Update user details
export const updateUser = (userId, userData) =>axiosClient.patch(`${users_endpoint}/update/${userId}`, userData);

// Suspend a user
export const suspendUser = (userId) =>axiosClient.patch(`${users_endpoint}/suspend/${userId}`);

// Promote a user to admin
export const promoteUserToAdmin = (userId) =>axiosClient.patch(`${users_endpoint}/create_admin/${userId}`);

// Demote an admin
export const demoteAdmin = (userId) =>axiosClient.patch(`${users_endpoint}/demote_admin/${userId}`);

// Unsuspend a user
export const unsuspendUser = (userId) =>axiosClient.patch(`${users_endpoint}/unsuspend/${userId}`);
