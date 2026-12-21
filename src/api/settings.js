import axiosClient from "./apiClient";

// Change password
export const changePassword = (passwordData) =>axiosClient.patch("/password", passwordData);

// Change username or email
export const updateUsernameOrEmail = (userData) =>axiosClient.patch("/usernameOrEmail", userData);

// Delete account
export const deleteAccount = (accountData = {}) =>
  axiosClient.delete("/deleteAccount", {
    data: accountData,
  });
