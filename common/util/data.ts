import * as d3 from "d3"

const randomOne = (weight = 1) => {
  return (Math.random() + Math.random() - 1) * weight
}

// TODO: Not in use,Remove this
export const generateData = () => {
  const length = Math.round(Math.random() * 90) + 10

  // initial values
  const seed_close = Math.random() * 150 + 50
  const previousVolume = Math.random() * 300 + 10
  let previousClose = seed_close
  let trend = Math.floor(Math.random() * 2) * 2 - 1

  // calculate each bar
  return d3.range(length).map((item, i) => {
    const open = previousClose * (1 + randomOne(0.1))
    const close = open * (1 + randomOne(0.2) * trend)
    const high = Math.max(open, close) * (1 + randomOne(0.1))
    const low = Math.min(open, close) * (1 - randomOne(0.1))
    const volume = previousVolume * (1 + randomOne(0.5))

    previousClose = close
    trend = Math.floor(Math.random() * 2) * 2 - 1

    return {
      time: i,
      open,
      high,
      low,
      close,
      volume,
    }
  })
}

export const parseCSV = (csv: string, fieldsOptions: string[]) => {
  const lines = csv.trim().split("\n")
  const headers = lines[0].split(",")
  return lines.slice(1).map((line) => {
    const values = line.split(",")
    const obj: Record<string, string> = {}
    headers.forEach((header, idx) => {
      if (fieldsOptions.includes(header)) {
        obj[header] = values[idx]
      }
    })
    return obj
  })
}
