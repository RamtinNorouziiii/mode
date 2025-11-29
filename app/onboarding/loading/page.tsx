'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoadingPage() {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/onboarding/results')
    }, 3000)

    return () => clearTimeout(timer)
  }, [router])

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground text-balance">
          Great! You're almost done
        </h2>
        <p className="text-base md:text-lg text-muted-foreground text-balance">
          Let's find the styles that fit you inside and out.
        </p>
      </div>

      <div className="space-y-4 w-full">
        <p className="text-sm font-medium text-muted-foreground animate-pulse">
          customizing data...
        </p>
        <div className="flex gap-2 justify-center">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
