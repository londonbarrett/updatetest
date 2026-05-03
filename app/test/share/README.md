# Share Results Test Page

## Overview

This is a test page for the social media sharing functionality, allowing you to test the share results feature without completing a full game.

## Access

Visit: **http://localhost:3001/test/share**

## Features

- Mock game results with realistic data
- Full ShareResults modal functionality
- Test image generation (Download button)
- Test social media sharing (Twitter, Facebook, LinkedIn)
- Detailed console logging for debugging

## Mock Data

The page uses the following test data:

- **Game Title**: Stocks Targets Futures With Long Title
- **Difficulty**: EASY
- **Performance Grade**: B
- **Total Score**: $9,492.75
- **Win Rate**: 100%
- **Total Trades**: 4
- **Time**: 0:52

## How to Test

### 1. Image Generation

1. Click "Test Share Functionality" button
2. Click "Download Image" button
3. Check browser console for generation logs
4. Image should download with filename like `gamesoftrades-results-...`

### 2. Social Media Sharing

1. Click any social media button (Twitter, Facebook, LinkedIn)
2. Check browser console for detailed flow:
   - Image generation
   - CDN upload attempt (will fail locally)
   - Fallback to Web Share API or URL sharing
3. Platform-specific share dialog should open

### 3. Console Logging

Watch for logs like:

- `Starting image generation for [platform]`
- `Image generated: XX KB`
- `CDN upload failed, using fallback` (expected locally)
- `Mobile detected, trying Web Share API` (on mobile)
- `Desktop detected, using URL sharing` (on desktop)

## Expected Behavior

### Local Development

- ✅ Image generation works perfectly
- ✅ Download button works
- ⚠️ CDN upload fails (expected - needs Vercel deployment)
- ✅ Falls back to Web Share API or URL sharing
- ✅ All social sharing methods work via fallback

### Production (After Vercel Deployment)

- ✅ Full CDN integration
- ✅ Images upload to Vercel Blob Storage
- ✅ Social media platforms get public CDN URLs
- ✅ Images embed properly in posts

## Notes

- This page is for testing only and should not be deployed to production
- It uses mock data and doesn't require authentication
- All functionality matches the real game results screen
