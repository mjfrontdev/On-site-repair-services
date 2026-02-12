import { Moon, Sun } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { useTheme } from '../../context/ThemeContext'

export function SettingsPage() {
  const { theme, setTheme, toggleTheme } = useTheme()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">تنظیمات</h1>

      <Card>
        <CardHeader>
          <CardTitle>نمایش و تم</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-foreground-muted">
            تم انتخاب‌شده در مرورگر ذخیره می‌شود و بعد از رفرش حفظ خواهد شد.
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={theme === 'light' ? 'primary' : 'outline'}
              onClick={() => setTheme('light')}
            >
              <Sun className="ml-2 h-5 w-5" />
              تم روشن
            </Button>
            <Button
              type="button"
              variant={theme === 'dark' ? 'primary' : 'outline'}
              onClick={() => setTheme('dark')}
            >
              <Moon className="ml-2 h-5 w-5" />
              تم تیره (مدرن)
            </Button>

            <Button type="button" variant="secondary" onClick={toggleTheme}>
              تغییر سریع
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

