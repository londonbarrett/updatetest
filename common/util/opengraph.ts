import { headers } from "next/headers"

/**
 * Check if the request is from a social media crawler
 * Used to serve special content to crawlers for Open Graph metadata
 */
export async function isSocialMediaCrawler(): Promise<boolean> {
  const headersList = await headers()
  const userAgent = headersList.get("user-agent") || ""

  const crawlerPatterns = [
    /facebookexternalhit/i,
    /Facebot/i,
    /Twitterbot/i,
    /LinkedInBot/i,
    /WhatsApp/i,
    /Slackbot/i,
    /Applebot/i,
    /Googlebot/i,
  ]

  return crawlerPatterns.some((pattern) => pattern.test(userAgent))
}

/**
 * Get the base URL for the application
 * Falls back to constructing from request headers if NEXT_PUBLIC_APP_URL is not set
 */
export async function getBaseUrl(): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL
  if (baseUrl) {
    return baseUrl
  }

  // Fallback: construct from request headers
  const headersList = await headers()
  const host = headersList.get("host") || "localhost:3000"
  const protocol =
    headersList.get("x-forwarded-proto") ||
    (host.includes("localhost") ? "http" : "https")

  return `${protocol}://${host}`
}
