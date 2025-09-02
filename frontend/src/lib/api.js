import axios from 'axios';

// Use backend URL from env or fallback to localhost
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL,
  withCredentials: true, // set true if using cookies; false if JWT in headers
});

export default api;
