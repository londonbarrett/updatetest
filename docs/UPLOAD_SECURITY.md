# Image Upload Security

## Overview

The `/api/upload-image` endpoint is secured with multiple layers of protection to ensure only legitimate requests from the app can upload images.

## Security Measures

### Origin/Referer Validation

**Purpose**: Prevents unauthorized domains from uploading images to your storage.

**Implementation**:

- Validates that requests come from allowed origins
- Checks both `Origin` and `Referer` headers
- Supports same-origin requests (host matches request host)
- Configurable via environment variables

**Configuration**:

```bash
# Set your app's base URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Optional: Add additional allowed origins (comma-separated)
ALLOWED_ORIGINS=https://yourdomain.com,https://preview.yourdomain.com
```

**How it works**:

- If `NEXT_PUBLIC_APP_URL` is set, requests must match this origin
- If `ALLOWED_ORIGINS` is set, requests can match any origin in the list
- Same-origin requests (host matches) are always allowed
- Requests without origin or referer are rejected

### File Type Validation

**Purpose**: Ensures only image files are uploaded.

**Implementation**:

- Validates MIME type (must start with `image/`)
- Validates file magic bytes (actual file content check)
- Supports PNG, JPEG, GIF, and WebP formats

**Magic Bytes Checked**:

- PNG: `89 50 4E 47`
- JPEG: `FF D8 FF`
- GIF: `47 49 46 38` (GIF8)
- WebP: `52 49 46 46` (RIFF)

### File Size Validation

**Purpose**: Prevents abuse and limits storage costs.

**Implementation**:

- Maximum file size: 2MB (2,097,152 bytes)
- Rejects larger files with 400 error

### Error Handling

**Purpose**: Prevents information leakage while maintaining security.

**Implementation**:

- Generic error messages for unauthorized requests
- Detailed errors logged server-side only
- No sensitive information exposed in responses

## Setup Instructions

### Production Setup

1. **Set environment variables in Vercel**:

   ```bash
   NEXT_PUBLIC_APP_URL=https://yourdomain.com
   ALLOWED_ORIGINS=https://yourdomain.com,https://preview.yourdomain.com  # Optional
   ```

2. **Deploy and test**:
   - Verify uploads work from your domain
   - Test that uploads from other domains are rejected
   - Check server logs for any unauthorized attempts

### Local Development

For local development:

```bash
# .env.local (optional for local dev)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

The origin check will automatically allow same-origin requests (localhost:3000).

## Security Considerations

### What's Protected

✅ **Origin/Referer spoofing**: Browser enforces these headers, server validates them
✅ **Direct API access**: Requires valid origin/referer
✅ **File type spoofing**: Magic bytes check prevents MIME type spoofing
✅ **Storage abuse**: File size limits prevent excessive storage usage

### Limitations

⚠️ **Origin headers**: Can be spoofed in non-browser clients (curl, Postman, etc.)

- Browser-based requests cannot spoof origin headers (enforced by browser)
- For additional protection against non-browser clients, consider rate limiting or IP whitelisting

### Recommendations

1. **Always set `NEXT_PUBLIC_APP_URL` in production**
2. **Use HTTPS** to prevent origin/referer tampering
3. **Monitor logs** for unauthorized access attempts
4. **Consider rate limiting** for additional protection against abuse

## Testing

### Test Valid Request

```bash
curl -X POST https://yourdomain.com/api/upload-image \
  -H "Origin: https://yourdomain.com" \
  -F "image=@test.png"
```

### Test Invalid Origin

```bash
curl -X POST https://yourdomain.com/api/upload-image \
  -H "Origin: https://evil.com" \
  -F "image=@test.png"
# Should return 403 Forbidden
```
