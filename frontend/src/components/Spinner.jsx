import { Loader2 } from 'lucide-react'

export default function Spinner({ size = 'md', overlay = false, label = 'Loading securely...' }) {
  const sizeMap = { 
    sm: 16, 
    md: 28, 
    lg: 48,
    xl: 64 
  }
  const pixelSize = sizeMap[size]

  const spinner = (
    <Loader2 
      size={pixelSize} 
      className="text-primary-500 animate-spin" 
    />
  )

  if (overlay) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-950/80 backdrop-blur-md animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-primary-500 blur-2xl opacity-20 animate-pulse-slow"></div>
          <div className="glass-card rounded-3xl p-10 flex flex-col items-center gap-5 relative z-10 border border-primary-500/20">
            <Loader2 size={48} className="text-primary-400 animate-spin" />
            <p className="text-sm font-medium text-primary-200 tracking-wide">{label}</p>
          </div>
        </div>
      </div>
    )
  }

  return spinner
}
