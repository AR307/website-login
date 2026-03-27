import { CheckCircle2, Sparkles } from 'lucide-react'
import type { FormBanner } from '../../types/auth'

interface StatusBannerProps {
  banner: FormBanner
}

export function StatusBanner({ banner }: StatusBannerProps) {
  const Icon = banner.tone === 'success' ? CheckCircle2 : Sparkles

  return (
    <div className={`status-banner status-banner--${banner.tone}`} role="status">
      <Icon size={18} aria-hidden="true" />
      <span>{banner.message}</span>
    </div>
  )
}
