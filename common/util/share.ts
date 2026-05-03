import html2canvas from "html2canvas"

export type ShareData = {
  title: string
  text: string
  url: string
  files?: File[]
}

export type ShareOptions = {
  gameTitle: string
  performanceGrade: string
  metrics: {
    totalScore: number
    winRate: number
    totalTrades: number
    totalTime: number
  }
  formatCurrency: (
    value: number,
    style?: "currency" | "decimal",
  ) => string
  gameId?: string
  scoreId?: string
}

/**
 * Check if Web Share API is supported
 */
export const isWebShareSupported = (): boolean => {
  return typeof navigator !== "undefined" && "share" in navigator
}

/**
 * Generate image from DOM element using html2canvas
 * Optimized for Next.js client-side rendering
 */
export const generateImageFromElement = async (
  element: HTMLElement,
): Promise<Blob> => {
  try {
    // Ensure html2canvas is available (client-side only)
    if (typeof window === "undefined") {
      throw new Error("Image generation requires browser environment")
    }

    const canvas = await html2canvas(element, {
      width: 1200,
      height: 630,
      scale: 2, // High quality for social media
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#0f172a",
      logging: false, // Disable in production
      foreignObjectRendering: true,
      removeContainer: true,
      onclone: (clonedDoc) => {
        // Ensure fonts are loaded in cloned document
        const clonedElement = clonedDoc.querySelector(
          "[data-shareable]",
        ) as HTMLElement
        if (clonedElement) {
          clonedElement.style.setProperty("visibility", "visible")
        }
      },
    })

    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob)
          } else {
            reject(new Error("Failed to generate image blob"))
          }
        },
        "image/png",
        0.95,
      )
    })
  } catch (error) {
    console.error("Error generating image:", error)
    throw error
  }
}

/**
 * Create share data for Web Share API
 */
export const createShareData = (
  options: ShareOptions,
  imageBlob?: Blob,
): ShareData => {
  const {
    gameTitle,
    performanceGrade,
    metrics,
    formatCurrency,
    gameId,
    scoreId,
  } = options

  const shareText = `Just completed ${gameTitle} with a ${performanceGrade} grade! 🎯

Score: ${formatCurrency(metrics.totalScore, "currency")}
Win Rate: ${(metrics.winRate * 100).toFixed(1)}%
Trades: ${metrics.totalTrades}
Time: ${Math.floor(metrics.totalTime / 60)}:${(metrics.totalTime % 60).toString().padStart(2, "0")}

#GameSoftrades #Trading`

  // Construct share URL
  // For Facebook: use score page URL (has opengraph-image, redirects to game)
  // For others: use game URL or current page
  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "http://localhost:3000"

  let shareUrl: string
  if (scoreId) {
    // Score page URL - has opengraph-image and redirects to game
    shareUrl = `${baseUrl}/games/score/${scoreId}`
  } else if (gameId) {
    // Game URL as fallback
    shareUrl = `${baseUrl}/games/${gameId}`
  } else {
    // Current page as last resort
    shareUrl = typeof window !== "undefined" ? window.location.href : ""
  }

  const shareData: ShareData = {
    title: `${gameTitle} - ${performanceGrade} Grade`,
    text: shareText,
    url: shareUrl,
  }

  // Add image file if provided
  if (imageBlob) {
    const timestamp = new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/:/g, "-")
    const filename = `gamesoftrades-results-${gameTitle.replace(/\s+/g, "-")}-${timestamp}.png`
    const file = new File([imageBlob], filename, { type: "image/png" })
    shareData.files = [file]
  }

  return shareData
}

/**
 * Upload image to Vercel Blob Storage and get public URL
 * Optimized with timeout and better error handling
 */
export const uploadImageToCDN = async (
  imageBlob: Blob,
): Promise<string> => {
  try {
    const formData = new FormData()
    formData.append("image", imageBlob, "game-results.png")

    // Add timeout to prevent hanging
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000)

    try {
      const apiUrl =
        typeof window !== "undefined"
          ? `${window.location.origin}/api/upload-image`
          : "/api/upload-image"

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const errorMessage =
          errorData.details ||
          errorData.error ||
          "Failed to upload image to CDN"
        throw new Error(errorMessage)
      }

      const result = await response.json()
      return result.url
    } catch (fetchError) {
      clearTimeout(timeoutId)

      if (
        fetchError instanceof Error &&
        fetchError.name === "AbortError"
      ) {
        throw new Error("Upload timeout - please try again")
      }
      throw fetchError
    }
  } catch (error) {
    console.error("CDN upload failed:", error)
    throw error
  }
}

/**
 * Share to social media with CDN image upload
 */
export const shareToSocialMediaWithCDN = async (
  platform: "twitter" | "facebook" | "linkedin",
  shareData: ShareData,
  imageBlob: Blob,
): Promise<void> => {
  try {
    // Try to upload to CDN first
    const imageUrl = await uploadImageToCDN(imageBlob)
    // For Facebook, use the score page URL (has opengraph-image, redirects to game)
    // For others, use the CDN image URL
    const shareDataWithImage = {
      ...shareData,
      url: platform === "facebook" ? shareData.url : imageUrl,
    }

    // Use URL sharing with CDN image
    openPlatformShare(platform, shareDataWithImage)
  } catch (error) {
    // Fallback: Use standard Web Share API or URL sharing
    if (
      isWebShareSupported() &&
      typeof window !== "undefined" &&
      window.innerWidth <= 768
    ) {
      // Mobile: Try Web Share API
      try {
        await navigator.share({
          title: shareData.title,
          text: shareData.text,
          url: shareData.url,
        })
        return
      } catch (shareError) {
        // Fall through to URL sharing
      }
    }

    // Desktop or Web Share API failed: Use URL sharing
    openPlatformShare(platform, shareData)
  }
}

/**
 * Download image file
 */
export const downloadImage = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Get platform-specific share URLs
 */
export const getPlatformShareUrls = (
  shareData: ShareData,
): Record<string, string> => {
  const encodedText = encodeURIComponent(shareData.text)
  const encodedUrl = encodeURIComponent(shareData.url)

  return {
    twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  }
}

/**
 * Open platform-specific share URL
 */
export const openPlatformShare = (
  platform: string,
  shareData: ShareData,
): void => {
  const urls = getPlatformShareUrls(shareData)
  const url = urls[platform as keyof typeof urls]

  if (url) {
    window.open(url, "_blank", "width=600,height=400")
  }
}
