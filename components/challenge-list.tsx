"use client"

import { useState } from "react"
import type { Challenge } from "@/types/challenge"
import ChallengeCard from "./challenge-card"
import ChallengeModal from "./challenge-modal"
import { useChallenges } from "@/context/challenge-context"

interface ChallengeListProps {
  challenges: Challenge[]
}

export default function ChallengeList({ challenges }: ChallengeListProps) {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { isSolved, solvedChallenges } = useChallenges()

  const openChallenge = (challenge: Challenge) => {
    // Only open if not already solved
    if (!isSolved(challenge.id)) {
      setSelectedChallenge(challenge)
      setIsModalOpen(true)
    }
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  // Filter challenges to hide Final Boss until all others are completed
  const filteredChallenges = challenges.filter((challenge) => {
    // If it's the Final Boss (id 17)
    if (challenge.id === 17) {
      // Only show if all other challenges (1-16) are solved
      const requiredChallenges = challenges.filter((c) => c.id < 17).map((c) => c.id)
      return requiredChallenges.every((id) => solvedChallenges.includes(id))
    }
    // Show all other challenges
    return true
  })

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} onClick={() => openChallenge(challenge)} />
        ))}
      </div>

      {selectedChallenge && <ChallengeModal isOpen={isModalOpen} onClose={closeModal} challenge={selectedChallenge} />}
    </div>
  )
}
