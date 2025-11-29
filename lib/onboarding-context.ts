import { createContext } from 'react'

export interface OnboardingData {
  uploadedPhoto: string | null
  setUploadedPhoto: (photo: string | null) => void
}

export const OnboardingContext = createContext<OnboardingData>({
  uploadedPhoto: null,
  setUploadedPhoto: () => {},
})
