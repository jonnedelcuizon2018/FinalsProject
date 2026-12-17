import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import { GuestOnlyRoute, ProtectedRoute } from './components/RouteGuards'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SecurityPage from './pages/SecurityPage'

const titles = {
  '/login': 'Sign in',
  '/register': 'Create account',
  '/dashboard': 'Account overview',
  '/security': 'Security',
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    document.title = `${titles[location.pathname] ?? 'Account'} · Northgate`
  }, [location.pathname])

  return (
    <Routes>
      <Route element={<GuestOnlyRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/security" element={<SecurityPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
