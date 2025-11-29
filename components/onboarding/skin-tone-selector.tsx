'use client'

import { Card } from '@/components/ui/card'

interface SkinToneSelectorProps {
  value: string
  onChange: (value: string) => void
}

const skinTones = [
  { id: 'fair', label: 'Fair', color: '#F5DEB3' },
  { id: 'medium', label: 'Medium', color: '#D4A574' },
  { id: 'olive', label: 'Olive', color: '#9B8B6F' },
  { id: 'brown', label: 'Brown', color: '#8B6F47' },
  { id: 'dark', label: 'Dark', color: '#5C4033' },
]

export function SkinToneSelector({ value, onChange }: SkinToneSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-foreground">
        Skin Tone
      </label>
      <div className="grid grid-cols-5 gap-3">
        {skinTones.map(tone => (
          <button
            key={tone.id}
            onClick={() => onChange(tone.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
              value === tone.id
                ? 'ring-2 ring-primary ring-offset-2'
                : 'hover:ring-1 hover:ring-muted-foreground'
            }`}
          >
            <div
              className="w-12 h-12 rounded-full shadow-sm border-2"
              style={{
                backgroundColor: tone.color,
                borderColor: value === tone.id ? 'var(--color-primary)' : 'var(--color-border)',
              }}
            />
            <span className="text-xs font-medium text-foreground text-center">
              {tone.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
