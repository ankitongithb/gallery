import { createContext, useContext, useState, useCallback } from 'react'

const FabContext = createContext()

export function FabProvider({ children }) {
  const [config, setConfig] = useState({
    show: false,
    onClick: () => {},
    icon: null,
    className: ''
  })

  const setFab = useCallback((newConfig) => {
    setConfig(prev => ({ 
      ...prev, 
      ...newConfig, 
      show: newConfig.show ?? true 
    }))
  }, [])

  const hideFab = useCallback(() => {
    setConfig(prev => ({ ...prev, show: false }))
  }, [])

  return (
    <FabContext.Provider value={{ config, setFab, hideFab }}>
      {children}
    </FabContext.Provider>
  )
}

export const useFab = () => {
  const context = useContext(FabContext)
  if (!context) throw new Error('useFab must be used within a FabProvider')
  return context
}
