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

export function CustomerStatus() {
  const { userId } = useAuth()
  const myRequests = MOCK_REQUESTS.filter((r) => r.customerId === userId)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">وضعیت درخواست‌ها</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        {(['pending', 'in_progress', 'completed'] as const).map((status) => {
          const count =
            status === 'in_progress'
              ? myRequests.filter((r) => r.status === 'in_progress' || r.status === 'assigned').length
              : myRequests.filter((r) => r.status === status).length
          const label = status === 'pending' ? 'در انتظار' : status === 'in_progress' ? 'در حال انجام' : 'انجام‌شده'
          const variant = status === 'pending' ? 'pending' : status === 'in_progress' ? 'in_progress' : 'completed'

          return (
            <Card key={status}>
              <CardContent className="pt-5">
                <p className="text-sm text-foreground-muted">{label}</p>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                  <Badge variant={variant}>{label}</Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>آخرین وضعیت هر درخواست</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {myRequests.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-lg border border-theme-border bg-background-card p-3">
                <div>
                  <p className="font-medium text-foreground">{r.categoryLabel}</p>
                  <p className="text-xs text-foreground-muted">{r.id} — {r.preferredDate}</p>
                </div>
                <Badge variant={statusVariant[r.status]}>{r.statusLabel}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

