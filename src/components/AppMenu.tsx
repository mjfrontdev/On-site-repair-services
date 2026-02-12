import { NavLink, useNavigate } from 'react-router-dom'
import {
  X,
  LayoutDashboard,
  PlusCircle,
  FileText,
  Activity,
  User,
  Settings,
  LogOut,
  Wrench,
  ListTodo,
  History,
  Users,
  Shield,
  Moon,
  Sun,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { Button } from './ui/Button'
import { cn } from '../lib/utils'
import type { UserRole } from '../types'

interface MenuItem {
  to: string
  label: string
  icon: typeof LayoutDashboard
}

const CUSTOMER_ITEMS: MenuItem[] = [
  { to: '/dashboard/customer', label: 'داشبورد', icon: LayoutDashboard },
  { to: '/request/new', label: 'ثبت درخواست تعمیر', icon: PlusCircle },
  { to: '/dashboard/customer/requests', label: 'درخواست‌های من', icon: FileText },
  { to: '/dashboard/customer/status', label: 'وضعیت درخواست‌ها', icon: Activity },
  { to: '/dashboard/customer/profile', label: 'پروفایل کاربری', icon: User },
  { to: '/dashboard/customer/settings', label: 'تنظیمات', icon: Settings },
]

const TECHNICIAN_ITEMS: MenuItem[] = [
  { to: '/dashboard/technician', label: 'داشبورد تعمیرکار', icon: LayoutDashboard },
  { to: '/dashboard/technician/new', label: 'درخواست‌های جدید', icon: ListTodo },
  { to: '/dashboard/technician/accepted', label: 'درخواست‌های پذیرفته‌شده', icon: Wrench },
  { to: '/dashboard/technician/history', label: 'تاریخچه پروژه‌ها', icon: History },
  { to: '/dashboard/technician/profile', label: 'پروفایل تعمیرکار', icon: User },
  { to: '/dashboard/technician/settings', label: 'تنظیمات', icon: Settings },
]

const ADMIN_ITEMS: MenuItem[] = [
  { to: '/dashboard/admin', label: 'داشبورد', icon: LayoutDashboard },
  { to: '/dashboard/admin/users', label: 'لیست کاربران', icon: Users },
  { to: '/dashboard/admin/technicians', label: 'لیست تعمیرکاران', icon: Wrench },
  { to: '/dashboard/admin/settings', label: 'تنظیمات کلی', icon: Shield },
]

function getMenuItems(role: UserRole | null): MenuItem[] {
  if (role === 'customer') return CUSTOMER_ITEMS
  if (role === 'technician') return TECHNICIAN_ITEMS
  if (role === 'admin') return ADMIN_ITEMS
  return CUSTOMER_ITEMS
}

interface AppMenuProps {
  open: boolean
  onClose: () => void
  isMobile: boolean
}

export function AppMenu({ open, onClose, isMobile }: AppMenuProps) {
  const navigate = useNavigate()
  const { role, userName, setRole } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const items = getMenuItems(role)

  function handleLogout() {
    setRole(null)
    onClose()
    navigate('/login')
  }

  const menuContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-theme-border p-4">
        <span className="font-semibold text-foreground">منو</span>
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-foreground-muted transition-colors hover:bg-foreground-muted/15 hover:text-foreground"
            aria-label="بستن منو"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {items.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={isMobile ? onClose : undefined}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground-muted hover:bg-foreground-muted/15 hover:text-foreground'
                  )
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-theme-border pt-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-muted transition-colors hover:bg-foreground-muted/15 hover:text-foreground"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            {theme === 'light' ? 'تم تاریک' : 'تم روشن'}
          </button>
        </div>
      </nav>
      <div className="border-t border-theme-border p-3">
        <p className="truncate px-3 py-1 text-xs text-foreground-muted">{userName}</p>
        <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          خروج
        </Button>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <>
        <div
          className={cn(
            'fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden',
            open ? 'opacity-100' : 'pointer-events-none opacity-0'
          )}
          onClick={onClose}
          aria-hidden
        />
        <aside
          className={cn(
            'fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw] border-l border-theme-border bg-background-card shadow-xl transition-transform duration-300 ease-out md:hidden',
            open ? 'translate-x-0' : 'translate-x-full'
          )}
          dir="rtl"
        >
          {menuContent}
        </aside>
      </>
    )
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 md:block md:bg-transparent"
          onClick={onClose}
          aria-hidden
        />
      )}
      <div
        className={cn(
          'absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-theme-border bg-background-card shadow-lg transition-all duration-200',
          open ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        dir="rtl"
      >
        {menuContent}
      </div>
    </>
  )
}
