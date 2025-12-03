"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react"
import { createPhotoUploadRecord, getPhotoUploadData } from "@/lib/strapi-client"

interface ControlPoint {
  id: string
  x: number
  y: number
  label: string
}

export default function AdjustOutlinePage() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [fileId, setFileId] = useState<number | null>(null)
  const [points, setPoints] = useState<ControlPoint[]>([
    { id: "top", x: 50, y: 20, label: "Top of Head" },
    { id: "shoulder-left", x: 25, y: 30, label: "Left Shoulder" },
    { id: "shoulder-right", x: 90, y: 30, label: "Right Shoulder" },
    { id: "ankle", x: 50, y: 95, label: "Ankle" },
  ])

  const [draggingPoint, setDraggingPoint] = useState<string | null>(null)
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null)
  const [zoom, setZoom] = useState(100)
  const [isSaving, setIsSaving] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const router = useRouter()

  const defaultPoints: ControlPoint[] = [
    { id: "top", x: 50, y: 20, label: "Top of Head" },
    { id: "shoulder-left", x: 25, y: 30, label: "Left Shoulder" },
    { id: "shoulder-right", x: 90, y: 30, label: "Right Shoulder" },
    { id: "ankle", x: 50, y: 95, label: "Ankle" },
  ]

  useEffect(() => {
    const loadExistingData = async () => {
      try {
        const savedPhoto = sessionStorage.getItem("uploadedPhoto")
        const savedFileId = sessionStorage.getItem("uploadedPhotoFileId")

        if (savedPhoto) {
          setPhoto(savedPhoto)
        }

        if (savedFileId) {
          setFileId(Number(savedFileId))
          console.log("[v0] File ID loaded from session:", savedFileId)
        }

        // Try to load existing outline data from Strapi
        const existingPhotoData = await getPhotoUploadData()
        if (existingPhotoData?.outlineData?.points) {
          setPoints(existingPhotoData.outlineData.points)
          console.log("[v0] Loaded existing outline points:", existingPhotoData.outlineData.points)
        }
      } catch (error) {
        console.error("Error loading outline data:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingData()
  }, [])

  const handleMouseDown = (pointId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setDraggingPoint(pointId)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingPoint || !containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    setPoints((prev) =>
      prev.map((p) =>
        p.id === draggingPoint
          ? {
              ...p,
              x: Math.max(10, Math.min(90, x)),
              y: Math.max(0, Math.min(100, y)),
            }
          : p,
      ),
    )
  }

  const handleMouseUp = () => {
    setDraggingPoint(null)
  }

  const handleReset = () => {
    setPoints(defaultPoints)
    setZoom(100)
  }

  const generateOutlinePath = (): string => {
    if (points.length === 0) return ""

    const sorted = [...points].sort((a, b) => a.y - b.y)
    let path = `M ${sorted[0].x} ${sorted[0].y}`

    const topPoint = sorted[0]
    const isTopOnRight = topPoint.x >= 50

    const rightSide = sorted.filter((p) => p.x >= 50)
    rightSide.forEach((p, i) => {
      if (isTopOnRight && i === 0) return
      path += ` L ${p.x} ${p.y}`
    })

    const leftSide = sorted.filter((p) => p.x < 50).reverse()
    leftSide.forEach((p) => {
      path += ` L ${p.x} ${p.y}`
    })

    path += " Z"

    console.log(
      "[v0] Generated path:",
      path,
      "with",
      sorted.length,
      "points, rightSide:",
      rightSide.length,
      "leftSide:",
      leftSide.length,
    )
    return path
  }

  const handleNext = async () => {
    if (!fileId) {
      setError("No photo file ID found. Please go back and upload again.")
      return
    }

    setIsSaving(true)
    setError(null)

    try {
      const outlineData = {
        points: points.map((p) => ({
          id: p.id,
          x: p.x,
          y: p.y,
        })),
        capturedAt: new Date().toISOString(),
      }

      console.log("[v0] Creating photo upload record with file ID:", fileId)
      await createPhotoUploadRecord(fileId, outlineData)

      sessionStorage.setItem("outlineData", JSON.stringify(outlineData))

      router.push("/onboarding/style-selection")
    } catch (err: any) {
      console.error("[v0] Error saving outline:", err)
      setError(err.message || "Failed to save outline. Please try again.")
      setIsSaving(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your outline...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Adjust your body outline</h2>
        <p className="text-base md:text-lg text-muted-foreground">Drag the points to match your body shape</p>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg">
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div
        ref={containerRef}
        className="relative bg-muted rounded-2xl overflow-hidden shadow-lg border border-border flex items-center justify-center"
        style={{
          aspectRatio: "9/16",
          maxHeight: "500px",
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {photo ? (
          <img
            ref={imgRef}
            src={photo || "/placeholder.svg"}
            alt="Your photo for outline adjustment"
            className="w-full h-full object-contain"
            style={{
              zoom: `${zoom}%`,
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full text-muted-foreground">
            <p>No photo uploaded. Please go back and upload a photo.</p>
          </div>
        )}

        {photo && (
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              zoom: `${zoom}%`,
              transformOrigin: "top center",
            }}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d={generateOutlinePath()}
              stroke="#e85d75"
              strokeWidth="0.8"
              strokeDasharray="3,3"
              fill="none"
              opacity="0.8"
            />

            {points.map((point) => (
              <g key={point.id}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={hoveredPoint === point.id ? "2.5" : "1.5"}
                  fill="#e85d75"
                  stroke="white"
                  strokeWidth="0.3"
                  className="cursor-grab hover:opacity-80 transition-all"
                  style={{ pointerEvents: "auto" }}
                  onMouseDown={(e) => handleMouseDown(point.id, e as any)}
                  onMouseEnter={() => setHoveredPoint(point.id)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />

                {hoveredPoint === point.id && (
                  <text
                    x={point.x}
                    y={point.y - 3}
                    textAnchor="middle"
                    fontSize="2"
                    fill="white"
                    stroke="#e85d75"
                    strokeWidth="0.3"
                    fontWeight="bold"
                    className="pointer-events-none"
                    style={{
                      textShadow: "0 1px 2px rgba(0, 0, 0, 0.5)",
                      userSelect: "none",
                    }}
                  >
                    {point.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex gap-2 justify-center flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setZoom((prev) => Math.max(50, prev - 20))}
          className="gap-2"
        >
          <ZoomOut className="w-4 h-4" />
          Zoom Out
        </Button>
        <Button variant="outline" size="sm" onClick={handleReset} className="gap-2 bg-transparent">
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setZoom((prev) => Math.min(200, prev + 20))}
          className="gap-2"
        >
          <ZoomIn className="w-4 h-4" />
          Zoom In
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/upload-photo" className="flex-1">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Back
          </Button>
        </Link>
        <button onClick={handleNext} className="flex-1" disabled={isSaving}>
          <Button size="lg" className="w-full" disabled={isSaving}>
            {isSaving ? "Saving..." : "Next"}
          </Button>
        </button>
      </div>
    </div>
  )
}
