// Format in UTC so a date-only value like "2026-10-28" shows the same day
// on the server and in every visitor's time zone.
export const formatDate = (iso, options) =>
	iso ? new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(new Date(iso)) : "";

export const dayMonthYear = (iso) => formatDate(iso, { day: "numeric", month: "short", year: "numeric" });
export const dayMonth = (iso) => formatDate(iso, { day: "numeric", month: "short" });
export const monthYear = (iso) => formatDate(iso, { month: "short", year: "numeric" });
