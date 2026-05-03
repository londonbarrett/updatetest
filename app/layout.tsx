import SessionProvider from "@auth/provider"
import { ThemeProvider } from "@components/theme-provider"
import StoreProvider from "@store/provider"
import { Toaster } from "@ui/sonner"
import { Play } from "next/font/google"
import type { Metadata } from "next"
import "./tailwind.css"

const play = Play({
  subsets: ["latin"],
  weight: ["400", "700"],
})

export const metadata: Metadata = {
  facebook: process.env.AUTH_FACEBOOK_ID
    ? {
      appId: process.env.AUTH_FACEBOOK_ID,
    }
    : undefined,
}

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode
  modal: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={play.className}
    >
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
        <meta
          name="google-adsense-account"
          content="ca-pub-6219560059781101"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6219560059781101"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <SessionProvider>
          <StoreProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
            >
              {children}
              {modal}
              <Toaster richColors />
            </ThemeProvider>
          </StoreProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
