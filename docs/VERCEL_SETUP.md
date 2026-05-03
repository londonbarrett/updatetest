# Vercel Setup Guide - Social Media Sharing

## Quick Start

Follow these steps to enable CDN-based social media image sharing on Vercel:

### Step 1: Create Vercel Blob Store

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **Games of Trades** project
3. Navigate to **Storage** tab (in the left sidebar)
4. Click **Create Database** or **Browse Marketplace**
5. Select **Blob** from the marketplace
6. Click **Create** to set up the Blob store
7. **Copy the connection string** (looks like `vercel_blob_...`)

### Step 2: Add Environment Variable

**⚠️ Important**: Vercel does NOT automatically inject this token when you create a Blob store. You must add it manually.

1. In your Vercel project, go to **Settings** → **Environment Variables**
2. Click **Add New**
3. Add the following variable:
   - **Key**: `BLOB_READ_WRITE_TOKEN`
   - **Value**: (Paste the token from Step 1)
   - **Environment**: Select all environments (Production, Preview, Development)
4. Click **Save**

### Step 3: Deploy

1. Push your code to GitHub (if not already done):
   ```bash
   git add .
   git commit -m "Add social media sharing with CDN"
   git push origin main
   ```
2. Vercel will automatically deploy (or trigger a deploy manually in the dashboard)
3. Wait for the deployment to complete

### Step 4: Test

1. Visit your production URL
2. Navigate to `/test/share` or use the share feature after completing a game
3. Try sharing to Twitter/Facebook/LinkedIn
4. Check that images upload successfully to CDN
5. Verify images embed in social media posts

## What Happens After Setup

### Local Development

- CDN upload fails (expected - no token)
- Falls back to Web Share API or URL sharing
- Download button works perfectly

### Production (Vercel)

- ✅ Images upload to Vercel Blob Storage
- ✅ Public CDN URLs generated automatically
- ✅ Social media platforms can access images
- ✅ Images embed properly in posts

## Troubleshooting

### Issue: "No token found" error

**Solution**: Make sure `BLOB_READ_WRITE_TOKEN` is set in Vercel environment variables

### Issue: Upload still fails in production

**Solution**:

- Check the token is correct
- Verify Blob store is created
- Check Vercel deployment logs

### Issue: Images don't embed in social posts

**Solution**:

- Verify CDN URL is public (check Vercel Blob settings)
- Test with Twitter Card Validator: https://cards-dev.twitter.com/validator
- Check browser console for errors

## Cost Considerations

Vercel Blob Storage pricing (as of 2024):

- Free tier: 1 GB storage, 50 GB bandwidth/month
- Image sizes: ~2MB each = ~500 images/month free
- Very affordable for most use cases

## That's It!

Once you add the environment variable and deploy, everything will work automatically. The fallback mechanism ensures sharing always works, even if CDN upload fails.
