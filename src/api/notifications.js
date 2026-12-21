import axiosClient from "./apiClient";

const notifications = "/notifications";

// Get all notifications
export const getNotifications = (params = {}) =>axiosClient.get(notifications, { params });

// Mark notifications as read
export const markNotificationsAsRead = (notificationData = {}) =>axiosClient.post(`${notifications}/markAsRead`, notificationData);

// Delete a notification
export const deleteNotification = (notificationId) =>axiosClient.delete(`${notifications}/${notificationId}`);
