import axiosClient from "./apiClient";

const INQUIRY_ENDPOINT = "/inquiry";

// Create a new inquiry
export const createInquiry = (inquiryData) =>axiosClient.post(INQUIRY_ENDPOINT, inquiryData);

// Get all inquiries
export const getInquiries = (params = {}) =>axiosClient.get(INQUIRY_ENDPOINT, { params });

// Update a specific inquiry
export const updateInquiry = (inquiryId, inquiryData) =>axiosClient.patch(`${INQUIRY_ENDPOINT}/${inquiryId}`, inquiryData);
