import { useState, useMemo } from 'react'
import { Wrench, DollarSign, FileText, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { MOCK_REQUESTS } from '../../data/mock'
import { updateRequestStatus, setRequestReport } from '../../data/mock'
import { toPersianNum } from '../../lib/utils'
import type { RequestStatus } from '../../types'

const statusVariant: Record<RequestStatus, 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'default'> = {
  pending: 'pending',
  assigned: 'in_progress',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
}

// Fake: تعمیرکار دمو "حسین برقی" - سفارش‌های برق و تخصیص‌شده به او
const MY_ID = 't1'

export function TechnicianDashboard() {
  const [refresh, setRefresh] = useState(0)
  const [reportText, setReportText] = useState<Record<string, string>>({})

  const myRequests = useMemo(
    () =>
      MOCK_REQUESTS.filter(
        (r) => r.technicianId === MY_ID || (r.status === 'pending' && r.category === 'electrician')
      ),
    [refresh]
  )
  const completedThisMonth = myRequests.filter((r) => r.status === 'completed').length
  const fakeIncome = 2500000 // نمایشی

  function triggerRefresh() {
    setRefresh((s) => s + 1)
  }

  function handleAccept(requestId: string) {
    updateRequestStatus(requestId, 'assigned')
    const r = MOCK_REQUESTS.find((x) => x.id === requestId)
    if (r) {
      r.technicianId = MY_ID
      r.technicianName = 'حسین برقی'
    }
    triggerRefresh()
  }

  function handleReject(requestId: string) {
    updateRequestStatus(requestId, 'cancelled')
    triggerRefresh()
  }

  function handleStart(requestId: string) {
    updateRequestStatus(requestId, 'in_progress')
    triggerRefresh()
  }

  function handleComplete(requestId: string) {
    updateRequestStatus(requestId, 'completed')
    triggerRefresh()
  }

  function handleSaveReport(requestId: string) {
    const text = reportText[requestId]
    if (text) {
      setRequestReport(requestId, text)
      triggerRefresh()
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">داشبورد تعمیرکار</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">سفارش‌های فعال</p>
                <p className="text-xl font-bold">{toPersianNum(myRequests.filter((r) => r.status !== 'completed' && r.status !== 'cancelled').length)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">انجام‌شده این ماه</p>
                <p className="text-xl font-bold">{toPersianNum(completedThisMonth)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-muted text-accent">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-gray-600">درآمد (نمایشی)</p>
                <p className="text-xl font-bold">{toPersianNum(fakeIncome)} تومان</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            لیست سفارش‌ها
          </CardTitle>
        </CardHeader>
        <CardContent>
          {myRequests.length === 0 ? (
            <p className="py-8 text-center text-gray-500">سفارشی یافت نشد.</p>
          ) : (
            <ul className="space-y-4">
              {myRequests.map((req) => (
                <li
                  key={req.id}
                  className="rounded-lg border border-gray-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{req.categoryLabel}</p>
                      <p className="text-sm text-gray-600">{req.description}</p>
                      <p className="mt-1 text-xs text-gray-500">{req.address}</p>
                      <p className="text-xs text-gray-500">{req.preferredDate} — {req.preferredTime}</p>
                    </div>
                    <Badge variant={statusVariant[req.status]}>{req.statusLabel}</Badge>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {req.status === 'pending' && req.technicianId !== MY_ID && (
                      <>
                        <Button size="sm" onClick={() => handleAccept(req.id)}>قبول</Button>
                        <Button size="sm" variant="danger" onClick={() => handleReject(req.id)}>رد</Button>
                      </>
                    )}
                    {req.status === 'assigned' && (
                      <Button size="sm" onClick={() => handleStart(req.id)}>شروع کار</Button>
                    )}
                    {req.status === 'in_progress' && (
                      <>
                        <Button size="sm" onClick={() => handleComplete(req.id)}>اتمام کار</Button>
                        <div className="flex flex-1 flex-wrap items-end gap-2">
                          <input
                            type="text"
                            placeholder="گزارش کوتاه..."
                            value={reportText[req.id] ?? ''}
                            onChange={(e) => setReportText((s) => ({ ...s, [req.id]: e.target.value }))}
                            className="flex-1 min-w-[120px] rounded border border-gray-300 px-3 py-2 text-sm"
                          />
                          <Button size="sm" variant="secondary" onClick={() => handleSaveReport(req.id)}>ثبت گزارش</Button>
                        </div>
                      </>
                    )}
                  </div>

                  {req.report && (
                    <p className="mt-2 text-sm text-gray-600">گزارش: {req.report}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
