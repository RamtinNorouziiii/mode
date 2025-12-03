"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { submitBodyConditions, getUserBodyConditions } from "@/lib/strapi-client"

export default function BodyConditionsPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [conditions, setConditions] = useState({
    pregnancy: false,
    postSurgery: false,
    hijab: false,
    other: false,
    otherText: "",
  })

  useEffect(() => {
    const loadExistingData = async () => {
      try {
        const existingData = await getUserBodyConditions()
        if (existingData) {
          setConditions({
            pregnancy: existingData.pregnant || false,
            postSurgery: existingData.postSurgery || false,
            hijab: existingData.hijab || false,
            other: !!existingData.other,
            otherText: existingData.other || "",
          })
        }
      } catch (error) {
        console.error("Error loading body conditions:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingData()
  }, [])

  const handleToggle = (key: keyof typeof conditions) => {
    setConditions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleOtherChange = (text: string) => {
    setConditions((prev) => ({
      ...prev,
      otherText: text,
    }))
  }

  const conditionOptions = [
    {
      id: "pregnancy",
      label: "Pregnancy",
      icon: "👶",
      description: "Affects fit and style preferences during pregnancy",
    },
    {
      id: "postSurgery",
      label: "Post-surgery or special body support",
      icon: "💪",
      description: "Recovering or managing special body support needs",
    },
    {
      id: "hijab",
      label: "Wearing hijab / modest dressing preference",
      icon: "🧕",
      description: "Modest dressing style preferences",
    },
    {
      id: "other",
      label: "Other",
      icon: "✨",
      description: "Something special about your body",
    },
  ]

  const handleContinue = async () => {
    setIsLoading(true)
    try {
      await submitBodyConditions({
        pregnant: conditions.pregnancy,
        postSurgery: conditions.postSurgery,
        hijab: conditions.hijab,
        other: conditions.otherText,
      })

      router.push("/onboarding/upload-photo")
    } catch (error) {
      console.error("Error submitting body conditions:", error)
      alert("Failed to save conditions. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your conditions...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
          Every body is unique - let us know if there's something special about yours.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Please select any conditions that may affect your fit or style preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {conditionOptions.map((option) => (
          <Card
            key={option.id}
            onClick={() => handleToggle(option.id as keyof typeof conditions)}
            className={`p-6 cursor-pointer transition-all rounded-2xl shadow-sm hover:shadow-md ${
              conditions[option.id as keyof typeof conditions]
                ? "border-2 border-primary bg-primary/5"
                : "border border-border hover:border-primary/30"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="text-4xl">{option.icon}</div>
                <div className="flex-1">
                  <label className="block font-semibold text-foreground cursor-pointer">{option.label}</label>
                  <p className="text-xs text-muted-foreground mt-1">{option.description}</p>
                </div>
              </div>
              {option.id === "other" && conditions.other && (
                <input
                  type="text"
                  placeholder="Please describe..."
                  value={conditions.otherText}
                  onChange={(e) => handleOtherChange(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all"
                />
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/body-info" className="flex-1">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Back
          </Button>
        </Link>
        <button onClick={handleContinue} className="flex-1" disabled={isLoading}>
          <Button size="lg" className="w-full" disabled={isLoading}>
            {isLoading ? "Saving..." : "Continue"}
          </Button>
        </button>
      </div>
    </div>
  )
}
