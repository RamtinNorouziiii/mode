"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SkinToneColorSelector } from "@/components/onboarding/skin-tone-color-selector"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { RGBColor } from "@/lib/strapi-client"
import { submitBodyInfo, getUserBodyInfo } from "@/lib/strapi-client"

export default function BodyInfoPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [formData, setFormData] = useState({
    gender: "",
    height: "",
    weight: "",
    birthday: "",
    foreheadColor: { r: 255, g: 204, b: 170 } as RGBColor,
    cheekColor: { r: 255, g: 179, b: 145 } as RGBColor,
    chinColor: { r: 240, g: 192, b: 163 } as RGBColor,
  })

  const genderOptions = ["Female", "Male", "Non-binary"]

  useEffect(() => {
    const loadExistingData = async () => {
      try {
        const existingData = await getUserBodyInfo()
        if (existingData) {
          setFormData({
            gender: existingData.gender || "",
            height: existingData.height?.toString() || "",
            weight: existingData.weight?.toString() || "",
            birthday: existingData.birthday || "",
            foreheadColor: existingData.foreheadColor || { r: 255, g: 204, b: 170 },
            cheekColor: existingData.cheekColor || { r: 255, g: 179, b: 145 },
            chinColor: existingData.chinColor || { r: 240, g: 192, b: 163 },
          })
        }
      } catch (error) {
        console.error("Error loading body info:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingData()
  }, [])

  const handleGenderSelect = (gender: string) => {
    setFormData((prev) => ({ ...prev, gender }))
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleColorChange = (colorField: string, color: RGBColor) => {
    setFormData((prev) => ({ ...prev, [colorField]: color }))
  }

  const isComplete = formData.gender && formData.height && formData.weight && formData.birthday

  const handleContinue = async () => {
    if (!isComplete) return

    setIsLoading(true)
    try {
      await submitBodyInfo({
        gender: formData.gender,
        height: Number.parseInt(formData.height),
        weight: Number.parseInt(formData.weight),
        birthday: formData.birthday,
        foreheadColor: formData.foreheadColor,
        cheekColor: formData.cheekColor,
        chinColor: formData.chinColor,
      })

      sessionStorage.setItem("bodyInfo", JSON.stringify(formData))
      router.push("/onboarding/body-conditions")
    } catch (error) {
      console.error("Error submitting body info:", error)
      alert("Failed to save body information. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your information...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Tell us about yourself</h2>
      </div>

      <div className="space-y-6">
        {/* Gender Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-foreground">Gender</label>
          <div className="grid grid-cols-3 gap-3">
            {genderOptions.map((option) => (
              <Card
                key={option}
                onClick={() => handleGenderSelect(option)}
                className={`p-4 cursor-pointer transition-all text-center font-medium rounded-xl ${
                  formData.gender === option
                    ? "border-2 border-primary bg-primary/5"
                    : "border border-border hover:border-muted-foreground"
                }`}
              >
                {option}
              </Card>
            ))}
          </div>
        </div>

        {/* Height Input */}
        <div className="space-y-3">
          <label htmlFor="height" className="block text-sm font-semibold text-foreground">
            Height (cm)
          </label>
          <input
            id="height"
            type="number"
            placeholder="e.g., 170"
            value={formData.height}
            onChange={(e) => handleInputChange("height", e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>

        {/* Weight Input */}
        <div className="space-y-3">
          <label htmlFor="weight" className="block text-sm font-semibold text-foreground">
            Weight (kg)
          </label>
          <input
            id="weight"
            type="number"
            placeholder="e.g., 55"
            value={formData.weight}
            onChange={(e) => handleInputChange("weight", e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>

        <div className="space-y-6 p-6 bg-gradient-to-br from-amber-50/40 to-rose-50/40 rounded-2xl border border-border">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Skin Tone Detection</h3>
            <p className="text-sm text-muted-foreground">
              Select colors from three areas of your face using the color pickers below.
            </p>
          </div>

          <div className="space-y-4">
            <SkinToneColorSelector
              label="Forehead Color"
              value={formData.foreheadColor}
              onChange={(color) => handleColorChange("foreheadColor", color)}
            />

            <SkinToneColorSelector
              label="Cheek Color"
              value={formData.cheekColor}
              onChange={(color) => handleColorChange("cheekColor", color)}
            />

            <SkinToneColorSelector
              label="Chin Color"
              value={formData.chinColor}
              onChange={(color) => handleColorChange("chinColor", color)}
            />
          </div>
        </div>

        {/* Birthday Input */}
        <div className="space-y-3">
          <label htmlFor="birthday" className="block text-sm font-semibold text-foreground">
            Birthday
          </label>
          <input
            id="birthday"
            type="date"
            value={formData.birthday}
            onChange={(e) => handleInputChange("birthday", e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/intro" className="flex-1">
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
