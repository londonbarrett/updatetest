# Vercel CDN Social Media Sharing - Optimized for Next.js

## Overview

Production-ready solution for sharing game results with images on social media, optimized for Next.js and Vercel.

## Optimizations for Next.js & Vercel

### 1. Edge Runtime

- API route uses `edge` runtime for faster execution at Vercel's edge
- Reduced cold start times
- Lower latency globally

### 2. Input Validation

- File type validation
- File size limits (2MB max)
- Better error messages
- Prevents abuse

### 3. Performance Optimizations

- Client-side checks for browser environment
- Optimized html2canvas settings (quality/size balance)
- Timeout handling (30s max)
- Font loading optimization in cloned documents

### 4. Error Handling

- Graceful fallbacks at every level
- AbortController for timeout handling
- Detailed error messages
- Console logging for debugging

## How It Works

```
User clicks share
    ↓
Generate image with html2canvas (client-side)
    ↓
Try upload to Vercel Blob Storage
    ↓
Success: Share with CDN URL
    ↓
Fail: Fallback to Web Share API or URL sharing
```

## Setup

### Environment Variable

**⚠️ Important**: Vercel does NOT automatically inject this token when you create a Blob store. You must add it manually.

Add to Vercel project settings:

```bash
BLOB_READ_WRITE_TOKEN=your_vercel_blob_token_here
```

Get token: Vercel Dashboard → Storage → Create Blob store

1. Go to Vercel Dashboard → Your Project → **Settings** → **Environment Variables**
2. Click **Add New**
3. Add `BLOB_READ_WRITE_TOKEN` with the token value
4. Select all environments (Production, Preview, Development)
5. Click **Save**

## Performance Characteristics

### Edge Runtime Benefits

- **Speed**: ~10x faster than Node.js runtime
- **Latency**: Edge locations worldwide
- **Cost**: Lower compute costs

### Client-Side Generation

- Generates images in browser (no server load)
- Scales automatically with users
- No API rate limits for generation

### CDN Storage

- Public URLs for social media platforms
- Global CDN delivery
- Automatic caching

## Files

- `app/api/upload-image/route.ts` - Edge-optimized upload endpoint
- `common/util/share.ts` - Optimized sharing logic
- `common/components/results/share-results.tsx` - UI component
- `common/components/results/shareable-card.tsx` - Image content

## Testing

### Local Development

- CDN upload fails (expected - needs Vercel deployment)
- Falls back to Web Share API or URL sharing
- Download button works

### Production (Vercel)

- Full CDN integration
- Images accessible at public URLs
- Social media platforms can embed images

## Best Practices

✅ **Use Edge Runtime** for API routes when possible
✅ **Validate all inputs** to prevent abuse
✅ **Add timeouts** to prevent hanging requests
✅ **Optimize image quality** vs file size
✅ **Implement graceful fallbacks** at every level
✅ **Log errors** for debugging in production

## That's It!

Optimized, production-ready, and follows Next.js/Vercel best practices! 🚀
