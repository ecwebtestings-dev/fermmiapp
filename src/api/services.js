import axiosClient from "./apiClient";

const services = "/services";

// Get all services
export const getServices = (params = {}) =>axiosClient.get(services, { params });

// Create a service
export const createService = (serviceData) =>axiosClient.post(services, serviceData);

// Update a service
export const updateService = (serviceId, serviceData) =>axiosClient.patch(`${services}/${serviceId}`, serviceData);

// Delete a service
export const deleteService = (serviceId) =>axiosClient.delete(`${services}/${serviceId}`);
