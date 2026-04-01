import { useEffect, useState } from 'react'
import { useAuthStore } from './store/authStore'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'

function App() {
  const { user, loading, checkAuth } = useAuthStore()
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    checkAuth().then(() => setInitialized(true))
  }, [checkAuth])

  if (loading || !initialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Nexus ERP</h1>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  return user ? <Dashboard /> : <LoginPage />
}

export default App
