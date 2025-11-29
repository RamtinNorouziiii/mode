"use client"

import { useState } from "react"
import type { RGBColor } from "@/lib/strapi-client"

interface RGBColorPickerProps {
  label: string
  value: RGBColor
  onChange: (color: RGBColor) => void
}

export function RGBColorPicker({ label, value, onChange }: RGBColorPickerProps) {
  const [showPicker, setShowPicker] = useState(false)

  const handleColorChange = (channel: "r" | "g" | "b", newValue: number) => {
    onChange({
      ...value,
      [channel]: Math.max(0, Math.min(255, newValue)),
    })
  }

  const rgbString = `rgb(${value.r}, ${value.g}, ${value.b})`

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-foreground">{label}</label>

      <div className="flex items-center gap-3">
        <div
          onClick={() => setShowPicker(!showPicker)}
          className="w-16 h-16 rounded-xl border-2 border-border cursor-pointer hover:border-primary transition-colors shadow-sm"
          style={{ backgroundColor: rgbString }}
          title={`RGB(${value.r}, ${value.g}, ${value.b})`}
        />

        <div className="flex-1 space-y-2">
          {showPicker && (
            <div className="space-y-2 p-3 bg-muted rounded-lg border border-border">
              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-foreground w-6">R:</label>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={value.r}
                  onChange={(e) => handleColorChange("r", Number.parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={value.r}
                  onChange={(e) => handleColorChange("r", Number.parseInt(e.target.value))}
                  className="w-12 px-2 py-1 border border-input rounded text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-foreground w-6">G:</label>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={value.g}
                  onChange={(e) => handleColorChange("g", Number.parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={value.g}
                  onChange={(e) => handleColorChange("g", Number.parseInt(e.target.value))}
                  className="w-12 px-2 py-1 border border-input rounded text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs font-medium text-foreground w-6">B:</label>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={value.b}
                  onChange={(e) => handleColorChange("b", Number.parseInt(e.target.value))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min="0"
                  max="255"
                  value={value.b}
                  onChange={(e) => handleColorChange("b", Number.parseInt(e.target.value))}
                  className="w-12 px-2 py-1 border border-input rounded text-sm"
                />
              </div>

              <p className="text-xs text-muted-foreground pt-2">
                RGB({value.r}, {value.g}, {value.b})
              </p>
            </div>
          )}

          {!showPicker && (
            <p className="text-xs text-muted-foreground">
              RGB({value.r}, {value.g}, {value.b})
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
