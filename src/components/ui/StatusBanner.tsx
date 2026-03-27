import { CheckCircle2, Sparkles } from 'lucide-react'
import type { FormBanner } from '../../types/auth'

interface StatusBannerProps {
  tone: FormBanner['tone']
  message: string
}

export function StatusBanner({ tone, message }: StatusBannerProps) {
  const Icon = tone === 'success' ? CheckCircle2 : Sparkles

  return (
    <div className={`status-banner status-banner--${tone}`} role="status">
      <Icon size={18} aria-hidden="true" />
      <span>{message}</span>
    </div>
  )
}
