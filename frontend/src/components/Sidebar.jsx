import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard,
  FolderLock,
  Scissors,
  StickyNote,
  UserCircle,
  BellRing,
  LogOut,
  ShieldCheck,
  X
} from 'lucide-react'

export const navItems = [
  { to: '/dashboard',     icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/documents',     icon: FolderLock,      label: 'Document Vault' },
  { to: '/clothing',      icon: Scissors,        label: 'Clothing Sizes' },
  { to: '/notes',         icon: StickyNote,      label: 'Notes Vault' },
  { to: '/personal-info', icon: UserCircle,      label: 'Personal Info' },
  { to: '/reminders',     icon: BellRing,        label: 'Reminders' },
]

export default function Sidebar({ open, onClose }) {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-[280px] z-50 flex flex-col
        bg-surface-light border-r border-white/5 backdrop-blur-3xl
        transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1)
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-primary-500 blur-lg opacity-40"></div>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center relative shadow-lg shadow-primary-500/30">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
            </div>
            <div>
              <h1 className="font-bold text-white text-xl tracking-wide">SecureVault</h1>
              <p className="text-xs text-primary-300 font-medium tracking-wider uppercase mt-0.5">Personal Locker</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-gray-400 hover:text-white bg-white/5 rounded-xl transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* User badge */}
        <div className="px-6 py-6 border-b border-white/5">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-colors cursor-pointer" onClick={() => { navigate('/profile'); onClose(); }}>
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-500 to-primary-600 flex items-center justify-center text-lg font-bold text-white shadow-inner">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Menu</p>
          {navItems.map(({ to, icon: Icon, label }) => {
            const isActive = location.pathname === to
            return (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={`sidebar-item group ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} className={`flex-shrink-0 transition-colors ${isActive ? 'text-primary-400' : 'text-gray-400 group-hover:text-primary-300'}`} />
                <span className={`text-sm transition-colors ${isActive ? 'font-semibold text-white' : 'font-medium group-hover:text-white'}`}>{label}</span>
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="px-4 py-6 border-t border-white/5 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 font-medium transition-colors group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Log out securely</span>
          </button>
        </div>
      </aside>
    </>
  )
}
