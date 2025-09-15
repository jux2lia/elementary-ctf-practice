"use client"

import { useChallenges } from "@/context/challenge-context"
import { Award } from "lucide-react"

export default function ChallengeCounter() {
  const { totalPoints } = useChallenges()

  return (
    <div className="flex items-center bg-indigo-700 px-4 py-2 rounded-full">
      <Award className="w-5 h-5 mr-2" />
      <span className="font-medium">Total Points: {totalPoints}</span>
    </div>
  )
}
