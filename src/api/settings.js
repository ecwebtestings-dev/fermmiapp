import apiClient from "./apiClient";

// Change password
export const changePassword = (passwordData) =>apiClient.patch("/password", passwordData);

// Change username or email
export const updateUsernameOrEmail = (userData) =>apiClient.patch("/usernameOrEmail", userData);

// Delete account
export const deleteAccount = (accountData = {}) =>
  apiClient.delete("/deleteAccount", {
    data: accountData,
  });
