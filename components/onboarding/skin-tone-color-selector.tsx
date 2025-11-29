"use client"

import type React from "react"

import { useState } from "react"
import type { RGBColor } from "@/lib/strapi-client"
import { hexToRgb, rgbToHex } from "@/lib/color-utils"

interface SkinToneColorSelectorProps {
  label: string
  value: RGBColor
  onChange: (color: RGBColor) => void
}

export function SkinToneColorSelector({ label, value, onChange }: SkinToneColorSelectorProps) {
  const hexValue = rgbToHex(value.r, value.g, value.b)
  const [colorHex, setColorHex] = useState(hexValue)

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value
    setColorHex(newHex)
    const rgb = hexToRgb(newHex)
    onChange(rgb)
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex-1">
        <label className="block text-sm font-semibold text-foreground mb-2">{label}</label>
        <input
          type="color"
          value={colorHex}
          onChange={handleColorChange}
          className="w-full h-12 rounded-xl cursor-pointer border-2 border-border hover:border-primary transition-colors"
        />
      </div>
      <div className="w-16 h-16 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: colorHex }} />
    </div>
  )
}
