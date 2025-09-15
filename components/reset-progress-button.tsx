"use client"

import { useState } from "react"
import { useChallenges } from "@/context/challenge-context"
import { RefreshCw } from "lucide-react"

export default function ResetProgressButton() {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const { resetProgress, totalSolved } = useChallenges()

  const handleReset = () => {
    setShowConfirmation(true)
  }

  const confirmReset = () => {
    resetProgress()
    setShowConfirmation(false)
  }

  const cancelReset = () => {
    setShowConfirmation(false)
  }

  return (
    <div className="mt-12 mb-8 flex justify-center">
      <button
        onClick={handleReset}
        className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        disabled={totalSolved === 0}
      >
        <RefreshCw className="w-4 h-4 mr-2" />
        Reset All Progress
      </button>

      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
            <h3 className="text-xl font-bold mb-4">Are you sure?</h3>
            <p className="mb-6">This will reset ALL your progress and points. This action cannot be undone!</p>
            <div className="flex justify-end space-x-4">
              <button onClick={cancelReset} className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
                Cancel
              </button>
              <button onClick={confirmReset} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
                Yes, Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
