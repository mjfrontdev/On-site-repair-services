import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { Textarea } from '../../components/ui/Textarea'
import { MOCK_USERS, addRequest } from '../../data/mock'
import { CATEGORY_LABELS } from '../../types'
import type { RepairCategory } from '../../types'

const CATEGORIES: RepairCategory[] = ['electrician', 'plumber', 'ac', 'package']
const TIME_SLOTS = ['۰۹:۰۰ - ۱۱:۰۰', '۱۱:۰۰ - ۱۳:۰۰', '۱۴:۰۰ - ۱۶:۰۰', '۱۶:۰۰ - ۱۸:۰۰']

export function RequestNew() {
  const navigate = useNavigate()
  const { role, userId, userName } = useAuth()
  const dashboardPath = role ? `/dashboard/${role}` : '/login'
  const currentUser = userId ? MOCK_USERS.find((u) => u.id === userId) : null
  const [category, setCategory] = useState<RepairCategory>('electrician')
  const [description, setDescription] = useState('')
  const [address, setAddress] = useState('')
  const [preferredDate, setPreferredDate] = useState('۱۴۰۲/۱۱/۲۵')
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!userId) return
    const req = addRequest({
      customerId: userId,
      customerName: userName,
      customerPhone: currentUser?.phone ?? '۰۹۱۲۱۲۳۴۵۶۷',
      category,
      description,
      address,
      preferredDate,
      preferredTime,
      status: 'pending',
    })
    navigate(`/request/${req.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <Link to={dashboardPath} className="hover:text-primary">داشبورد</Link>
        <ArrowRight className="h-4 w-4 rotate-180" />
        <span>ثبت درخواست جدید</span>
      </div>

      <h1 className="text-2xl font-bold text-gray-900">ثبت درخواست تعمیر</h1>

      <Card>
        <CardHeader>
          <CardTitle>اطلاعات درخواست</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label>نوع تعمیر</Label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`rounded-lg border-2 px-4 py-3 text-right text-sm font-medium transition-colors ${
                      category === c
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="desc">توضیح مشکل</Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="مشکل را به‌طور خلاصه شرح دهید..."
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="address">آدرس</Label>
              <Input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="آدرس دقیق محل تعمیر"
                required
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="date">تاریخ ترجیحی</Label>
              <Input
                id="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label>بازه زمانی</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIME_SLOTS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setPreferredTime(t)}
                    className={`rounded-lg border px-3 py-2 text-sm ${
                      preferredTime === t ? 'border-primary bg-primary/10 text-primary' : 'border-gray-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit">ثبت درخواست</Button>
              <Button type="button" variant="outline" onClick={() => navigate(dashboardPath)}>
                انصراف
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
