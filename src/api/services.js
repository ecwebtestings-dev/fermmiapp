import apiClient from "./apiClient";

const services = "/services";

// Get all services
export const getServices = (params = {}) =>apiClient.get(services, { params });

// Create a service
export const createService = (serviceData) =>apiClient.post(services, serviceData);

// Update a service
export const updateService = (serviceId, serviceData) =>apiClient.patch(`${services}/${serviceId}`, serviceData);

// Delete a service
export const deleteService = (serviceId) =>apiClient.delete(`${services}/${serviceId}`);
