/**
 * api.js
 *
 * Central Axios instance for all backend communication.
 *
 * Once the Java Spring Boot backend is running, all requests made through
 * this instance will automatically be sent to it. No other file in the
 * project should hard-code the backend URL — always import `api` from here.
 */

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Placeholder for future request interceptor (e.g. attaching admin auth token).
api.interceptors.request.use(
  (config) => {
    // Example for later:
    // const token = localStorage.getItem("adminToken");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Placeholder for future response interceptor (e.g. global error handling).
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default api;
