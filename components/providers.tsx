"use client"

import { ChallengeProvider } from "@/context/challenge-context"
import type { ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  return <ChallengeProvider>{children}</ChallengeProvider>
}
