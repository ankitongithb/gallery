import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import BottomNav from './BottomNav'
import { useFab } from '../context/FabContext'
import { Plus } from 'lucide-react'

const PAGE_TITLES = {
  '/dashboard':     'Dashboard',
  '/documents':     'Document Vault',
  '/clothing':      'Style & Sizes',
  '/notes':         'Secret Notes',
  '/personal-info': 'Personal Info',
  '/reminders':     'Reminders',
  '/profile':       'My Profile',
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { config } = useFab()

  const title = PAGE_TITLES[location.pathname] || 'SecureVault'
  const Icon = config.icon || Plus

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-dark-950 relative">
      {/* Decorative background glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-900/20 rounded-full blur-[120px] pointer-events-none" />

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative z-10">
        <Navbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto page-content page-enter">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
        
        {/* Floating Action Button - Positioned here to stay 'fixed' regardless of page transforms */}
        {config.show && (
          <button 
            onClick={config.onClick} 
            className={`fab ${config.className}`}
          >
            <Icon size={28} strokeWidth={2.5} />
          </button>
        )}

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  )
}
