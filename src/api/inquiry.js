import apiClient from "./apiClient";

const INQUIRY_ENDPOINT = "/inquiry";

// Create a new inquiry
export const createInquiry = (inquiryData) =>apiClient.post(INQUIRY_ENDPOINT, inquiryData);

// Get all inquiries
export const getInquiries = (params = {}) =>apiClient.get(INQUIRY_ENDPOINT, { params });

// Update a specific inquiry
export const updateInquiry = (inquiryId, inquiryData) =>apiClient.patch(`${INQUIRY_ENDPOINT}/${inquiryId}`, inquiryData);
