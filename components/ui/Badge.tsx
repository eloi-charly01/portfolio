import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'tech'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
        variant === 'outline'
          ? 'border border-wire text-foreground'
          : 'border border-wire bg-panel text-dim',
        className
      )}
    >
      {children}
    </span>
  )
}
