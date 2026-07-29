/**
 * adminService.js
 *
 * All admin authentication and dashboard-stat logic lives here so it is
 * never scattered/hard-coded inside individual React components.
 *
 * Replace mock authentication with Spring Boot authentication API during backend integration.
 */

import api from "./api";
import { MOCK_ADMIN_CREDENTIALS, mockDashboardStats } from "../data/mockData";

const MOCK_DELAY = 400;
const SESSION_KEY = "smartWasteAdminSession";

function delay(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY));
}

/**
 * Attempts to log the admin in.
 * Future: POST /api/admin/login  (returns a JWT/session token)
 */
export async function loginAdmin(credentials) {
  const { username, password } = credentials;

  const isValid =
    username === MOCK_ADMIN_CREDENTIALS.username &&
    password === MOCK_ADMIN_CREDENTIALS.password;

  if (!isValid) {
    return delay({ success: false, message: "Invalid username or password." });
  }

  // Store a simple mock session flag. Replace with real token storage later.
  sessionStorage.setItem(SESSION_KEY, "true");

  return delay({ success: true, message: "Login successful." });

  // const response = await api.post("/admin/login", credentials);
  // sessionStorage.setItem(SESSION_KEY, response.data.token);
  // return response.data;
}

/**
 * Checks whether an admin is currently "logged in" (mock session check).
 */
export function isAdminLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

/**
 * Fetches dashboard statistics.
 * Future: GET /api/admin/dashboard
 */
export async function getDashboardStats() {
  return delay({ ...mockDashboardStats });
  // const response = await api.get("/admin/dashboard");
  // return response.data;
}

/**
 * Logs the admin out.
 */
export function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
}
