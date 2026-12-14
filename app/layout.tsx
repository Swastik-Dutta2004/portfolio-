import type { Metadata } from "next"
import { Bricolage_Grotesque, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import "./portfolio.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-bricolage",
})

export const metadata: Metadata = {
  title: "Swastik Dutta — Full-stack developer",
  description:
    "Swastik Dutta is a full-stack developer in Kolkata building verified payments, balanced ledgers, and reliable booking systems.",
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
      className={cn(
        "antialiased",
        inter.variable,
        fontMono.variable,
        display.variable,
      )}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
