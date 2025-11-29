"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { uploadPhotoToStrapi } from "@/lib/strapi-client"

export default function UploadPhotoPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [image, setImage] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    handleFile(droppedFile)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) handleFile(selectedFile)
  }

  const handleFile = (selectedFile: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageData = e.target?.result as string
      setImage(imageData)
      setFile(selectedFile)
      setError(null)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleNext = async () => {
    if (!image || !file) return

    setIsUploading(true)
    setError(null)

    try {
      const fileId = await uploadPhotoToStrapi(file)
      console.log("[v0] File uploaded with ID:", fileId)

      // Store file ID and photo in session for adjust-outline page
      sessionStorage.setItem("uploadedPhotoFileId", String(fileId))
      sessionStorage.setItem("uploadedPhoto", image)

      router.push("/onboarding/adjust-outline")
    } catch (err: any) {
      console.error("[v0] Photo upload error:", err)
      setError(err.message || "Failed to upload photo. Please try again.")
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Upload your full-body photo</h2>
        <p className="text-base md:text-lg text-muted-foreground">
          Stand straight in good light, wear fitted clothes, and make sure your full body is visible.
        </p>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive text-destructive px-4 py-3 rounded-lg">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {image ? (
        <div className="space-y-4">
          <div
            className="relative bg-muted rounded-2xl overflow-hidden shadow-lg border border-border"
            style={{ aspectRatio: "9/16", maxHeight: "400px" }}
          >
            <img
              src={image || "/placeholder.svg"}
              alt="Uploaded full-body photo"
              className="w-full h-full object-cover"
            />
          </div>
          <Button
            variant="outline"
            size="lg"
            className="w-full bg-transparent"
            onClick={() => {
              setImage(null)
              setFile(null)
              setError(null)
            }}
          >
            Upload Different Photo
          </Button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-colors ${
            isDragging ? "border-primary bg-accent/10" : "border-muted-foreground/30 hover:border-muted-foreground/60"
          }`}
        >
          <div className="mb-6 flex justify-center gap-4">
            <div className="text-center">
              <svg width="60" height="120" viewBox="0 0 60 120" className="mx-auto mb-2 opacity-50">
                <circle cx="30" cy="15" r="8" fill="currentColor" />
                <rect x="22" y="25" width="16" height="25" fill="currentColor" />
                <rect x="18" y="50" width="8" height="35" fill="currentColor" />
                <rect x="34" y="50" width="8" height="35" fill="currentColor" />
                <rect x="20" y="85" width="6" height="35" fill="currentColor" />
                <rect x="34" y="85" width="6" height="35" fill="currentColor" />
              </svg>
              <p className="text-xs text-muted-foreground">Female example</p>
            </div>
            <div className="text-center">
              <svg width="60" height="120" viewBox="0 0 60 120" className="mx-auto mb-2 opacity-50">
                <circle cx="30" cy="15" r="8" fill="currentColor" />
                <rect x="22" y="25" width="16" height="30" fill="currentColor" />
                <rect x="16" y="55" width="10" height="35" fill="currentColor" />
                <rect x="34" y="55" width="10" height="35" fill="currentColor" />
                <rect x="18" y="90" width="7" height="30" fill="currentColor" />
                <rect x="35" y="90" width="7" height="30" fill="currentColor" />
              </svg>
              <p className="text-xs text-muted-foreground">Male example</p>
            </div>
          </div>
          <input id="file-upload" type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
          <label htmlFor="file-upload" className="cursor-pointer space-y-2">
            <div className="text-5xl">📷</div>
            <p className="font-semibold text-foreground text-lg">Upload your photo</p>
            <p className="text-sm text-muted-foreground">Drag and drop or click to select</p>
          </label>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <Link href="/onboarding/body-conditions" className="flex-1">
          <Button variant="outline" size="lg" className="w-full bg-transparent">
            Back
          </Button>
        </Link>
        <button onClick={handleNext} className="flex-1" disabled={isUploading}>
          <Button size="lg" className="w-full" disabled={!image || isUploading}>
            {isUploading ? "Uploading..." : "Next"}
          </Button>
        </button>
      </div>
    </div>
  )
}
