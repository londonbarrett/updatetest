import PostgresAdapter from "@auth/pg-adapter"
import { Pool } from "@neondatabase/serverless"
import NextAuth, { Session, User } from "next-auth"
import type { NextRequest } from "next/server"
import Google from "next-auth/providers/google"
import Facebook from "next-auth/providers/facebook"

const authOptions = {
  adapter: PostgresAdapter(
    new Pool({ connectionString: process.env.DATABASE_URL }),
  ),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
    Facebook({
      clientId: process.env.AUTH_FACEBOOK_ID!,
      clientSecret: process.env.AUTH_FACEBOOK_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  session: {
    strategy: "jwt" as const,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    authorized: async ({
      auth,
      request,
    }: {
      auth: Session | null
      request: NextRequest
    }) => {
      // Allow public access to games routes
      if (request?.nextUrl?.pathname?.startsWith("/games")) {
        return true
      }
      // Logged in users are authenticated, otherwise redirect to login page
      return !!auth
    },
    async session({
      session,
      user,
      token,
    }: {
      session: Session
      user: User
      token: any
    }) {
      if (session.user && token?.sub) {
        session.user.id = token.sub
      }
      return session
    },
    async jwt({ token, user }: { token: any; user: User }) {
      if (user) {
        token.sub = user.id
      }
      return token
    },
    async redirect({ url, baseUrl }: { url: string; baseUrl: string }) {
      // If URL is already a specific game page, return it as is
      if (
        url.startsWith(`${baseUrl}/games/`) &&
        url !== `${baseUrl}/games`
      ) {
        return url
      }

      // Extract callbackUrl from login page URL
      if (url.includes("callbackUrl=")) {
        try {
          const urlObj = new URL(url)
          const callbackUrl = urlObj.searchParams.get("callbackUrl")

          if (callbackUrl && callbackUrl.startsWith(baseUrl)) {
            const path = new URL(callbackUrl).pathname
            return `${baseUrl}${path}`
          }
        } catch (error) {
          // Fall through to default redirect
        }
      }

      // Default redirect to /games
      return `${baseUrl}/games`
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
}

export const { handlers, signIn, signOut, auth } = NextAuth(authOptions)
