"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { submitStyleSelection, getUserStyleSelection } from "@/lib/strapi-client"

const styleOptions = [
  { id: 1, name: "Tan Suit", image: "/onboarding-assets/style-2-elegant.png" },
  { id: 2, name: "Light Brown Suit", image: "/onboarding-assets/style-6-suit.png" },
  { id: 3, name: "Trench Coat", image: "/onboarding-assets/style-5-professional.png" },
  { id: 4, name: "Vintage Beige", image: "/onboarding-assets/style-3-vintage.png" },
  { id: 5, name: "Gray Sweatsuit", image: "/onboarding-assets/style-4-minimalist.png" },
  { id: 6, name: "Casual Cool", image: "/onboarding-assets/style-1-casual.png" },
  { id: 7, name: "Street Casual", image: "/onboarding-assets/style-1-casual.png" },
  { id: 8, name: "Boho Chic", image: "/onboarding-assets/style-2-elegant.png" },
  { id: 9, name: "Brown Two-Piece", image: "/onboarding-assets/style-5-professional.png" },
  { id: 10, name: "Romantic", image: "/onboarding-assets/style-3-vintage.png" },
  { id: 11, name: "Floral Dress", image: "/onboarding-assets/style-4-minimalist.png" },
  { id: 12, name: "Elegance", image: "/onboarding-assets/style-6-suit.png" },
]

export default function StyleSelectionPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [selectedStyles, setSelectedStyles] = useState<number[]>([])

  useEffect(() => {
    const loadExistingStyles = async () => {
      try {
        const existingStyles = await getUserStyleSelection()
        if (existingStyles?.selectedStyles && Array.isArray(existingStyles.selectedStyles)) {
          const styleIds = existingStyles.selectedStyles
            .map((styleName: string) => styleOptions.find((s) => s.name === styleName)?.id)
            .filter((id): id is number => id !== undefined)
          setSelectedStyles(styleIds)
        }
      } catch (error) {
        console.error("Error loading style selection:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingStyles()
  }, [])

  const toggleStyle = (id: number) => {
    setSelectedStyles((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const isComplete = selectedStyles.length >= 5 && selectedStyles.length <= 10

  const handleContinue = async () => {
    if (!isComplete) return

    setIsLoading(true)
    try {
      const selectedNames = selectedStyles.map((id) => styleOptions.find((s) => s.id === id)?.name).filter(Boolean)

      await submitStyleSelection(selectedNames as string[])

      router.push("/onboarding/preferences")
    } catch (error) {
      console.error("Error submitting style selection:", error)
      alert("Failed to save style selection. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your styles...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Find your style</h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Choose 5-10 styles that you like the most. This helps us understand your fashion taste.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {styleOptions.map((style) => (
          <Card
            key={style.id}
            onClick={() => toggleStyle(style.id)}
            className={`cursor-pointer transition-all duration-300 rounded-2xl overflow-hidden h-56 flex flex-col items-center justify-center p-4 group relative ${
              selectedStyles.includes(style.id)
                ? "border-2 border-primary ring-2 ring-primary ring-offset-2 shadow-lg"
                : "border border-border hover:border-primary/30 hover:shadow-md"
            }`}
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden -m-4">
              <Image
                src={style.image || "/placeholder.svg"}
                alt={style.name}
                width={200}
                height={300}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 rounded-b-2xl">
              <p className="font-semibold text-white text-center text-sm">{style.name}</p>
            </div>
            {selectedStyles.includes(style.id) && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            )}
          </Card>
        ))}
      </div>

      <div className="text-sm text-muted-foreground text-center bg-background/50 py-3 rounded-lg">
        {selectedStyles.length} / 5-10 selected
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/adjust-outline" className="flex-1">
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
