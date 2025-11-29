'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function StartPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center">
      <div className="space-y-6 max-w-lg">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
            À la mode
          </h1>
          <p className="text-lg text-muted-foreground text-balance">
            Discover the style that truly fits you.
          </p>
        </div>
        <Link href="/onboarding/intro">
          <Button size="lg" className="w-full">
            Get Started
          </Button>
        </Link>
      </div>
    </div>
  )
}
