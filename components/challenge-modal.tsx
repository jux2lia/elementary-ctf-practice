"use client"

import type React from "react"
import { useState, useEffect } from "react"
import type { Challenge } from "@/types/challenge"
import { X, HelpCircle, AlertTriangle } from "lucide-react"
import { useChallenges } from "@/context/challenge-context"

interface ChallengeModalProps {
  isOpen: boolean
  onClose: () => void
  challenge: Challenge
}

export default function ChallengeModal({ isOpen, onClose, challenge }: ChallengeModalProps) {
  const [answer, setAnswer] = useState("")
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showPhishingInfo, setShowPhishingInfo] = useState(false)
  const [showImageViewer, setShowImageViewer] = useState(false)
  const { markAsSolved } = useChallenges()

  // Reset state when challenge changes
  useEffect(() => {
    setAnswer("")
    setFeedback(null)
    setShowHint(false)
    setShowPhishingInfo(false)
    setShowImageViewer(false)
  }, [challenge.id])

  // Add to the existing useEffect for event listeners
  useEffect(() => {
    const handleShowImage = (event: CustomEvent) => {
      setShowImageViewer(true)
    }

    window.addEventListener("showLandmarkImage", handleShowImage)
    window.addEventListener("showSportsImage", handleShowImage)

    return () => {
      window.removeEventListener("showLandmarkImage", handleShowImage)
      window.removeEventListener("showSportsImage", handleShowImage)
    }
  }, [])

  // Function to trigger confetti when all challenges are completed
  const triggerConfetti = () => {
    if (typeof window !== "undefined") {
      import("canvas-confetti").then((confetti) => {
        const duration = 5 * 1000 // 5 seconds
        const animationEnd = Date.now() + duration
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

        function randomInRange(min: number, max: number) {
          return Math.random() * (max - min) + min
        }

        const interval = setInterval(() => {
          const timeLeft = animationEnd - Date.now()

          if (timeLeft <= 0) {
            return clearInterval(interval)
          }

          const particleCount = 50 * (timeLeft / duration)

          // since particles fall down, start a bit higher than random
          confetti.default({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          })
          confetti.default({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          })
        }, 250)
      })
    }
  }

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate a small delay for submission
    setTimeout(() => {
      const isCorrect = answer.toLowerCase() === challenge.answer.toLowerCase()
      setFeedback({
        message: isCorrect ? "Correct! Great job!" : "Incorrect. Try again!",
        isCorrect,
      })
      setIsSubmitting(false)

      // Show phishing info for Cyber Detective challenge when answered correctly
      if (isCorrect && challenge.id === 12) {
        setShowPhishingInfo(true)
      }

      if (isCorrect) {
        // Mark challenge as solved with its points
        markAsSolved(challenge.id, challenge.points)

        // Check if this was the final challenge (id 17)
        if (challenge.id === 17) {
          // Trigger confetti animation
          triggerConfetti()
        }

        // Close modal after 2 seconds on correct answer (except for phishing challenge)
        if (challenge.id !== 12) {
          setTimeout(() => {
            setAnswer("")
            setFeedback(null)
            setShowHint(false)
            onClose()
          }, 2000)
        }
      }
    }, 500)
  }

  const handlePhishingInfoClose = () => {
    setShowPhishingInfo(false)
    setAnswer("")
    setFeedback(null)
    setShowHint(false)
    onClose()
  }

  // Add this function to handle image viewer
  const handleImageClick = () => {
    setShowImageViewer(true)
  }

  // Add special styling for the tutorial challenge
  const isTutorial = challenge.id === 1
  const isHiddenTextChallenge = challenge.id === 5 // Updated to match the new ID for Hidden Text
  const hasHint = challenge.id <= 22 && challenge.id !== 5 // All challenges up to Logic Gates have hints, except Hidden Text
  const isImageChallenge = challenge.id === 9 || challenge.id === 13

  // Get hint based on challenge
  const getHint = () => {
    switch (challenge.id) {
      case 2: // Cyber Safety
        return (
          <div>
            <p>To identify this harmful online behavior:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>It involves repeated negative actions online</li>
              <li>It targets a specific person</li>
              <li>It targets a specific person</li>
              <li>It uses digital technology like social media or messaging</li>
              <li>The word starts with "cyber"</li>
            </ul>
            <p className="mt-2">
              This behavior is a serious problem that can cause real harm to people, especially young people.
            </p>
          </div>
        )
      case 3: // Secret Code
        return (
          <div>
            <p>Try to decode each letter by finding what letter comes 3 positions before it in the alphabet:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>K → ? (What letter is 3 before K?)</li>
              <li>H → ? (What letter is 3 before H?)</li>
              <li>O → ? (What letter is 3 before O?)</li>
            </ul>
            <p className="mt-2">Remember the alphabet: ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          </div>
        )
      case 4: // Hidden Message
        return (
          <div>
            <p>In steganography, messages are often hidden in plain sight. Try looking at:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>The first letter of each line</li>
              <li>The last letter of each line</li>
              <li>Every nth word</li>
            </ul>
            <p className="mt-2">Sometimes the pattern is simple but easy to miss!</p>
          </div>
        )
      case 6: // Math Magic
        return (
          <div>
            <p>To find the pattern in a sequence:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Look at the differences between consecutive numbers</li>
              <li>Is there a pattern in how the differences change?</li>
              <li>Try to find a formula that generates each number</li>
            </ul>
            <p className="mt-2">
              The differences between consecutive numbers are: 4, 6, 8, 10, 12... What pattern do you see?
            </p>
          </div>
        )
      case 7: // Puzzle Box
        return (
          <div>
            <p>To solve this logic puzzle:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Try to express each digit in terms of other digits</li>
              <li>If the first digit is x, what are the other digits?</li>
              <li>Use the sum constraint to find the value of x</li>
            </ul>
            <p className="mt-2">
              Let's call the first digit x. Then the last digit would be x-1, the second digit would be 2x, and the
              third digit would be x+2x = 3x.
            </p>
          </div>
        )
      case 8: // Code Breaker
        return (
          <div>
            <p>To crack this Caesar cipher:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Try different shift values until you find "CODE" in the message</li>
              <li>Once you find the right shift, apply it to the entire message</li>
              <li>Remember there are 26 possible shifts (0-25)</li>
            </ul>
            <p className="mt-2">Try to find what shift value would turn "HTIJ" into "CODE".</p>
          </div>
        )
      case 9: // Landmark Locator
        return (
          <div>
            <p>To identify the landmark location:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>This is a famous arch in the United States</li>
              <li>It's located on the western bank of the Mississippi River</li>
              <li>It's known as the "Gateway to the West"</li>
              <li>It's in a city named after a French king</li>
            </ul>
            <p className="mt-2">Think about which state has this famous arch monument.</p>
          </div>
        )
      case 10: // Cyber History
        return (
          <div>
            <p>To solve this cybersecurity history question:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>This worm was named after its creator</li>
              <li>It was released in 1988</li>
              <li>The creator was a student at Cornell University</li>
              <li>It was one of the first worms to gain significant media attention</li>
            </ul>
            <p className="mt-2">The creator's last name starts with "M" and the worm is named after him.</p>
          </div>
        )
      case 11: // Pattern Finder
        return (
          <div>
            <p>To find the hidden pattern:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Look at the examples carefully to understand the pattern</li>
              <li>In the first example, TDOG comes from the first and last letters of the sentence</li>
              <li>In the second example, HT comes from the first letters of each sentence</li>
              <li>Which pattern fits both examples?</li>
            </ul>
            <p className="mt-2">
              Notice that the message has multiple sentences. How do you identify where each sentence starts?
            </p>
          </div>
        )
      case 12: // Cyber Detective
        return (
          <div>
            <p>When examining an email for signs it might be fake:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Check the sender's email address carefully</li>
              <li>Look for spelling mistakes in the domain name</li>
              <li>Be suspicious of urgent requests for personal information</li>
              <li>Check if the URL in links matches the company's real website</li>
              <li>Real companies don't usually ask for passwords via email</li>
            </ul>
          </div>
        )
      case 13: // Hidden Message in Sports
        return (
          <div>
            <p>To find hidden messages in images:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Look for text that might be hidden in plain sight</li>
              <li>Check areas like scoreboards, advertisements, or signs</li>
              <li>Sometimes the message is small or partially obscured</li>
              <li>Try zooming in on different parts of the image</li>
            </ul>
          </div>
        )
      case 14: // Inspect
        return (
          <div>
            <p>To find hidden information in a webpage:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Right-click on the page and select "Inspect" or press Ctrl+Shift+I (Cmd+Option+I on Mac)</li>
              <li>Look for HTML comments which start with &lt;!-- and end with --&gt;</li>
              <li>Check the HTML structure for hidden elements</li>
              <li>Examine the source code for any unusual or suspicious content</li>
            </ul>
          </div>
        )
      case 15: // Phishing Detection
        return (
          <div>
            <p>To identify phishing URLs, look for these warning signs:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Misspelled domain names (like "amaz0n" instead of "amazon")</li>
              <li>Numbers replacing letters (like using "1" instead of "l" or "0" instead of "o")</li>
              <li>Extra or different domain extensions (.net instead of .com)</li>
              <li>Subdomains that make the URL look legitimate (like "amazon.fake-site.com")</li>
              <li>Legitimate-looking URLs that actually point to suspicious domains</li>
            </ul>
            <p className="mt-2">Carefully examine each character in the domain name!</p>
          </div>
        )
      case 16: // Binary Code
        return (
          <div>
            <p>To decode the binary message:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Copy the binary numbers (click to select all)</li>
              <li>Go to any online binary to text converter</li>
              <li>Paste the binary numbers into the converter</li>
              <li>Click the convert button</li>
              <li>Check out the YouTube tutorial link for help</li>
            </ul>
            <p className="mt-2">The answer will be a simple English word. Make sure to enter it in ALL CAPS.</p>
          </div>
        )
      case 18: // Password Strength
        return (
          <div>
            <p>To identify the strongest password:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Check the length of each password (longer is better)</li>
              <li>Look for a mix of uppercase and lowercase letters</li>
              <li>Check for numbers and special characters</li>
              <li>Avoid common words or patterns (like "password" or "qwerty")</li>
            </ul>
            <p className="mt-2">
              Compare each password against these criteria. Which one has the most security features?
            </p>
          </div>
        )
      case 19: // Color Code
        return (
          <div>
            <p>To understand hex color codes:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>A hex color code has 6 digits after the # symbol</li>
              <li>The first 2 digits control the amount of red (00-FF)</li>
              <li>The middle 2 digits control the amount of green (00-FF)</li>
              <li>The last 2 digits control the amount of blue (00-FF)</li>
              <li>FF is the maximum value (255 in decimal), 00 is the minimum (0 in decimal)</li>
            </ul>
            <p className="mt-2">
              In #FFA500, we have FF for red (maximum), A5 for green (medium), and 00 for blue (none). What color has
              maximum red, some green, and no blue?
            </p>
          </div>
        )
      case 20: // Secret Symbols
        return (
          <div>
            <p>To decode the symbol message:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Use the provided key to convert each symbol to its corresponding letter</li>
              <li>Write down the letters in order</li>
              <li>Remember that 🔺 = A, 🔵 = B, 🔴 = C, etc.</li>
            </ul>
            <p className="mt-2">Try decoding the first few symbols: ⬛ ⭐ 🔺 🔴 What letters do these represent?</p>
          </div>
        )
      case 21: // Digital Footprint
        return (
          <div>
            <p>To understand digital footprints:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>A digital footprint includes any information about you that exists online</li>
              <li>This includes social media posts, comments, searches, and app usage</li>
              <li>Even if you don't post something yourself, others might post about you</li>
              <li>Some activities don't leave any digital trace</li>
            </ul>
            <p className="mt-2">
              Which of the listed activities happens completely offline with no digital connection?
            </p>
          </div>
        )
      case 22: // Logic Gates
        return (
          <div>
            <p>To solve this logic gate problem:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Follow the circuit step by step</li>
              <li>First, determine the outputs of both NOT gates</li>
              <li>Then, use those outputs as inputs to the AND gate</li>
              <li>Remember: NOT gate reverses the input (TRUE becomes FALSE, FALSE becomes TRUE)</li>
              <li>AND gate outputs TRUE only if both inputs are TRUE</li>
            </ul>
            <p className="mt-2">
              Let's work through it:
              <br />- Input A is TRUE, so NOT A (X) is FALSE
              <br />- Input B is FALSE, so NOT B (Y) is TRUE
              <br />- Now X and Y go into an AND gate. What's the output?
            </p>
          </div>
        )
      default:
        return "No hint available for this challenge."
    }
  }

  // Update the ImageViewer component to handle both images
  const ImageViewer = () => (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[60]"
      onClick={() => setShowImageViewer(false)}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-auto m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">
            {challenge.id === 9 ? "Gateway Arch - St. Louis" : "Hidden Message in Sports"}
          </h2>
          <button
            onClick={() => setShowImageViewer(false)}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-4">
          <img
            src={
              challenge.id === 9
                ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/St-Louis-Gateway-Arch-Missouri.png-rFHZn4fZHGMmB9IWzuOpHmUbOXbxUU.webp"
                : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/agent%20ball-gQsG9xIhUewNGonIPycNEuZidyvMtG.png"
            }
            alt={
              challenge.id === 9 ? "Gateway Arch in St. Louis, Missouri" : "Basketball game moment with hidden message"
            }
            className="w-full h-auto rounded-md"
          />
        </div>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-auto">
        {showPhishingInfo ? (
          <div className="p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-orange-500 mr-2" />
              <h2 className="text-xl font-bold">Phishing Alert!</h2>
            </div>
            <p className="mb-4">
              Phishing is when bad people send fake emails or messages to trick you into giving away your passwords or
              personal information. Always check emails carefully before clicking links!
            </p>
            <button
              onClick={handlePhishingInfoClose}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              I Understand
            </button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white">
              <h2 className="text-xl font-bold">{challenge.title}</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700" aria-label="Close">
                <X size={24} />
              </button>
            </div>

            <div className="p-4">
              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-500">{challenge.category}</span>
                <span className="font-medium text-indigo-600">{challenge.points} points</span>
              </div>

              {/* For Hidden Text challenge, don't show the Challenge label or question text */}
              {!isHiddenTextChallenge && (
                <div className="mb-6">
                  <h3 className="font-medium mb-2">Challenge:</h3>
                  <div
                    className="whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: challenge.question }}
                    onClick={() => {
                      if (isImageChallenge) {
                        handleImageClick()
                      }
                    }}
                  ></div>

                  {isTutorial && (
                    <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-md">
                      <p className="text-sm">
                        <strong>Tip:</strong> Type the exact phrase including punctuation and capitalization. Then click
                        the Submit Answer button to complete this tutorial challenge.
                      </p>
                    </div>
                  )}

                  {hasHint && !isTutorial && (
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setShowHint(!showHint)}
                        className="text-sm flex items-center text-indigo-600 hover:text-indigo-800"
                      >
                        <HelpCircle className="w-4 h-4 mr-1" />
                        {showHint ? "Hide Hint" : "Show Hint"}
                      </button>

                      {showHint && (
                        <div className="mt-2 p-3 bg-yellow-50 text-yellow-800 rounded-md text-sm">{getHint()}</div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* For Hidden Text challenge, just show the hidden text */}
              {isHiddenTextChallenge && (
                <div className="mb-6 min-h-[100px]" dangerouslySetInnerHTML={{ __html: challenge.question }}></div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="answer" className="block text-sm font-medium mb-1">
                    Your Answer:
                  </label>
                  <input
                    type="text"
                    id="answer"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder={isTutorial ? "Type 'Hello World!' here" : "Enter your answer here"}
                    required
                  />
                </div>

                {feedback && (
                  <div
                    className={`p-3 rounded-md mb-4 ${
                      feedback.isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {feedback.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
                >
                  {isSubmitting ? "Checking..." : "Submit Answer"}
                </button>
              </form>
            </div>
          </>
        )}
      </div>

      {/* Render image viewer if shown */}
      {showImageViewer && <ImageViewer />}
    </div>
  )
}
