import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import Script from "next/script"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata = {
  title: "Alvin Yeboah - My Portfolio",
  description: "Showcasing My Abilities",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Script
          src="https://analytics.alvinyeboah.com/script.js"
          data-website-id="664f5050-1551-48ed-9b85-ccaa7989e353"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}

