export interface Challenge {
  id: number
  title: string
  difficulty: "Easy" | "Medium" | "Hard" | "Expert"
  points: number
  category: string
  question: string
  answer: string
}
