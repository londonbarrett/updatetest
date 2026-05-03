import { auth } from "@auth/config"
import { isAdmin } from "@util/session"
import { NextResponse } from "next/server"

export default auth((req) => {
  const pathname = req.nextUrl.pathname

  // CRITICAL: Allow ALL access to games routes without any authentication
  // This includes social media crawlers (Facebook, Twitter, etc.)
  // This check happens first, before any auth logic
  if (pathname.startsWith("/games")) {
    return NextResponse.next()
  }

  // Redirect authenticated users away from login page
  if (req.auth && pathname === "/login") {
    return NextResponse.redirect(new URL("/games", req.url))
  }

  // Protect admin routes - require authentication and specific email
  if (
    pathname.startsWith("/admin") &&
    pathname !== "/admin/access-denied"
  ) {
    if (!req.auth) {
      // Not authenticated, redirect to login with callback URL
      const loginUrl = new URL("/login", req.url)
      loginUrl.searchParams.set("callbackUrl", pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Check if user email is in admin whitelist
    const userEmail = req.auth.user?.email
    if (!isAdmin(userEmail)) {
      // Unauthorized access, redirect to access denied
      return NextResponse.redirect(
        new URL("/admin/access-denied", req.url),
      )
    }
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    "/games",
    "/games/:id",
    "/games/score/:path*",
    "/login",
    "/admin/:path*",
  ],
}
