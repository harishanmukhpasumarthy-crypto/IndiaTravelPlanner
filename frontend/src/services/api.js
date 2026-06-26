// src/services/api.js
import axios from 'axios';

// Get the base API URL from environment variables, fallback to local port
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL
});

export default api;
export { API_BASE_URL };
