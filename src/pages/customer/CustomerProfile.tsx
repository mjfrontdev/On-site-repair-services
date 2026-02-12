import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export function CustomerProfile() {
  const { userName } = useAuth()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">پروفایل کاربری</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            اطلاعات حساب (دمو)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p><span className="text-foreground-muted">نام:</span> {userName}</p>
          <p><span className="text-foreground-muted">نقش:</span> مشتری</p>
          <p className="text-sm text-foreground-muted">داده‌ها Mock هستند و از بک‌اند بارگذاری نمی‌شوند.</p>
        </CardContent>
      </Card>
    </div>
  )
}
