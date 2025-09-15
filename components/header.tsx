"use client"

import Link from "next/link"
import ChallengeCounter from "./challenge-counter"

export default function Header() {
  return (
    <header className="bg-indigo-600 text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-xl font-bold">
            Elementary CTF Practice
          </Link>
          <nav className="hidden md:flex space-x-4">
            <Link href="/" className="hover:text-indigo-200 transition-colors">
              Challenges
            </Link>
            <Link href="/about" className="hover:text-indigo-200 transition-colors">
              About Us
            </Link>
          </nav>
        </div>
        <ChallengeCounter />
      </div>
      <div className="md:hidden container mx-auto px-4 pb-2">
        <nav className="flex space-x-4">
          <Link href="/" className="hover:text-indigo-200 transition-colors">
            Challenges
          </Link>
          <Link href="/about" className="hover:text-indigo-200 transition-colors">
            About Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
