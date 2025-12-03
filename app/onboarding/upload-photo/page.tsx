"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { uploadPhotoToStrapi, getPhotoUploadData } from "@/lib/strapi-client"
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL

export default function UploadPhotoPage() {
  const [isDragging, setIsDragging] = useState(false)
  const [image, setImage] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasSavedPhoto, setHasSavedPhoto] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const loadExistingPhoto = async () => {
      try {
        const existingPhoto = await getPhotoUploadData()
        if (existingPhoto?.photo?.url) {
          setImage(STRAPI_URL+existingPhoto.photo.url)
          setHasSavedPhoto(true)
          sessionStorage.setItem("uploadedPhoto", STRAPI_URL+existingPhoto.photo.url)
          sessionStorage.setItem("uploadedPhotoFileId", existingPhoto.photo.id)
        }
      } catch (error) {
        console.error("Error loading existing photo:", error)
      } finally {
        setIsLoadingData(false)
      }
    }

    loadExistingPhoto()
  }, [])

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
    if (!image || (!file && !hasSavedPhoto)) return

    setIsUploading(true)
    setError(null)

    try {
      if (file) {
        const fileId = await uploadPhotoToStrapi(file)
        console.log("[v0] File uploaded with ID:", fileId)
        sessionStorage.setItem("uploadedPhotoFileId", String(fileId))
        sessionStorage.setItem("uploadedPhoto", image)
      }

      router.push("/onboarding/adjust-outline")
    } catch (err: any) {
      console.error("[v0] Photo upload error:", err)
      setError(err.message || "Failed to upload photo. Please try again.")
      setIsUploading(false)
    }
  }

  if (isLoadingData) {
    return (
      <div className="space-y-8 flex items-center justify-center min-h-96">
        <p className="text-muted-foreground">Loading your photo...</p>
      </div>
    )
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
              setHasSavedPhoto(false)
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
