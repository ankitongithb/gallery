import { NavLink, useLocation } from 'react-router-dom'
import { navItems } from './Sidebar'

export default function BottomNav() {
  const location = useLocation()
  
  // Only show first 5 items on bottom nav to prevent crowding
  const mobileNavItems = navItems.slice(0, 5)

  return (
    <nav className="bottom-nav lg:hidden pb-safe">
      {mobileNavItems.map(({ to, icon: Icon, label }) => {
        const isActive = location.pathname === to
        return (
          <NavLink
            key={to}
            to={to}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={22} className={isActive ? 'text-primary-400' : 'text-gray-500'} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[10px] sm:text-xs mt-1 font-medium ${isActive ? 'text-primary-400' : 'text-gray-500'}`}>
              {label.split(' ')[0]} {/* Shorter label for mobile */}
            </span>
            <div className="bottom-nav-dot mt-1" />
          </NavLink>
        )
      })}
    </nav>
  )
}
