"use client"

import type React from "react"

import { useState, useRef } from "react"
import type { RGBColor } from "@/lib/strapi-client"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface VisualColorPickerProps {
  label: string
  description?: string
  value: RGBColor
  onChange: (color: RGBColor) => void
}

export function VisualColorPicker({ label, description, value, onChange }: VisualColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hue, setHue] = useState(0)
  const [saturation, setSaturation] = useState(100)
  const [brightness, setBrightness] = useState(100)
  const saturationBoxRef = useRef<HTMLDivElement>(null)

  // Convert HSB to RGB
  const hsbToRgb = (h: number, s: number, b: number): RGBColor => {
    const c = (b / 100) * (s / 100)
    const x = c * (1 - (((h / 60) % 2) - 1) * Math.abs(((h / 60) % 2) - 1))
    const m = b / 100 - c

    let r = 0,
      g = 0,
      b_val = 0

    if (h >= 0 && h < 60) {
      r = c
      g = x
      b_val = 0
    } else if (h >= 60 && h < 120) {
      r = x
      g = c
      b_val = 0
    } else if (h >= 120 && h < 180) {
      r = 0
      g = c
      b_val = x
    } else if (h >= 180 && h < 240) {
      r = 0
      g = x
      b_val = c
    } else if (h >= 240 && h < 300) {
      r = x
      g = 0
      b_val = c
    } else if (h >= 300 && h < 360) {
      r = c
      g = 0
      b_val = x
    }

    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b_val + m) * 255),
    }
  }

  // Convert RGB to HSB
  const rgbToHsb = (color: RGBColor): [number, number, number] => {
    const r = color.r / 255
    const g = color.g / 255
    const b = color.b / 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const c = max - min
    const b_val = max * 100

    let h = 0
    if (c === 0) {
      h = 0
    } else if (max === r) {
      h = 60 * ((g - b) / c + (g < b ? 6 : 0))
    } else if (max === g) {
      h = 60 * ((b - r) / c + 2)
    } else {
      h = 60 * ((r - g) / c + 4)
    }

    const s = b_val === 0 ? 0 : (c / max) * 100

    return [h, s, b_val]
  }

  // Initialize HSB from RGB on first render
  if (isOpen && saturation === 100 && brightness === 100 && hue === 0 && value.r !== 0) {
    const [h, s, b] = rgbToHsb(value)
    setHue(h)
    setSaturation(s)
    setBrightness(b)
  }

  const currentRgb = hsbToRgb(hue, saturation, brightness)
  const rgbString = `rgb(${currentRgb.r}, ${currentRgb.g}, ${currentRgb.b})`

  const handleSaturationBoxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!saturationBoxRef.current) return

    const rect = saturationBoxRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newSat = Math.max(0, Math.min(100, (x / rect.width) * 100))
    const newBright = Math.max(0, Math.min(100, 100 - (y / rect.height) * 100))

    setSaturation(newSat)
    setBrightness(newBright)
    onChange(hsbToRgb(hue, newSat, newBright))
  }

  const handleHueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHue = Number.parseFloat(e.target.value)
    setHue(newHue)
    onChange(hsbToRgb(newHue, saturation, brightness))
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button className="w-full text-left group">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-foreground">{label}</label>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}

            {/* Color Preview Circle */}
            <div className="flex items-center gap-3">
              <div
                className="w-20 h-20 rounded-full border-4 border-border shadow-lg cursor-pointer transition-all group-hover:shadow-xl group-hover:border-primary"
                style={{ backgroundColor: rgbString }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Selected Color</p>
                <p className="text-xs text-muted-foreground">
                  RGB({currentRgb.r}, {currentRgb.g}, {currentRgb.b})
                </p>
              </div>
            </div>
          </div>
        </button>
      </PopoverTrigger>

      <PopoverContent className="w-80 p-4 space-y-4">
        <div className="space-y-3">
          {/* Saturation & Value Box */}
          <div
            ref={saturationBoxRef}
            onClick={handleSaturationBoxClick}
            className="w-full h-40 rounded-lg border-2 border-border cursor-crosshair relative"
            style={{
              background: `linear-gradient(to right, white, hsl(${hue}, 100%, 50%)), 
                           linear-gradient(to bottom, transparent, black)`,
              backgroundBlendMode: "multiply",
            }}
          >
            {/* Draggable Pointer */}
            <div
              className="absolute w-5 h-5 border-3 border-white rounded-full shadow-lg pointer-events-none"
              style={{
                left: `${saturation}%`,
                top: `${100 - brightness}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          </div>

          {/* Hue Slider */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Hue</label>
            <input
              type="range"
              min="0"
              max="360"
              value={hue}
              onChange={handleHueChange}
              className="w-full h-3 rounded-lg bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-red-500 appearance-none cursor-pointer accent-white"
            />
          </div>

          {/* Color Info */}
          <div className="p-3 bg-muted/30 rounded-lg border border-border">
            <p className="text-xs font-mono text-center text-foreground">
              RGB({currentRgb.r}, {currentRgb.g}, {currentRgb.b})
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
