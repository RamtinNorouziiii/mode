"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function IntroPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-300px)] text-center space-y-8">
      <div className="space-y-8 max-w-2xl">
        <div className="w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/onboarding-assets/intro-collage.png"
            alt="Fashion style collage showing diverse fashion portraits"
            width={600}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Find the style that reflects you
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Answer a few questions about yourself and let us discover your perfect personal style.
          </p>
        </div>
        <Link href="/onboarding/body-info" className="w-full">
          <Button size="lg" className="w-full">
            Next
          </Button>
        </Link>
      </div>
    </div>
  )
}
