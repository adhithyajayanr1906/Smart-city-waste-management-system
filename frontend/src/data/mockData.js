/**
 * mockData.js
 *
 * All temporary/dummy data used during frontend-only development lives here.
 * Once the Spring Boot + MongoDB backend is ready, this file will no longer
 * be needed — the service files will fetch this same shape of data from the
 * real REST API instead.
 */

// ---------------------------------------------
// LOCATIONS
// Maps a QR "locationCode" to a human readable location name.
// ---------------------------------------------
export const mockLocations = {
  LIBRARY: "College Library",
  CANTEEN: "College Canteen",
  "CSE-BLOCK": "CSE Block",
  "MAIN-BLOCK": "Main Block",
  HOSTEL: "College Hostel",
};

// ---------------------------------------------
// BINS
// Each bin belongs to one location (identified by locationCode).
// ---------------------------------------------
export let mockBins = [
  {
    id: "bin-1",
    binNumber: "12",
    locationCode: "LIBRARY",
    locationName: "College Library",
    lastCleaned: "2026-07-29T08:30:00",
    lastReplaced: "2026-07-20T00:00:00",
    status: "Active",
  },
  {
    id: "bin-2",
    binNumber: "13",
    locationCode: "LIBRARY",
    locationName: "College Library",
    lastCleaned: "2026-07-28T09:00:00",
    lastReplaced: "2026-06-15T00:00:00",
    status: "Active",
  },
  {
    id: "bin-3",
    binNumber: "14",
    locationCode: "LIBRARY",
    locationName: "College Library",
    lastCleaned: "2026-07-27T10:00:00",
    lastReplaced: "2026-06-15T00:00:00",
    status: "Inactive",
  },
  {
    id: "bin-4",
    binNumber: "21",
    locationCode: "CANTEEN",
    locationName: "College Canteen",
    lastCleaned: "2026-07-29T07:00:00",
    lastReplaced: "2026-07-01T00:00:00",
    status: "Active",
  },
  {
    id: "bin-5",
    binNumber: "22",
    locationCode: "CANTEEN",
    locationName: "College Canteen",
    lastCleaned: "2026-07-26T11:15:00",
    lastReplaced: "2026-05-10T00:00:00",
    status: "Active",
  },
  {
    id: "bin-6",
    binNumber: "31",
    locationCode: "CSE-BLOCK",
    locationName: "CSE Block",
    lastCleaned: "2026-07-29T06:45:00",
    lastReplaced: "2026-07-10T00:00:00",
    status: "Active",
  },
  {
    id: "bin-7",
    binNumber: "32",
    locationCode: "CSE-BLOCK",
    locationName: "CSE Block",
    lastCleaned: "2026-07-25T08:00:00",
    lastReplaced: "2026-04-20T00:00:00",
    status: "Active",
  },
  {
    id: "bin-8",
    binNumber: "41",
    locationCode: "MAIN-BLOCK",
    locationName: "Main Block",
    lastCleaned: "2026-07-29T09:30:00",
    lastReplaced: "2026-06-01T00:00:00",
    status: "Active",
  },
  {
    id: "bin-9",
    binNumber: "51",
    locationCode: "HOSTEL",
    locationName: "College Hostel",
    lastCleaned: "2026-07-24T18:00:00",
    lastReplaced: "2026-03-15T00:00:00",
    status: "Active",
  },
  {
    id: "bin-10",
    binNumber: "52",
    locationCode: "HOSTEL",
    locationName: "College Hostel",
    lastCleaned: "2026-07-23T18:30:00",
    lastReplaced: "2026-03-15T00:00:00",
    status: "Inactive",
  },
];

// ---------------------------------------------
// REPORTS
// Problems submitted by public users (students/faculty/staff/workers).
// ---------------------------------------------
export let mockReports = [
  {
    id: "rep-1",
    binNumber: "12",
    locationCode: "LIBRARY",
    locationName: "College Library",
    problemType: "Overflowing Bin",
    description: "Bin is full since morning.",
    reportedTime: "2026-07-29T09:10:00",
    status: "Pending",
  },
  {
    id: "rep-2",
    binNumber: "22",
    locationCode: "CANTEEN",
    locationName: "College Canteen",
    problemType: "Bad Smell",
    description: "",
    reportedTime: "2026-07-28T13:20:00",
    status: "Resolved",
  },
  {
    id: "rep-3",
    binNumber: "14",
    locationCode: "LIBRARY",
    locationName: "College Library",
    problemType: "Bin Damaged",
    description: "Lid is broken.",
    reportedTime: "2026-07-27T16:45:00",
    status: "Pending",
  },
  {
    id: "rep-4",
    binNumber: "31",
    locationCode: "CSE-BLOCK",
    locationName: "CSE Block",
    problemType: "Waste Around Bin",
    description: "Waste scattered near entrance.",
    reportedTime: "2026-07-26T11:05:00",
    status: "Resolved",
  },
  {
    id: "rep-5",
    binNumber: "51",
    locationCode: "HOSTEL",
    locationName: "College Hostel",
    problemType: "Bin Missing",
    description: "Bin not at usual spot.",
    reportedTime: "2026-07-25T19:30:00",
    status: "Pending",
  },
];

// ---------------------------------------------
// DASHBOARD STATS (derived, but kept simple/static for the prototype)
// ---------------------------------------------
export const mockDashboardStats = {
  totalBins: 20,
  totalReports: 35,
  pendingReports: 5,
  resolvedReports: 30,
};

// ---------------------------------------------
// PROBLEM TYPE OPTIONS
// ---------------------------------------------
export const problemTypeOptions = [
  "Overflowing Bin",
  "Bin Damaged",
  "Bad Smell",
  "Bin Missing",
  "Waste Around Bin",
  "Bin Needs Cleaning",
  "Other",
];

// ---------------------------------------------
// TEMPORARY MOCK ADMIN CREDENTIALS
// (used only until Spring Boot authentication is connected)
// ---------------------------------------------
export const MOCK_ADMIN_CREDENTIALS = {
  username: "admin",
  password: "admin123",
};
