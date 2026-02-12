import { useState, useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Moon, Sun } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { Button } from './ui/Button'
import { AppMenu } from './AppMenu'

const ROLE_LABELS = {
  customer: 'پنل مشتری',
  technician: 'پنل تعمیرکار',
  admin: 'پنل ادمین',
} as const

export function DashboardLayout() {
  const navigate = useNavigate()
  const { role, userName, setRole } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  function handleLogout() {
    setRole(null)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-background-muted transition-colors duration-theme">
      <header className="sticky top-0 z-10 border-b border-theme-border bg-background-card shadow-sm transition-colors duration-theme">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground-muted transition-colors hover:bg-foreground-muted/15 hover:text-foreground"
                aria-label="باز کردن منو"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link
                to={role ? `/dashboard/${role}` : '/login'}
                className="font-semibold text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {role ? ROLE_LABELS[role] : 'دمو'}
              </Link>
              <AppMenu
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                isMobile={isMobile}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-sm text-foreground-muted sm:inline">{userName}</span>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground-muted transition-colors hover:bg-foreground-muted/15 hover:text-foreground"
              aria-label={theme === 'light' ? 'تم تاریک' : 'تم روشن'}
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="ml-1 h-4 w-4" />
              خروج
            </Button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </div>
    </div>
  )
}
