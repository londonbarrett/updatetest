# Deployment Verification Checklist

## ✅ After Adding BLOB_READ_WRITE_TOKEN

### 1. Verify Token is Set for ALL Environments

- [ ] Production
- [ ] Preview
- [ ] Development

### 2. Trigger New Deployment

The preview URL is currently serving an OLD version without the token check.
**Do one of these:**

```bash
# Option A: Push an empty commit
git commit --allow-empty -m "Trigger redeploy for Blob token"
git push
```

**OR**

- Go to Vercel Dashboard
- Find your preview deployment
- Click **"Redeploy"** button

### 3. Wait for Deployment

- Check Vercel deployment logs
- Wait for "Ready" status

### 4. Test the Share Feature

1. Go to: `https://preview.gamesoftrades.com/test/share`
2. Click "Test Share Functionality"
3. Click any share button (Twitter/Facebook/LinkedIn)
4. Check browser console for error message

### 5. What You Should See

**✅ If working:**

```
Attempting to upload to Vercel Blob...
Image uploaded to CDN: https://...
```

**❌ If still failing:**

- Check the `details` field in the error
- It will tell you exactly what's wrong

### 6. Check Vercel Function Logs

- Go to Vercel Dashboard → Your Project → **Functions** tab
- Find `/api/upload-image`
- Check recent invocations
- Look for error messages

## Common Issues

| Error           | Solution                                  |
| --------------- | ----------------------------------------- |
| "Token missing" | Token not in Preview environment          |
| "Unauthorized"  | Wrong token, regenerate it                |
| "Network error" | Check Vercel Function logs                |
| Still 500       | Check the actual error details in console |

## Debug Mode

With the updated code, the error message will now tell you exactly what's wrong. Look for the `details` field in the console error.

