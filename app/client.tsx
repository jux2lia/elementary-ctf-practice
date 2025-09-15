"use client"

import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"
import { ChallengeProvider } from "@/context/challenge-context"
import ChallengeCounter from "@/components/challenge-counter"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ChallengeProvider>
          <header className="bg-indigo-600 text-white">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <h1 className="text-xl font-bold">Elementary CTF Practice</h1>
              <ChallengeCounter />
            </div>
          </header>
          <main>{children}</main>
          <footer className="py-4 text-center text-sm text-gray-500">
            <p>Powered by Julia and Jack's pure willpower</p>
          </footer>
          {/* Hidden element for the Inspect challenge */}
          <div style={{ display: "none" }} data-secret-password="H1dd3n_1n_Pl41n_S1ght!" className="hidden-password">
            {/* The hidden password is: H1dd3n_1n_Pl41n_S1ght! */}
          </div>
        </ChallengeProvider>
        <Script
          src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
