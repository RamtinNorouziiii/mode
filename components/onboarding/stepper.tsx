'use client'

import { usePathname } from 'next/navigation'

const steps = [
  { path: '/onboarding/start', label: 'Welcome', number: 1 },
  { path: '/onboarding/intro', label: 'Intro', number: 2 },
  { path: '/onboarding/body-info', label: 'Body Info', number: 3 },
  { path: '/onboarding/body-conditions', label: 'Conditions', number: 4 },
  { path: '/onboarding/upload-photo', label: 'Photo', number: 5 },
  { path: '/onboarding/adjust-outline', label: 'Outline', number: 6 },
  { path: '/onboarding/style-selection', label: 'Styles', number: 7 },
  { path: '/onboarding/preferences', label: 'Preferences', number: 8 },
  { path: '/onboarding/loading', label: 'Loading', number: 9 },
  { path: '/onboarding/result', label: 'Result', number: 10 },
]

export function OnboardingStepper() {
  const pathname = usePathname()
  const currentStepIndex = steps.findIndex(step => step.path === pathname)
  const currentStep = currentStepIndex >= 0 ? currentStepIndex + 1 : 0

  if (currentStep === 0 || currentStep === 1) return null

  return (
    <div className="px-4 pt-8 pb-4">
      <div className="flex items-center justify-between gap-1 md:gap-2">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex
          const isActive = index === currentStepIndex
          const showLabel = index >= currentStepIndex - 1 && index <= currentStepIndex + 1

          return (
            <div key={step.path} className="flex flex-col items-center gap-2 flex-1">
              <div className="flex items-center gap-1 md:gap-2 w-full">
                <div
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    isCompleted
                      ? 'bg-primary text-primary-foreground'
                      : isActive
                      ? 'bg-accent text-accent-foreground ring-2 ring-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? '✓' : step.number}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 transition-colors ${
                      isCompleted ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
              {showLabel && (
                <p className={`text-xs md:text-sm font-medium text-center ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {step.label}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
