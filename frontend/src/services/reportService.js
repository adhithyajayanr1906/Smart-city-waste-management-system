/**
 * reportService.js
 *
 * All report-related data operations go through this file.
 * Currently backed by in-memory mock data; will later call the Spring Boot
 * REST API via the shared `api` Axios instance.
 */

import api from "./api";
import { mockReports, mockLocations } from "../data/mockData";

let reportsStore = [...mockReports];

const MOCK_DELAY = 400;

function delay(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY));
}

/**
 * Create a new report (submitted from the public QR report form).
 * Future: POST /api/reports
 */
export async function createReport(reportData) {
  const newReport = {
    id: `rep-${Date.now()}`,
    reportedTime: new Date().toISOString(),
    status: "Pending",
    locationName: mockLocations[reportData.locationCode] || reportData.locationCode,
    ...reportData,
  };
  reportsStore = [newReport, ...reportsStore];
  return delay(newReport);
  // const response = await api.post("/reports", reportData);
  // return response.data;
}

/**
 * Get all reports (used by admin Reports and Dashboard pages).
 * Future: GET /api/reports
 */
export async function getAllReports() {
  return delay([...reportsStore]);
  // const response = await api.get("/reports");
  // return response.data;
}

/**
 * Update the status of a report (e.g. Pending -> Resolved).
 * Future: PUT /api/reports/{id}/status
 */
export async function updateReportStatus(id, status) {
  reportsStore = reportsStore.map((report) =>
    report.id === id ? { ...report, status } : report
  );
  const updated = reportsStore.find((report) => report.id === id);
  return delay(updated);
  // const response = await api.put(`/reports/${id}/status`, { status });
  // return response.data;
}
