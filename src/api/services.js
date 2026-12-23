import apiClient from "./apiClient";

const ServiceEndpoint = "/services";

// Get all Service
export const getService = (params = {}) =>apiClient.get(`${ServiceEndpoint}`, { params });

// Create a service
export const createService = (serviceData) =>apiClient.post(`${ServiceEndpoint}`, serviceData);

// Update a service
export const updateService = (serviceId, serviceData) =>apiClient.patch(`${ServiceEndpoint}/${serviceId}`, serviceData);

// Delete a service
export const deleteService = (serviceId) =>apiClient.delete(`${ServiceEndpoint}/${serviceId}`);
