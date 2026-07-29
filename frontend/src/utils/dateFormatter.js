/**
 * dateFormatter.js
 * Centralized date formatting so the display format stays consistent
 * across the whole application (e.g. "29 July 2026, 08:30 AM").
 */

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/**
 * Formats a Date object or date string into: "29 July 2026, 08:30 AM"
 */
export function formatDateTime(dateInput) {
  if (!dateInput) return "N/A";

  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return "N/A";

  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;
  const hoursStr = hours.toString().padStart(2, "0");

  return `${day} ${month} ${year}, ${hoursStr}:${minutes} ${ampm}`;
}

/**
 * Formats a Date object or date string into just the date: "29 July 2026"
 */
export function formatDateOnly(dateInput) {
  if (!dateInput) return "N/A";

  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return "N/A";

  const day = date.getDate();
  const month = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}

/**
 * Returns the current date/time as an ISO string.
 * Used when marking a bin as cleaned/replaced (mock "now" timestamp).
 */
export function nowISOString() {
  return new Date().toISOString();
}
