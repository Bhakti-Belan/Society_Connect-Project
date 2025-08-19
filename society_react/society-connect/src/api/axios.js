// src/api/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9090/api",
});

// Attach JWT to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    // Ensure headers object exists
    config.headers = config.headers || {};
    if (token) {
      // If token already starts with "Bearer ", keep it; else prepend
      config.headers.Authorization = /^Bearer\s/i.test(token)
        ? token
        : `Bearer ${token}`;
    } else {
      // No token → remove header just in case
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: helpful logging on 401s while debugging
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // Uncomment to auto-logout if you want:
      // localStorage.clear();
      // window.location.href = "/login";
      // For now, just pass through
    }
    return Promise.reject(err);
  }
);

export default api;
