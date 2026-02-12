import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { useAuth } from '../../context/AuthContext'
import { MOCK_REQUESTS } from '../../data/mock'
import type { RequestStatus } from '../../types'

const statusVariant: Record<RequestStatus, 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'default'> = {
  pending: 'pending',
  assigned: 'in_progress',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function CustomerRequests() {
  const { userId } = useAuth()
  const myRequests = MOCK_REQUESTS.filter((r) => r.customerId === userId)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">درخواست‌های من</h1>

      <Card>
        <CardHeader>
          <CardTitle>لیست درخواست‌ها (دمو)</CardTitle>
        </CardHeader>
        <CardContent>
          {myRequests.length === 0 ? (
            <p className="py-8 text-center text-foreground-muted">هنوز درخواستی ثبت نکرده‌اید.</p>
          ) : (
            <ul className="space-y-3">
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

