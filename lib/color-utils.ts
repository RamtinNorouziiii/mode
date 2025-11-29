// Utility function to convert HEX to RGB
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const parsed = hex.replace("#", "")
  return {
    r: Number.parseInt(parsed.substring(0, 2), 16),
    g: Number.parseInt(parsed.substring(2, 4), 16),
    b: Number.parseInt(parsed.substring(4, 6), 16),
  }
}

// Utility function to convert RGB to HEX
export function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16)
        return hex.length === 1 ? "0" + hex : hex
      })
      .join("")
  )
}
