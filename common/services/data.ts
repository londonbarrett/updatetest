import { parseCSV } from "@util/data"

export const loadCsvAsJson = async (
  filename: string,
  fields: string[],
) => {
  const res = await fetch(`/data/${filename}`)
  if (!res.ok) {
    throw new Error(`Failed to fetch CSV: ${filename}`)
  }
  const csvText = await res.text()
  return parseCSV(csvText, fields)
}
