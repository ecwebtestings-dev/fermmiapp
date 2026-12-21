import axiosClient from "./apiClient";

const APPOINTMENTS_ENDPOINT = "/appointments";

// Create an appointment
export const createAppointment = (appointmentData) => axiosClient.post(APPOINTMENTS_ENDPOINT, appointmentData);

// Get all appointments
export const getAppointments = (params = {}) => axiosClient.get(APPOINTMENTS_ENDPOINT, { params });
