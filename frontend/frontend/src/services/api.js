import axios from "axios";

// Backend address. Override with VITE_API_BASE_URL in a .env file if needed.
const BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5001").replace(/\/+$/, "");

export const api = axios.create({ baseURL: `${BASE}/api`, timeout: 8000 });

// Every response is unwrapped to the backend's JSON body: { success, message?, data }.
// Every failure becomes a normal Error with a readable message plus `status`
// (HTTP code, or undefined when the server could not be reached).
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const message = error.response
      ? error.response.data?.message || `Request failed (${status})`
      : error.code === "ECONNABORTED"
        ? "The server took too long to respond. Please try again."
        : "Cannot reach the server. Is the backend running on port 5001?";
    const wrapped = new Error(message);
    wrapped.status = status;
    wrapped.isNetworkError = !error.response;
    return Promise.reject(wrapped);
  }
);
