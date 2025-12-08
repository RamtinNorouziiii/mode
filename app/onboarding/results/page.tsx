"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { fetchUserSummary } from "@/lib/strapi-client"
import { analyzeUserResults, type ResultAnalysis } from "@/lib/result-analysis"
import Image from "next/image"
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL

export default function ResultsPage() {
  const [analysis, setAnalysis] = useState<ResultAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadAnalysis = async () => {
      try {
        const userSummary = await fetchUserSummary()
        if (userSummary) {
          const result = analyzeUserResults(userSummary)
          setAnalysis(result)
        } else {
          setError("No user data found. Please complete the onboarding first.")
        }
      } catch (err) {
        console.error("[v0] Error loading analysis:", err)
        setError("Failed to load your style analysis. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }

    loadAnalysis()
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
            Analyzing your style...
          </h2>
          <p className="text-base md:text-lg text-muted-foreground text-balance">This may take a moment.</p>
        </div>
        <div className="flex gap-2 justify-center">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (error || !analysis) {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Error</h2>
          <p className="text-base text-muted-foreground">{error || "Unable to load results"}</p>
        </div>
        <Link href="/onboarding/intro">
          <Button size="lg" className="w-full">
            Start Over
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Your Personal Style Analysis</h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Based on your photo and preferences, here's what makes your style unique.
        </p>
      </div>
{/* User Profile Summary */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-4">Your Profile</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Height</p>
            <p className="font-semibold text-foreground">{analysis.height} cm</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Weight</p>
            <p className="font-semibold text-foreground">{analysis.weight} kg</p>
          </div>
        </div>

        {/* BMI display section */}
        <div className="border-t border-border pt-6">
          <h4 className="text-lg font-semibold text-foreground mb-3">Body Mass Index (BMI)</h4>
          <div className={`p-4 rounded-xl border-2 ${analysis.bmi.color}`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm opacity-75 mb-1">Your BMI</p>
                <p className="text-4xl font-bold">{analysis.bmi.bmi}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold mb-1">{analysis.bmi.category}</p>
                <p className="text-sm opacity-75">Risk: {analysis.bmi.riskLevel}</p>
              </div>
            </div>
            <p className="text-xs opacity-75 leading-relaxed">
              BMI Classification: {analysis.bmi.category} is defined as BMI between the ranges for this category. This
              is based on your height and weight measurements.
            </p>
          </div>
        </div>
      </Card>
      {/* Skin Undertone */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-3">Skin Undertone</h3>
        <div className="space-y-2">
          <p className="text-muted-foreground">
            Undertone: <span className="font-semibold text-foreground">{analysis.skinTone}</span>
          </p>
          <p className="text-muted-foreground">
            Lightness: <span className="font-semibold text-foreground capitalize">{analysis.lightness}</span>
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mt-3">
            Your skin has a {analysis.skinTone.toLowerCase()} undertone with {analysis.lightness.toLowerCase()}{" "}
            lightness. This helps us recommend colors that will make you glow.
          </p>
        </div>
      </Card>

      {/* Best Colors */}
      <Card className="p-6 rounded-2xl border border-border">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Best Colors</h3>
            <p className="text-sm text-green-600 dark:text-green-400 font-medium">✓ {analysis.colorPositive}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {console.log("SSSSS",analysis)}
            {analysis.bestColors.map((color) => (
              <div key={color.hexcode} className="space-y-2">
                <div
                  className="w-full aspect-square rounded-lg border-2 border-green-500 shadow-sm"
                  style={{ backgroundColor: color.hexcode }}
                  title={color.name}
                />
                <p className="text-xs font-medium text-foreground text-center leading-tight">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Very Good Colors */}
      <Card className="p-6 rounded-2xl border border-border">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Very Good Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {analysis.veryGoodColors.map((color) => (
              <div key={color.hexcode} className="space-y-2">
                <div
                  className="w-full aspect-square rounded-lg border-2 border-blue-400 shadow-sm"
                  style={{ backgroundColor: color.hexcode }}
                  title={color.name}
                />
                <p className="text-xs font-medium text-foreground text-center leading-tight">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Colors to Avoid */}
      <Card className="p-6 rounded-2xl border border-destructive/20 bg-destructive/5">
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Colors to Avoid</h3>
            <p className="text-sm text-destructive font-medium">✗ {analysis.colorNegative}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {analysis.avoidColors.map((color) => (
              <div key={color.hexcode} className="space-y-2 opacity-60">
                <div
                  className="w-full aspect-square rounded-lg border-2 border-destructive/40 shadow-sm relative"
                  style={{ backgroundColor: color.hexcode }}
                  title={color.name}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-0.5 h-8 bg-destructive/60 absolute transform rotate-45" />
                  </div>
                </div>
                <p className="text-xs font-medium text-foreground text-center leading-tight">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Body Shape */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-3">Body Shape Analysis</h3>
        <p className="text-muted-foreground">
          Body Shape: <span className="font-semibold text-foreground">{analysis.bodyShape}</span>
        </p>
        {analysis.photoUrl && (
          <div className="mt-4 rounded-lg overflow-hidden">
            <Image
              src={STRAPI_URL+analysis.photoUrl || "/placeholder.svg"}
              alt="Your uploaded photo"
              width={300}
              height={400}
              className="w-full h-auto"
            />
          </div>
        )}
      </Card>

      {/* Best Styles */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-3">Your Best Styles</h3>
        <div className="flex flex-wrap gap-2">
          {analysis.bestStyles.map((style) => (
            <span key={style} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {style}
            </span>
          ))}
        </div>
      </Card>

      {/* Recommended Patterns */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-3">Recommended Patterns</h3>
        <ul className="space-y-2">
          {analysis.recommendedPatterns.map((pattern) => (
            <li key={pattern} className="text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              {pattern}
            </li>
          ))}
        </ul>
      </Card>

      {/* Recommended Accessories */}
      <Card className="p-6 rounded-2xl border border-border">
        <h3 className="text-xl font-semibold text-foreground mb-3">Recommended Accessories</h3>
        <ul className="space-y-2">
          {analysis.recommendedAccessories.map((accessory) => (
            <li key={accessory} className="text-muted-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              {accessory}
            </li>
          ))}
        </ul>
      </Card>

      {/* Styles to Avoid */}
      {analysis.avoidStyles.length > 0 && (
        <Card className="p-6 rounded-2xl border border-border/50 bg-destructive/5">
          <h3 className="text-xl font-semibold text-foreground mb-3">Styles to Reconsider</h3>
          <div className="flex flex-wrap gap-2">
            {analysis.avoidStyles.map((style) => (
              <span
                key={style}
                className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-sm font-medium"
              >
                {style}
              </span>
            ))}
          </div>
        </Card>
      )}

      

      {/* CTA Buttons */}
      <div className="grid md:grid-cols-2 gap-3 pt-4">
        <Button variant="outline" size="lg" className="w-full rounded-xl bg-transparent">
          Build Your Capsule Wardrobe
        </Button>
        <Button size="lg" className="w-full rounded-xl">
          Explore Trends
        </Button>
      </div>

      {/* Home Link */}
      <Link href="/" className="block">
        <Button variant="ghost" size="lg" className="w-full">
          Back to Home
        </Button>
      </Link>
    </div>
  )
}
