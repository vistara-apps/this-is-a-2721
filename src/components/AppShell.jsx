import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Lightbulb, PenTool, Calendar, Settings, LogOut, Zap } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Button from './ui/Button'

const navigation = [
  { name: 'Dashboard', href: '/app', icon: Zap, exact: true },
  { name: 'Ideation', href: '/app/ideation', icon: Lightbulb },
  { name: 'Drafting', href: '/app/drafting', icon: PenTool },
  { name: 'Scheduler', href: '/app/scheduler', icon: Calendar },
  { name: 'Settings', href: '/app/settings', icon: Settings },
]

export default function AppShell() {
  const location = useLocation()
  const { user, logout, subscriptionTier } = useAuthStore()

  const isActiveRoute = (href, exact = false) => {
    if (exact) {
      return location.pathname === href
    }
    return location.pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-gray-200 shadow-card">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-200">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-text-primary">ContentSpark</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActiveRoute(item.href, item.exact)
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${active 
                      ? 'bg-primary text-white' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </NavLink>
              )
            })}
          </nav>

          {/* User section */}
          <div className="px-4 py-6 border-t border-gray-200">
            <div className="mb-4">
              <div className="text-sm font-medium text-text-primary">{user?.email}</div>
              <div className="text-xs text-text-secondary capitalize">
                {subscriptionTier} Plan
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="w-full justify-start gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main className="min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}