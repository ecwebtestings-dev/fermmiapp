import axiosClient from "./apiClient";


// Send a message to the AI agent
export const sendAIMessage = (messageData) =>axiosClient.post("/ai/chat", messageData);
