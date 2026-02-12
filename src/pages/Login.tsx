import { useNavigate } from 'react-router-dom'
import { User, Wrench, Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import type { UserRole } from '../types'

const roles: { role: UserRole; label: string; desc: string; icon: typeof User; path: string }[] = [
  { role: 'customer', label: 'ورود به‌عنوان مشتری', desc: 'ثبت درخواست تعمیر و پیگیری سفارش', icon: User, path: '/dashboard/customer' },
  { role: 'technician', label: 'ورود به‌عنوان تعمیرکار', desc: 'مشاهده و مدیریت سفارش‌های تعمیر', icon: Wrench, path: '/dashboard/technician' },
  { role: 'admin', label: 'ورود به‌عنوان ادمین', desc: 'مدیریت کاربران و سفارش‌ها', icon: Shield, path: '/dashboard/admin' },
]

const DEMO_USERS: Record<UserRole, { userId: string | null; userName: string }> = {
  customer: { userId: 'u1', userName: 'علی محمدی' },
  technician: { userId: 't1', userName: 'حسین برقی' },
  admin: { userId: null, userName: 'ادمین' },
}

export function Login() {
  const navigate = useNavigate()
  const { setRole, setUserId, setUserName } = useAuth()

  function handleSelect(role: UserRole, path: string) {
    const { userId, userName } = DEMO_USERS[role]
    setRole(role)
    setUserId(userId)
    setUserName(userName)
    navigate(path)
  }

  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center bg-background-muted px-4 py-12">
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-900">سامانه خدمات تعمیرات در محل</h1>
        <p className="mt-2 text-gray-600">برای ادامه، نقش خود را انتخاب کنید (دمو)</p>

        <div className="mt-8 space-y-4">
          {roles.map(({ role, label, desc, icon: Icon, path }) => (
            <Card
              key={role}
              className="cursor-pointer transition-shadow hover:shadow-md"
              onClick={() => handleSelect(role, path)}
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1 text-right">
                  <CardTitle className="text-base">{label}</CardTitle>
                  <p className="mt-1 text-sm text-gray-600">{desc}</p>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-500">
          این صفحه صرفاً نمایشی است. هیچ احراز هویت واقعی انجام نمی‌شود.
        </p>
      </div>
    </div>
  )
}
