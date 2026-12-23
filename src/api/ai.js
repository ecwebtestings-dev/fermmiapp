import apiClient from "./apiClient";


// Send a message to the AI agent
export const sendAIMessage = (messageData) =>apiClient.post("/ai/chat", messageData);
