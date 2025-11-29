"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { getUserBodyInfo } from "@/lib/strapi-client"
import type { RGBColor } from "@/lib/strapi-client"

interface BodyInfoResult {
  id: string
  attributes: {
    gender: string
    height: number
    weight: number
    birthday: string
    averageSkinColor: RGBColor
  }
}

export default function ResultPage() {
  const [bodyInfo, setBodyInfo] = useState<BodyInfoResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBodyInfo = async () => {
      try {
        const data = await getUserBodyInfo()
        if (data) {
          setBodyInfo(data)
        } else {
          setError("No body information found. Please complete the form first.")
        }
      } catch (err) {
        console.error("Error fetching body info:", err)
        setError("Failed to load your style analysis. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchBodyInfo()
  }, [])

  const rgbToHex = (rgb: RGBColor): string => {
    return (
      "#" +
      [rgb.r, rgb.g, rgb.b]
        .map((x) => {
          const hex = x.toString(16)
          return hex.length === 1 ? "0" + hex : hex
        })
        .join("")
        .toUpperCase()
    )
  }

  const colorPalette = [
    { name: "Navy Blue", hex: "#001F3F" },
    { name: "Cream", hex: "#FFFDD0" },
    { name: "Charcoal", hex: "#36454F" },
    { name: "Rose Gold", hex: "#B76E79" },
  ]

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Loading your results...</h2>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Error</h2>
          <p className="text-base text-muted-foreground">{error}</p>
        </div>
        <Link href="/onboarding/body-info">
          <Button size="lg" className="w-full">
            Go Back to Form
          </Button>
        </Link>
      </div>
    )
  }

  const skinColorHex = bodyInfo?.attributes.averageSkinColor
    ? rgbToHex(bodyInfo.attributes.averageSkinColor)
    : "#C0A878"

  return (
    <div className="space-y-12">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Your Personal Style Analysis</h2>
      </div>

      {/* Skin Undertone / Average Skin Color */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Your Skin Undertone</h3>
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div
              className="w-24 h-24 rounded-xl border-2 border-border shadow-md"
              style={{ backgroundColor: skinColorHex }}
              title={`RGB(${bodyInfo?.attributes.averageSkinColor.r}, ${bodyInfo?.attributes.averageSkinColor.g}, ${bodyInfo?.attributes.averageSkinColor.b})`}
            />
            <div>
              <p className="font-semibold text-foreground">Your Average Skin Tone</p>
              <p className="text-sm text-muted-foreground">{skinColorHex} - Calculated from your face analysis</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Color Palette */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Recommended Color Palette</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {colorPalette.map((color) => (
            <Card key={color.hex} className="p-4 space-y-3">
              <div
                className="w-full aspect-square rounded-lg border border-border"
                style={{ backgroundColor: color.hex }}
              />
              <div>
                <p className="font-semibold text-sm text-foreground">{color.name}</p>
                <p className="text-xs text-muted-foreground">{color.hex}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Body Profile */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground">Your Profile</h3>
        <div className="grid gap-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium text-foreground">Gender</p>
              <p className="text-muted-foreground capitalize">{bodyInfo?.attributes.gender}</p>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium text-foreground">Height</p>
              <p className="text-muted-foreground">{bodyInfo?.attributes.height} cm</p>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium text-foreground">Weight</p>
              <p className="text-muted-foreground">{bodyInfo?.attributes.weight} kg</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Additional Sections */}
      <div className="grid gap-4">
        <Card className="p-6 bg-accent/5 border-accent space-y-2">
          <h4 className="font-semibold text-foreground">Explore the Latest Trends</h4>
          <p className="text-sm text-muted-foreground">Discover what's trending this season that matches your style.</p>
        </Card>
        <Card className="p-6 bg-accent/5 border-accent space-y-2">
          <h4 className="font-semibold text-foreground">Build your Capsule Wardrobe</h4>
          <p className="text-sm text-muted-foreground">Essential pieces to mix and match for a versatile wardrobe.</p>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/preferences" className="flex-1">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Back
          </Button>
        </Link>
        <Link href="/" className="flex-1">
          <Button size="lg" className="w-full">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  )
}
