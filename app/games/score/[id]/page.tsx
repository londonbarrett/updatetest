import { eq } from "drizzle-orm"
import db from "../../../../drizzle/db"
import { scores, chartsets } from "../../../../drizzle/schema"
import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { isSocialMediaCrawler, getBaseUrl } from "@util/opengraph"

async function getScoreData(scoreId: string) {
  const scoreData = await db
    .select({
      chartSetId: scores.chartSetId,
      chartset: chartsets,
    })
    .from(scores)
    .innerJoin(chartsets, eq(scores.chartSetId, chartsets.id))
    .where(eq(scores.id, scoreId))
    .limit(1)

  return scoreData[0] || null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  try {
    const { id: scoreId } = await params

    const data = await getScoreData(scoreId)

    if (!data) {
      return {
        title: "Score Not Found",
      }
    }

    const { chartset } = data

    // Get base URL for absolute URLs (required for Open Graph)
    const baseUrl = await getBaseUrl()

    // Ensure image URL is always absolute - Facebook requires explicit absolute URLs
    const imageUrl = new URL(
      `/games/score/${scoreId}/opengraph-image`,
      baseUrl,
    ).toString()

    // Get Facebook App ID for fb:app_id meta tag
    const fbAppId = process.env.AUTH_FACEBOOK_ID || ""

    const metadata: Metadata = {
      metadataBase: new URL(baseUrl),
      title: `${chartset.title} - Game Results`,
      description: `View your trading game results for ${chartset.title}`,
      openGraph: {
        title: `${chartset.title} - Game Results`,
        description: `View your trading game results for ${chartset.title}`,
        url: `${baseUrl}/games/score/${scoreId}`,
        type: "website",
        siteName: "Games of Trades",
        images: [
          {
            url: imageUrl,
            width: 800,
            height: 400,
            alt: `${chartset.title} Game Results`,
            type: "image/png",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${chartset.title} - Game Results`,
        description: `View your trading game results for ${chartset.title}`,
        images: [
          {
            url: imageUrl,
            width: 800,
            height: 400,
            alt: `${chartset.title} Game Results`,
          },
        ],
      },
      // Facebook App ID for Insights and sharing features
      facebook: fbAppId
        ? {
          appId: fbAppId,
        }
        : undefined,
    }

    return metadata
  } catch (error) {
    // Fallback metadata if generation fails
    console.error("[generateMetadata] Error:", error)
    return {
      title: "Game Results",
      description: "View your trading game results",
    }
  }
}

export default async function ScorePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id: scoreId } = await params

  const data = await getScoreData(scoreId)

  if (!data) {
    redirect("/games")
  }

  // Check if request is from a social media crawler
  const isCrawler = await isSocialMediaCrawler()

  if (isCrawler) {
    // Render minimal page for crawlers to read Open Graph metadata
    // Metadata is set via generateMetadata() and includes og:image URL
    return (
      <div>
        <h1>{data.chartset.title} - Game Results</h1>
        <p>View your trading game results</p>
      </div>
    )
  }

  // Regular users are redirected to the game page
  redirect(`/games/${data.chartSetId}`)
}

