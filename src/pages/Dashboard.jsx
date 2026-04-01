import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabase'
import {
  BarChart3,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  ShoppingCart,
  Warehouse,
  FileText,
  LogOut,
} from 'lucide-react'

const modules = [
  {
    title: 'Inventory',
    description: 'Manage products and warehouse locations',
    icon: Package,
    color: 'bg-blue-500',
  },
  {
    title: 'POS System',
    description: 'Process sales and invoices',
    icon: ShoppingCart,
    color: 'bg-green-500',
  },
  {
    title: 'Warehouse',
    description: 'WMS and picking operations',
    icon: Warehouse,
    color: 'bg-purple-500',
  },
  {
    title: 'HR & Payroll',
    description: 'Employee management and payroll',
    icon: Users,
    color: 'bg-orange-500',
  },
  {
    title: 'Accounting',
    description: 'Journal entries and reports',
    icon: FileText,
    color: 'bg-red-500',
  },
  {
    title: 'Damage Tracking',
    description: 'Track and approve damage reports',
    icon: TrendingUp,
    color: 'bg-yellow-500',
  },
]

export default function Dashboard() {
  const { user, signOut } = useAuthStore()
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalInventory: 0,
    activeEmployees: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch products count
        const { count: productsCount } = await supabase
          .from('products')
          .select('*', { count: 'exact', head: true })

        // Fetch inventory total
        const { data: inventoryData } = await supabase
          .from('inventory')
          .select('quantity')

        const totalInventory = inventoryData?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0

        // Fetch employees count
        const { count: employeesCount } = await supabase
          .from('employees')
          .select('*', { count: 'exact', head: true })
          .eq('is_active', true)

        setStats({
          totalProducts: productsCount || 0,
          totalInventory,
          activeEmployees: employeesCount || 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const handleLogout = async () => {
    await signOut()
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Nexus ERP</h1>
            <p className="text-slate-600">Welcome, {user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Products</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  {loading ? '...' : stats.totalProducts}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Total Inventory</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  {loading ? '...' : stats.totalInventory}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <BarChart3 className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm font-medium">Active Employees</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  {loading ? '...' : stats.activeEmployees}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <div
                  key={module.title}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 cursor-pointer"
                >
                  <div className={`${module.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {module.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {module.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
