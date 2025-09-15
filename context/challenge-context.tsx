"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type ChallengeContextType = {
  solvedChallenges: number[]
  totalSolved: number
  totalPoints: number
  markAsSolved: (challengeId: number, points: number) => void
  isSolved: (challengeId: number) => boolean
  challengePoints: Map<number, number>
  resetProgress: () => void
}

const ChallengeContext = createContext<ChallengeContextType | undefined>(undefined)

export function ChallengeProvider({ children }: { children: ReactNode }) {
  const [solvedChallenges, setSolvedChallenges] = useState<number[]>([])
  const [challengePoints, setChallengePoints] = useState<Map<number, number>>(new Map())

  // Load solved challenges from localStorage on mount
  useEffect(() => {
    const savedChallenges = localStorage.getItem("solvedChallenges")
    const savedPoints = localStorage.getItem("challengePoints")

    if (savedChallenges) {
      try {
        setSolvedChallenges(JSON.parse(savedChallenges))
      } catch (e) {
        console.error("Failed to parse solved challenges from localStorage")
      }
    }

    if (savedPoints) {
      try {
        const pointsArray = JSON.parse(savedPoints)
        const pointsMap = new Map(pointsArray)
        setChallengePoints(pointsMap)
      } catch (e) {
        console.error("Failed to parse challenge points from localStorage")
      }
    }
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("solvedChallenges", JSON.stringify(solvedChallenges))
    localStorage.setItem("challengePoints", JSON.stringify(Array.from(challengePoints.entries())))
  }, [solvedChallenges, challengePoints])

  const markAsSolved = (challengeId: number, points: number) => {
    if (!solvedChallenges.includes(challengeId)) {
      setSolvedChallenges((prev) => [...prev, challengeId])
      setChallengePoints((prev) => {
        const newMap = new Map(prev)
        newMap.set(challengeId, points)
        return newMap
      })
    }
  }

  const isSolved = (challengeId: number) => {
    return solvedChallenges.includes(challengeId)
  }

  // Add reset function to clear all progress
  const resetProgress = () => {
    setSolvedChallenges([])
    setChallengePoints(new Map())
    localStorage.removeItem("solvedChallenges")
    localStorage.removeItem("challengePoints")
  }

  // Calculate total points
  const totalPoints = Array.from(challengePoints.values()).reduce((sum, points) => sum + points, 0)

  return (
    <ChallengeContext.Provider
      value={{
        solvedChallenges,
        totalSolved: solvedChallenges.length,
        totalPoints,
        markAsSolved,
        isSolved,
        challengePoints,
        resetProgress,
      }}
    >
      {children}
    </ChallengeContext.Provider>
  )
}

export function useChallenges() {
  const context = useContext(ChallengeContext)
  if (context === undefined) {
    throw new Error("useChallenges must be used within a ChallengeProvider")
  }
  return context
}
