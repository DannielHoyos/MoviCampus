import { useState } from 'react'
import AdminDashboard from './pages/AdminDashboard/AdminDashboard'
import Dashboard from './pages/Dashboard/Dashboard'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Schedules from './pages/Schedules/Schedules'

type Page =
  | 'login'
  | 'register'
  | 'dashboard'
  | 'schedules'
  | 'admin'

function App() {
  const [isAuthenticated, setIsAuthenticated] =
    useState(false)

  const [currentPage, setCurrentPage] =
    useState<Page>('login')

  if (!isAuthenticated) {
    if (currentPage === 'register') {
      return (
        <Register
          onBack={() => setCurrentPage('login')}
          onRegistered={() => setCurrentPage('login')}
        />
      )
    }

    return (
      <Login
        onLogin={() => {
          setIsAuthenticated(true)
          setCurrentPage('dashboard')
        }}
        onRegister={() => setCurrentPage('register')}
        onAdminLogin={() => {
          setIsAuthenticated(true)
          setCurrentPage('admin')
        }}
      />
    )
  }

  if (currentPage === 'admin') {
    return (
      <AdminDashboard
        onLogout={() => {
          setIsAuthenticated(false)
          setCurrentPage('login')
        }}
        onBack={() => setCurrentPage('dashboard')}
      />
    )
  }

  if (currentPage === 'schedules') {
    return (
      <Schedules
        onBack={() => setCurrentPage('dashboard')}
      />
    )
  }

  return (
    <Dashboard
      onViewSchedules={() =>
        setCurrentPage('schedules')
      }
    />
  )
}

export default App