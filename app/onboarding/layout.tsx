"use client"

import { OnboardingStepper } from "@/components/onboarding/stepper"
import { ProtectedLayout } from "@/components/auth/protected-layout"
import type { ReactNode } from "react"

export default function OnboardingLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto">
          <OnboardingStepper />
          <main className="px-4 py-12 md:py-16">{children}</main>
        </div>
      </div>
    </ProtectedLayout>
  )
}
