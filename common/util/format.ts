export const getTimeFormat = (value: number) => {
  const sec = Math.floor(value / 1000) % 60
  const seconds = sec < 10 ? `0${sec}` : sec
  const min = Math.floor(value / 1000 / 60)
  const minutes = min < 10 ? `0${min}` : min
  return `${minutes}:${seconds}`
}

export const getIntervalName = (interval: string) => {
  switch (interval) {
    case "1":
      return "1m"
    case "5":
      return "5m"
    case "15":
      return "15m"
    case "60":
      return "1h"
    case "240":
      return "4h"
    default:
      return `${interval}m`
  }
}
