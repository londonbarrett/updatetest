/**
 * Simple UTC Date Utilities
 * All dates are handled as ISO UTC strings with no timezone conversions
 */

/**
 * Creates a UTC date from form data (date, hour, minute)
 * @param date - Date object
 * @param hour - Hour string
 * @param minute - Minute string
 * @returns ISO UTC string
 */
export const getUTCDate = (
  date: Date,
  hour: string,
  minute: string,
): string => {
  const dateStr = date.toISOString().split("T")[0] // YYYY-MM-DD format
  const timeStr = `${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:00` // HH:MM:SS format
  const utcDateTime = `${dateStr}T${timeStr}Z`
  return utcDateTime
}

/**
 * Filters data by ISO UTC date comparison
 * @param data - Array of data records with ISO UTC time strings
 * @param filterDate - Date object to filter against
 * @returns Filtered array
 */
export const filterByDate = (
  data: Array<Record<string, string | number>>,
  filterDate: Date,
): Array<Record<string, string | number>> => {
  return data.filter((item) => {
    const itemDate = new Date(item.time as string)
    return itemDate >= filterDate
  })
}

/**
 * Formats ISO UTC string for display in specified timezone
 * @param isoUtcString - ISO UTC string (e.g., "2025-09-16T12:30:00Z")
 * @param offsetHours - UTC offset in hours (e.g., -4 for UTC-4, +5 for UTC+5)
 * @returns Formatted date string in specified timezone
 */
export const formatDateForDisplay = (
  isoUtcString: string,
  offsetHours: number = 0,
): string => {
  const utcDate = new Date(isoUtcString)
  const localTime = new Date(
    utcDate.getTime() + offsetHours * 60 * 60 * 1000,
  )

  const hours =
    localTime.getUTCHours() < 10
      ? `0${localTime.getUTCHours()}`
      : `${localTime.getUTCHours()}`
  const minutes =
    localTime.getUTCMinutes() < 10
      ? `0${localTime.getUTCMinutes()}`
      : `${localTime.getUTCMinutes()}`
  const day =
    localTime.getUTCDate() < 10
      ? `0${localTime.getUTCDate()}`
      : `${localTime.getUTCDate()}`
  const month =
    localTime.getUTCMonth() + 1 < 10
      ? `0${localTime.getUTCMonth() + 1}`
      : `${localTime.getUTCMonth() + 1}`
  const year = localTime.getUTCFullYear()

  return `${year}-${month}-${day} ${hours}:${minutes}`
}
