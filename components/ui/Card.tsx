import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  size?: 'sm' | 'md' | 'lg'
  as?: 'div' | 'article' | 'li'
}

const paddings = { sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({
  children,
  className,
  hover = true,
  size = 'md',
  as: Tag = 'div',
}: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-xl border border-wire bg-surface transition-colors',
        paddings[size],
        hover && 'hover:border-neutral-300',
        className
      )}
    >
      {children}
    </Tag>
  )
}
