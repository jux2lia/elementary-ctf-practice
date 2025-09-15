import type React from "react"
import type { Metadata } from "next/types"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import Header from "@/components/header"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Elementary CTF Challenges",
  description: "Capture The Flag challenges for elementary schoolers",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 bg-gray-50">{children}</main>
            <footer className="py-4 text-center text-sm text-gray-500 bg-white border-t">
              <p>Powered by Julia and Jack's pure willpower</p>
            </footer>
            {/* Hidden element for the Inspect challenge */}
            <div style={{ display: "none" }} data-secret-password="H1dd3n_1n_Pl41n_S1ght!" className="hidden-password">
              {/* The hidden password is: H1dd3n_1n_Pl41n_S1ght! */}
            </div>
          </div>
        </Providers>
        <Script
          src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
