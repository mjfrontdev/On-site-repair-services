import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowRight, Star, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { MOCK_REQUESTS } from '../../data/mock'
import { setRequestRating } from '../../data/mock'
import { toPersianNum } from '../../lib/utils'
import type { RequestStatus } from '../../types'
import { useAuth } from '../../context/AuthContext'

const statusVariant: Record<RequestStatus, 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'default'> = {
  pending: 'pending',
  assigned: 'in_progress',
  in_progress: 'in_progress',
  completed: 'completed',
  cancelled: 'cancelled',
}

export function RequestDetail() {
  const { id } = useParams<{ id: string }>()
  const { role } = useAuth()
  const dashboardPath = role ? `/dashboard/${role}` : '/login'
  const [rating, setRating] = useState<number | null>(null)
  const [ratingSubmitted, setRatingSubmitted] = useState(false)

  const request = MOCK_REQUESTS.find((r) => r.id === id)
  if (!request) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-600">درخواست یافت نشد.</p>
        <Link to={dashboardPath}>
          <Button className="mt-4">بازگشت به داشبورد</Button>
        </Link>
      </div>
    )
  }

  function handleSubmitRating() {
    if (rating !== null && request) {
      setRequestRating(request.id, rating)
      setRatingSubmitted(true)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Link to={dashboardPath} className="hover:text-primary">داشبورد</Link>
        <ArrowRight className="h-4 w-4 rotate-180" />
        <span>درخواست {request.id}</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">{request.categoryLabel}</h1>
        <Badge variant={statusVariant[request.status]}>{request.statusLabel}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>جزئیات درخواست</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p><span className="text-gray-600">توضیح:</span> {request.description}</p>
          <p><span className="text-gray-600">آدرس:</span> {request.address}</p>
          <p><span className="text-gray-600">تاریخ و زمان:</span> {request.preferredDate} — {request.preferredTime}</p>
          {request.price && (
            <p><span className="text-gray-600">مبلغ (نمایشی):</span> {toPersianNum(request.price)} تومان</p>
          )}
        </CardContent>
      </Card>

      {request.technicianName && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              تعمیرکار تخصیص‌یافته
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{request.technicianName}</p>
            <p className="text-sm text-gray-600">تماس از طریق پنل (دمو)</p>
          </CardContent>
        </Card>
      )}

      {request.report && (
        <Card>
          <CardHeader>
            <CardTitle>گزارش تعمیرکار</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">{request.report}</p>
          </CardContent>
        </Card>
      )}

      {request.status === 'completed' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500" />
              امتیازدهی (نمایشی)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {ratingSubmitted || request.rating ? (
              <p className="text-gray-600">
                امتیاز شما: {toPersianNum(request.rating ?? rating ?? 0)} از ۵
              </p>
            ) : (
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className={`rounded-full p-2 transition-colors ${
                      rating === s ? 'bg-amber-100 text-amber-600' : 'hover:bg-gray-100'
                    }`}
                  >
                    <Star className="h-6 w-6" />
                  </button>
                ))}
                <Button size="sm" className="mr-2" onClick={handleSubmitRating} disabled={rating === null}>
                  ثبت امتیاز
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Link to={dashboardPath}>
        <Button variant="outline">بازگشت به داشبورد</Button>
      </Link>
    </div>
  )
}
