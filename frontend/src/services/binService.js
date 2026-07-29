/**
 * binService.js
 *
 * All bin-related data operations go through this file.
 * Pages must NEVER talk to mock data or the backend directly — they call
 * these functions instead. This keeps the swap to real Spring Boot APIs
 * limited to this one file.
 *
 * Each function currently operates on in-memory mock data and simulates
 * network latency with a small delay so the UI's loading states can be
 * tested. The commented-out code below each function shows the Axios call
 * that will replace the mock logic during backend integration.
 */

import api from "./api";
import { mockBins } from "../data/mockData";
import { nowISOString } from "../utils/dateFormatter";

// In-memory working copy so mock "writes" persist during the session.
let binsStore = [...mockBins];

const MOCK_DELAY = 400;

function delay(value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY));
}

/**
 * Get all bins.
 * Future: GET /api/bins
 */
export async function getAllBins() {
  return delay([...binsStore]);
  // const response = await api.get("/bins");
  // return response.data;
}

/**
 * Get bins filtered by locationCode.
 * Future: GET /api/bins/location/{locationCode}
 */
export async function getBinsByLocation(locationCode) {
  const filtered = binsStore.filter((bin) => bin.locationCode === locationCode);
  return delay(filtered);
  // const response = await api.get(`/bins/location/${locationCode}`);
  // return response.data;
}

/**
 * Add a new bin.
 * Future: POST /api/bins
 */
export async function addBin(binData) {
  const newBin = {
    id: `bin-${Date.now()}`,
    lastCleaned: null,
    lastReplaced: binData.lastReplaced || null,
    status: binData.status || "Active",
    ...binData,
  };
  binsStore = [newBin, ...binsStore];
  return delay(newBin);
  // const response = await api.post("/bins", binData);
  // return response.data;
}

/**
 * Update an existing bin.
 * Future: PUT /api/bins/{id}
 */
export async function updateBin(id, binData) {
  binsStore = binsStore.map((bin) => (bin.id === id ? { ...bin, ...binData } : bin));
  const updated = binsStore.find((bin) => bin.id === id);
  return delay(updated);
  // const response = await api.put(`/bins/${id}`, binData);
  // return response.data;
}

/**
 * Delete a bin.
 * Future: DELETE /api/bins/{id}
 */
export async function deleteBin(id) {
  binsStore = binsStore.filter((bin) => bin.id !== id);
  return delay({ success: true });
  // const response = await api.delete(`/bins/${id}`);
  // return response.data;
}

/**
 * Mark a bin as cleaned (updates lastCleaned to now).
 * Future: PUT /api/bins/{id}/clean
 */
export async function markBinCleaned(id) {
  const timestamp = nowISOString();
  binsStore = binsStore.map((bin) =>
    bin.id === id ? { ...bin, lastCleaned: timestamp } : bin
  );
  const updated = binsStore.find((bin) => bin.id === id);
  return delay(updated);
  // const response = await api.put(`/bins/${id}/clean`);
  // return response.data;
}

/**
 * Mark a bin as replaced (updates lastReplaced to now).
 * Future: PUT /api/bins/{id}/replace
 */
export async function markBinReplaced(id) {
  const timestamp = nowISOString();
  binsStore = binsStore.map((bin) =>
    bin.id === id ? { ...bin, lastReplaced: timestamp } : bin
  );
  const updated = binsStore.find((bin) => bin.id === id);
  return delay(updated);
  // const response = await api.put(`/bins/${id}/replace`);
  // return response.data;
}
