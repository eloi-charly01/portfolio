import clsx from 'clsx'

interface SectionTitleProps {
  label: string
  description?: string
  centered?: boolean
  className?: string
}

export function SectionTitle({ label, description, centered = false, className }: SectionTitleProps) {
  return (
    <div className={clsx('mb-12', centered && 'text-center', className)}>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">{label}</h2>
      {description && (
        <p className={clsx('mt-4 text-dim text-lg leading-relaxed max-w-2xl', centered && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  )
}
