import apiClient from "./apiClient";

const APPOINTMENTS_ENDPOINT = "/appointments";

// Create an appointment
export const createAppointment = (appointmentData) => apiClient.post(APPOINTMENTS_ENDPOINT, appointmentData);

// Get all appointments
export const getAppointments = (params = {}) => apiClient.get(APPOINTMENTS_ENDPOINT, { params });
