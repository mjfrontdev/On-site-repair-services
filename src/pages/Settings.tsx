import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { useTheme } from '../context/ThemeContext'
import { Moon, Sun } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function Settings() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-foreground">تنظیمات</h1>
      <Card>
        <CardHeader>
          <CardTitle>ظاهر</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-foreground-muted">تم برنامه را انتخاب کنید.</p>
          <div className="flex gap-3">
            <Button
              variant={theme === 'light' ? 'primary' : 'outline'}
              onClick={() => setTheme('light')}
              className="gap-2"
            >
              <Sun className="h-5 w-5" />
              تم روشن
            </Button>
            <Button
              variant={theme === 'dark' ? 'primary' : 'outline'}
              onClick={() => setTheme('dark')}
              className="gap-2"
            >
              <Moon className="h-5 w-5" />
              تم تاریک
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-5">
          <p className="text-sm text-foreground-muted">
            سایر تنظیمات در نسخه‌های بعدی اضافه خواهند شد. (دمو)
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
