# ⚡ Vercel Setup - Quick Fix for Upload Errors

## The Problem

You're getting a `500 Internal Server Error` when trying to upload images. This happens because Vercel Blob Storage isn't configured.

## The Solution (3 Steps)

### 1️⃣ Create Vercel Blob Store

1. Go to https://vercel.com/dashboard
2. Click your project
3. Click **Storage** tab (left sidebar)
4. Click **Browse Marketplace** → Find **Blob**
5. Click **Create** → Copy the token

### 2️⃣ Add Token as Environment Variable

**⚠️ Important**: Vercel does NOT automatically inject this token when you create a Blob store. You must add it manually.

1. In Vercel Dashboard → **Settings** → **Environment Variables**
2. Click **Add New**
3. Add:
   - **Key**: `BLOB_READ_WRITE_TOKEN`
   - **Value**: (paste token from step 1)
   - **Environments**: ☑️ Production ☑️ Preview ☑️ Development
4. Click **Save**

### 3️⃣ Redeploy

- Push to GitHub (auto-deploys)
- OR manually trigger in Vercel Dashboard

## Verify It Works

After redeploy, check the browser console when sharing:

- ✅ Should see: `"Image uploaded to CDN: https://..."`
- ❌ If you see: `"No token found"` → Token not added correctly
- ❌ If you see: `"Unauthorized"` → Token is invalid

## Common Issues

| Error                       | Cause               | Fix                                   |
| --------------------------- | ------------------- | ------------------------------------- |
| `500 Internal Server Error` | No token configured | Add `BLOB_READ_WRITE_TOKEN`           |
| `No token found`            | Token not set       | Check env var in Vercel               |
| `Unauthorized`              | Invalid token       | Regenerate token                      |
| Still failing?              | Wrong environment   | Ensure token is in all 3 environments |

## Test It

Go to your preview URL: `https://preview.gamesoftrades.com/test/share`

Try sharing → Should now upload successfully! 🎉
