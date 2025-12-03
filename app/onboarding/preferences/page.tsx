"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { submitPreferenceAnswers, getUserPreferenceAnswers } from "@/lib/strapi-client"

interface Question {
  id: string
  title: string
  description?: string
  options: string[]
}

const questions: Question[] = [
  {
    id: "fit",
    title: "What kind of fit makes you feel best?",
    description: "Choose the fit that feels most natural and comfortable for you",
    options: [
      "Fitted - I like it shaped and sleek",
      "Regular - Not too tight, not too loose",
      "Oversized - Loose and comfy",
    ],
  },
  {
    id: "style",
    title: "What's your go-to daily style?",
    description: "Pick the one that best describes how you usually dressed",
    options: ["Feminine & Elegant", "Casual & Easy", "Minimal & Neutral", "Trendy & Bold"],
  },
  {
    id: "shoes",
    title: "What shoes do you wear most often?",
    description: "Select the type you reach for the most",
    options: ["Sneakers", "Flats", "Heels", "Boots"],
  },
]

export default function PreferencesPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  useEffect(() => {
    const loadExistingAnswers = async () => {
      try {
        const existingAnswers = await getUserPreferenceAnswers()
        if (existingAnswers?.style && Array.isArray(existingAnswers.style)) {
          const answersMap: Record<string, string> = {}
          const styleArray = existingAnswers.style as string[]

          // Map the style array back to question IDs based on order
          if (styleArray.length >= 1) answersMap.fit = styleArray[0]
          if (styleArray.length >= 2) answersMap.style = styleArray[1]
          if (styleArray.length >= 3) answersMap.shoes = styleArray[2]

          setAnswers(answersMap)
        }
      } catch (error) {
        console.error("Error loading preference answers:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingAnswers()
  }, [])

  const handleSelectAnswer = (questionId: string, option: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }))
  }

  const isComplete = questions.every((q) => answers[q.id])

  const handleContinue = async () => {
    if (!isComplete) return

    setIsLoading(true)

    try {
      await submitPreferenceAnswers(answers)

      router.push("/onboarding/loading")
    } catch (error) {
      console.error("Error submitting preferences:", error)
      alert("Failed to save preferences. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your preferences...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
          Let's get to know your style better
        </h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Just a few quick questions to understand your comfort and fashion habits better.
        </p>
      </div>

      <div className="space-y-8">
        {questions.map((question) => (
          <div key={question.id} className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{question.title}</h3>
              {question.description && <p className="text-sm text-muted-foreground mt-1">{question.description}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {question.options.map((option) => (
                <Card
                  key={option}
                  onClick={() => handleSelectAnswer(question.id, option)}
                  className={`p-4 cursor-pointer transition-all text-center font-medium rounded-xl ${
                    answers[question.id] === option
                      ? "border-2 border-primary bg-primary/5"
                      : "border border-border hover:border-muted-foreground"
                  }`}
                >
                  {option}
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/style-selection" className="flex-1">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Back
          </Button>
        </Link>
        <button onClick={handleContinue} className="flex-1" disabled={!isComplete || isLoading}>
          <Button size="lg" className="w-full" disabled={!isComplete || isLoading}>
            {isLoading ? "Saving..." : "Continue"}
          </Button>
        </button>
      </div>
    </div>
  )
}
