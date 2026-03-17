import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import DocumentVaultPage from './pages/DocumentVaultPage'
import ClothingSizePage from './pages/ClothingSizePage'
import NotesVaultPage from './pages/NotesVaultPage'
import PersonalInfoPage from './pages/PersonalInfoPage'
import ReminderPage from './pages/ReminderPage'
import ProfilePage from './pages/ProfilePage'

import { FabProvider } from './context/FabContext'

export default function App() {
  return (
    <AuthProvider>
      <FabProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1c1c3a',
                color: '#fff',
                border: '1px solid rgba(99,102,241,0.3)',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
              error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />

          <Routes>
            {/* Public */}
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected */}
            <Route element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route path="/dashboard"     element={<DashboardPage />} />
              <Route path="/documents"     element={<DocumentVaultPage />} />
              <Route path="/clothing"      element={<ClothingSizePage />} />
              <Route path="/notes"         element={<NotesVaultPage />} />
              <Route path="/personal-info" element={<PersonalInfoPage />} />
              <Route path="/reminders"     element={<ReminderPage />} />
              <Route path="/profile"       element={<ProfilePage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </FabProvider>
    </AuthProvider>
  )
}
