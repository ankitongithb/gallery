import { X } from 'lucide-react'
import { useEffect } from 'react'

export default function Modal({ title, children, onClose, maxWidth = 'max-w-md' }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal-content ${maxWidth} w-full`}>
        {/* Glow behind modal header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-primary-500/20 blur-xl pointer-events-none rounded-t-3xl" />
        
        <div className="flex items-center justify-between mb-8 relative z-10">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-200">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white bg-white/5 rounded-xl hover:bg-white/10 transition-all active:scale-90"
          >
            <X size={20} />
          </button>
        </div>
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  )
}
