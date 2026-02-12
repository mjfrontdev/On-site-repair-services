import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { PlusCircle, FileText, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { MOCK_REQUESTS } from '../../data/mock'
import { toPersianNum } from '../../lib/utils'
import type { RequestStatus } from '../../types'

const statusVariant: Record<RequestStatus, 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'default'> = {
  pending: 'pending',
  assigned: 'in_progress',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function CustomerDashboard() {
  const { userId } = useAuth()
  const myRequests = MOCK_REQUESTS.filter((r) => r.customerId === userId).slice(0, 5)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-foreground">داشبورد مشتری</h1>
        <Link to="/request/new">
          <Button>
            <PlusCircle className="ml-2 h-5 w-5" />
            ثبت درخواست تعمیر
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">کل درخواست‌ها</p>
                <p className="text-xl font-bold text-foreground">{toPersianNum(myRequests.length)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">در حال انجام</p>
                <p className="text-xl font-bold text-foreground">
                  {toPersianNum(myRequests.filter((r) => r.status === 'in_progress' || r.status === 'assigned').length)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">انجام‌شده</p>
                <p className="text-xl font-bold text-foreground">
                  {toPersianNum(myRequests.filter((r) => r.status === 'completed').length)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>سفارش‌های من</CardTitle>
        </CardHeader>
        <CardContent>
          {myRequests.length === 0 ? (
            <p className="py-8 text-center text-foreground-muted">هنوز درخواستی ثبت نکرده‌اید.</p>
          ) : (
            <ul className="space-y-4">
              {myRequests.map((req) => (
                <li key={req.id}>
                  <Link
                    to={`/request/${req.id}`}
                    className="block rounded-lg border border-theme-border bg-background-card p-4 transition-colors duration-theme hover:bg-foreground-muted/5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-foreground">{req.categoryLabel}</p>
                        <p className="text-sm text-foreground-muted">{req.description}</p>
                        {req.technicianName && (
                          <p className="mt-1 text-sm text-primary">تعمیرکار: {req.technicianName}</p>
                        )}
                      </div>
                      <Badge variant={statusVariant[req.status]}>{req.statusLabel}</Badge>
                    </div>
                    <p className="mt-2 text-xs text-foreground-muted">
                      {req.preferredDate} — {req.preferredTime}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
