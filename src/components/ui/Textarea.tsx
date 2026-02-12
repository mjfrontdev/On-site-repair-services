import { type TextareaHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'flex min-h-[100px] w-full rounded-lg border border-theme-border bg-background-card px-3 py-2 text-base text-foreground placeholder:text-foreground-muted focus:border-theme-border-focus focus:outline-none focus:ring-1 focus:ring-theme-border-focus disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-theme',
        className
      )}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'
export { Textarea }
