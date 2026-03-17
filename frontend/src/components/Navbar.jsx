import { Menu, Search, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Navbar({ onMenuClick, title }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  
  return (
    <header className="glass sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/5">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/[0.06] active:scale-95 transition-all"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          {title}
        </h2>
      </div>
      
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-dark-800/80 border border-white/5 rounded-full px-4 py-2 hover:border-white/10 transition-colors">
          <Search size={16} className="text-gray-500" />
          <input 
            type="text" 
            placeholder="Quick search..." 
            className="bg-transparent border-none text-sm text-white placeholder-gray-500 focus:outline-none w-48"
          />
        </div>
        
        <button className="sm:hidden p-2 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors">
          <Search size={18} />
        </button>

        <button 
          onClick={() => navigate('/profile')}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-primary-600 p-0.5 shadow-lg shadow-primary-500/20 active:scale-95 transition-transform"
        >
          <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary-500/20 group-hover:bg-primary-500/40 transition-colors"></div>
            <User size={18} className="text-primary-300 z-10" />
          </div>
        </button>
      </div>
    </header>
  )
}
