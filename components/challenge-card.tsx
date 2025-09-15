"use client"

import { useChallenges } from "@/context/challenge-context"
import type { Challenge } from "@/types/challenge"
import { CheckCircle, HelpCircle } from "lucide-react"

interface ChallengeCardProps {
  challenge: Challenge
  onClick: () => void
}

export default function ChallengeCard({ challenge, onClick }: ChallengeCardProps) {
  const { isSolved } = useChallenges()
  const solved = isSolved(challenge.id)
  const isTutorial = challenge.id === 1

  // Map difficulty to color
  const difficultyColor = {
    Easy: "bg-green-100 text-green-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Hard: "bg-orange-100 text-orange-800",
    Expert: "bg-red-100 text-red-800",
  }[challenge.difficulty]

  return (
    <div
      className={`border rounded-lg shadow-sm transition-all p-4 ${
        solved
          ? "bg-green-50 border-green-200 cursor-default"
          : isTutorial
            ? "border-blue-300 bg-blue-50 hover:shadow-md cursor-pointer"
            : "hover:shadow-md cursor-pointer"
      }`}
      onClick={solved ? undefined : onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center">
          {isTutorial && !solved && <HelpCircle className="w-5 h-5 text-blue-500 mr-2" />}
          <h3 className="font-bold text-lg">{challenge.title}</h3>
        </div>
        <span className="text-indigo-600 font-bold">{challenge.points} pts</span>
      </div>
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-1 rounded-full ${difficultyColor}`}>{challenge.difficulty}</span>
        <div className="flex items-center">
          <span className="text-sm text-gray-500 mr-2">{challenge.category}</span>
          {solved && <CheckCircle className="w-5 h-5 text-green-500" />}
        </div>
      </div>

      {isTutorial && !solved && (
        <div className="mt-2 text-xs text-blue-600">Start here to learn how challenges work!</div>
      )}
    </div>
  )
}
