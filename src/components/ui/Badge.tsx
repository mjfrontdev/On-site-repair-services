import { type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type BadgeVariant = 'default' | 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'accent'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        {
          'bg-primary/15 text-primary': variant === 'default',
          'bg-amber-500/20 text-amber-700 dark:text-amber-400': variant === 'pending',
          'bg-blue-500/20 text-blue-700 dark:text-blue-400': variant === 'in_progress',
          'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400': variant === 'completed',
          'bg-foreground-muted/20 text-foreground-muted': variant === 'cancelled',
          'bg-accent-muted text-accent': variant === 'accent',
        },
        className
      )}
      {...props}
    />
  )
}
