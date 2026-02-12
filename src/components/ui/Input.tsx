import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-10 w-full rounded-lg border border-theme-border bg-background-card px-3 py-2 text-base text-foreground placeholder:text-foreground-muted focus:border-theme-border-focus focus:outline-none focus:ring-1 focus:ring-theme-border-focus disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-theme',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'
export { Input }
