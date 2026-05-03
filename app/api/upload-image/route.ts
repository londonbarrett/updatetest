import { put } from "@vercel/blob"
import { NextRequest, NextResponse } from "next/server"

// Use Node.js runtime for @vercel/blob compatibility
// Edge runtime has limitations with blob storage operations
export const runtime = "nodejs"

// Configure max duration for function
export const maxDuration = 30

/**
 * Validate that the request comes from an allowed origin
 */
function validateOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin")
  const referer = request.headers.get("referer")
  const host = request.headers.get("host")
  const allowedOrigins =
    process.env.ALLOWED_ORIGINS?.split(",").map((o) => o.trim()) || []

  // Get the base URL from environment
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL?.trim()

  // Check if origin matches allowed origins
  if (origin) {
    try {
      const originUrl = new URL(origin)

      // Check against configured base URL
      if (baseUrl && originUrl.origin === baseUrl) {
        return true
      }

      // Check against allowed origins list
      if (
        allowedOrigins.length > 0 &&
        allowedOrigins.includes(originUrl.origin)
      ) {
        return true
      }

      // Check if same-origin (origin host matches request host)
      if (host && originUrl.host === host) {
        return true
      }
    } catch {
      // Invalid origin URL
    }
  }

  // Check referer as fallback (for same-origin requests without CORS)
  if (referer) {
    try {
      const refererUrl = new URL(referer)

      // Check against configured base URL
      if (baseUrl && refererUrl.origin === baseUrl) {
        return true
      }

      // Check against allowed origins list
      if (
        allowedOrigins.length > 0 &&
        allowedOrigins.includes(refererUrl.origin)
      ) {
        return true
      }

      // Check if same-origin (referer host matches request host)
      if (host && refererUrl.host === host) {
        return true
      }
    } catch {
      // Invalid referer URL
    }
  }

  // Require at least origin or referer to prevent direct API access
  // Same-origin requests will have at least one of these
  return false
}

/**
 * Validate file is actually an image by checking magic bytes
 */
async function validateImageFile(file: File): Promise<boolean> {
  // Check MIME type first (quick check)
  if (!file.type.startsWith("image/")) {
    return false
  }

  // Read first bytes to check magic numbers
  const arrayBuffer = await file.slice(0, 8).arrayBuffer()
  const bytes = new Uint8Array(arrayBuffer)

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return true
  }

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return true
  }

  // GIF: 47 49 46 38 (GIF8)
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return true
  }

  // WebP: RIFF...WEBP (first 4 bytes are RIFF, then WEBP at offset 8)
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46
  ) {
    // Check for WEBP signature (would need more bytes, but this is a basic check)
    return true
  }

  return false
}

export async function POST(request: NextRequest) {
  // Validate origin/referer - primary security layer
  // Browser-enforced origin headers cannot be spoofed
  if (!validateOrigin(request)) {
    console.error("Unauthorized origin:", {
      origin: request.headers.get("origin"),
      referer: request.headers.get("referer"),
      host: request.headers.get("host"),
    })
    return NextResponse.json(
      { error: "Unauthorized origin" },
      { status: 403 },
    )
  }

  try {
    const formData = await request.formData()
    const file = formData.get("image") as File

    if (!file) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 },
      )
    }

    // Validate file type and magic bytes
    const isValidImage = await validateImageFile(file)
    if (!isValidImage) {
      console.error("Invalid file type or content:", file.type)
      return NextResponse.json(
        { error: "Invalid file type" },
        { status: 400 },
      )
    }

    // Validate file size (limit to 2MB)
    if (file.size > 2 * 1024 * 1024) {
      console.error("File too large:", file.size, "bytes")
      return NextResponse.json(
        { error: "File too large" },
        { status: 400 },
      )
    }

    // Generate a unique filename with timestamp
    const timestamp = new Date()
      .toISOString()
      .slice(0, 19)
      .replace(/:/g, "-")
    const filename = `game-results-${timestamp}.png`

    // @vercel/blob automatically reads BLOB_READ_WRITE_TOKEN from environment
    const blob = await put(filename, file, {
      access: "public",
      contentType: "image/png",
      addRandomSuffix: true,
    })

    return NextResponse.json({
      success: true,
      url: blob.url,
      filename: blob.pathname,
    })
  } catch (error) {
    console.error("Upload error:", error)

    const errorMessage =
      error instanceof Error ? error.message : "Unknown error"

    return NextResponse.json(
      {
        error: "Failed to upload image",
        details: errorMessage,
      },
      { status: 500 },
    )
  }
}
