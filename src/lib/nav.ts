import type { UserRole } from '../types'
import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  Activity,
  User,
  Settings,
  Wrench,
  Inbox,
  CheckCheck,
  History,
  Users,
  HardHat,
} from 'lucide-react'

export type NavItem = {
  key: string
  label: string
  to: string
  icon: LucideIcon
}

export const ROLE_LABELS: Record<UserRole, string> = {
  customer: 'پنل کارفرما',
  technician: 'پنل تعمیرکار',
  admin: 'پنل ادمین',
}

export function getNavItems(role: UserRole): NavItem[] {
  if (role === 'customer') {
    return [
      { key: 'dashboard', label: 'داشبورد', to: '/dashboard/customer', icon: LayoutDashboard },
      { key: 'new', label: 'ثبت درخواست تعمیر', to: '/dashboard/customer/request/new', icon: PlusCircle },
      { key: 'my', label: 'درخواست‌های من', to: '/dashboard/customer/requests', icon: ClipboardList },
      { key: 'status', label: 'وضعیت درخواست‌ها', to: '/dashboard/customer/status', icon: Activity },
      { key: 'profile', label: 'پروفایل کاربری', to: '/dashboard/customer/profile', icon: User },
      { key: 'settings', label: 'تنظیمات', to: '/dashboard/customer/settings', icon: Settings },
    ]
  }

  if (role === 'technician') {
    return [
      { key: 'dashboard', label: 'داشبورد تعمیرکار', to: '/dashboard/technician', icon: Wrench },
      { key: 'new', label: 'درخواست‌های جدید', to: '/dashboard/technician/new', icon: Inbox },
      { key: 'accepted', label: 'درخواست‌های پذیرفته‌شده', to: '/dashboard/technician/accepted', icon: CheckCheck },
      { key: 'history', label: 'تاریخچه پروژه‌ها', to: '/dashboard/technician/history', icon: History },
      { key: 'profile', label: 'پروفایل تخصصی', to: '/dashboard/technician/profile', icon: User },
      { key: 'settings', label: 'تنظیمات', to: '/dashboard/technician/settings', icon: Settings },
    ]
  }

  return [
    { key: 'dashboard', label: 'داشبورد', to: '/dashboard/admin', icon: LayoutDashboard },
    { key: 'users', label: 'لیست کاربران', to: '/dashboard/admin/users', icon: Users },
    { key: 'techs', label: 'لیست تعمیرکاران', to: '/dashboard/admin/technicians', icon: HardHat },
    { key: 'settings', label: 'تنظیمات کلی', to: '/dashboard/admin/settings', icon: Settings },
  ]
}

