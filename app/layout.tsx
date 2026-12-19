import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"

import "lenis/dist/lenis.css"
import "./globals.css"

import { CustomCursor } from "@/components/providers/custom-cursor"
import { ScrollProgress } from "@/components/providers/scroll-progress"
import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain before deploying.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Swastik Dutta — Full-Stack Developer",
    template: "%s | Swastik Dutta",
  },
  description:
    "Swastik Dutta is a Kolkata-based full-stack developer building verified payments, balanced ledgers, and reliable booking systems.",
  applicationName: "Swastik Dutta Portfolio",
  keywords: [
    "Swastik Dutta",
    "full-stack developer",
    "Next.js",
    "React",
    "Node.js",
    "Razorpay",
    "Kolkata",
  ],
  authors: [{ name: "Swastik Dutta" }],
  creator: "Swastik Dutta",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Swastik Dutta",
    title: "Swastik Dutta — Full-Stack Developer",
    description:
      "Verified payments, balanced ledgers, and reliable booking systems. Explore selected work by Swastik Dutta.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swastik Dutta — Full-Stack Developer",
    description:
      "Verified payments, balanced ledgers, and reliable booking systems.",
  },
  icons: {
    icon: "/icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${mono.variable}`}
    >
      <body>
        <ThemeProvider>
          <SmoothScroll>
            <ScrollProgress />
            <CustomCursor />
            {children}
          </SmoothScroll>
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
