import { Users, FileText, Activity, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { MOCK_USERS, MOCK_REQUESTS, MOCK_TECHNICIANS } from '../../data/mock'
import { toPersianNum } from '../../lib/utils'
import type { RequestStatus } from '../../types'

const statusVariant: Record<RequestStatus, 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'default'> = {
  pending: 'pending',
  assigned: 'in_progress',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function AdminDashboard() {
  const pendingCount = MOCK_REQUESTS.filter((r) => r.status === 'pending').length
  const inProgressCount = MOCK_REQUESTS.filter((r) => r.status === 'in_progress' || r.status === 'assigned').length
  const completedCount = MOCK_REQUESTS.filter((r) => r.status === 'completed').length

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">پنل ادمین (نمایشی)</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">کاربران</p>
                <p className="text-xl font-bold">{toPersianNum(MOCK_USERS.length + MOCK_TECHNICIANS.length)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">در انتظار</p>
                <p className="text-xl font-bold">{toPersianNum(pendingCount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">در حال انجام</p>
                <p className="text-xl font-bold">{toPersianNum(inProgressCount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">انجام‌شده</p>
                <p className="text-xl font-bold">{toPersianNum(completedCount)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>لیست کاربران (نمایشی)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-600">
                    <th className="pb-2 font-medium">نام</th>
                    <th className="pb-2 font-medium">تلفن</th>
                    <th className="pb-2 font-medium">نقش</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map((u) => (
                    <tr key={u.id} className="border-b border-gray-100">
                      <td className="py-2">{u.name}</td>
                      <td className="py-2">{u.phone}</td>
                      <td className="py-2">مشتری</td>
                    </tr>
                  ))}
                  {MOCK_TECHNICIANS.map((t) => (
                    <tr key={t.id} className="border-b border-gray-100">
                      <td className="py-2">{t.name}</td>
                      <td className="py-2">{t.phone}</td>
                      <td className="py-2">تعمیرکار</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>لیست سفارش‌ها (نمایشی)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto">
              <ul className="space-y-3">
                {MOCK_REQUESTS.map((r) => (
                  <li key={r.id} className="flex items-center justify-between rounded border border-gray-100 bg-gray-50/50 p-3">
                    <div>
                      <p className="font-medium text-gray-900">{r.categoryLabel}</p>
                      <p className="text-xs text-gray-500">{r.id} — {r.customerName}</p>
                    </div>
                    <Badge variant={statusVariant[r.status]}>{r.statusLabel}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>وضعیت کلی سیستم</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            این پنل صرفاً نمایشی است. آمار و داده‌ها Mock هستند و برای ارائه به کارفرما طراحی شده‌اند.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
