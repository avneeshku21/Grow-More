/**
 * api.js
 * What: Axios instance pre-configured for the Grow More backend API.
 * Why: Centralises the API base URL and default headers so every service
 *      file imports from one place.  When the backend is ready, only this
 *      file needs to change.
 * Where: src/services/api.js
 */

import axios from 'axios';

// Base URL is read from the .env file.
// During development this points to the local Express server.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

export default api;
