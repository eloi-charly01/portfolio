import clsx from 'clsx'

interface ProgressBarProps {
  label: string
  value: number // 0-100
  showLevel?: boolean
  className?: string
}

const levelLabel = (v: number) => {
  if (v >= 90) return 'Expert'
  if (v >= 75) return 'Avancé'
  if (v >= 60) return 'Intermédiaire'
  return 'Débutant'
}

export function ProgressBar({ label, value, showLevel = true, className }: ProgressBarProps) {
  return (
    <div className={clsx('space-y-2', className)}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {showLevel && <span className="text-xs text-dim">{levelLabel(value)}</span>}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${levelLabel(value)} (${value}%)`}
        className="h-1.5 rounded-full bg-wire overflow-hidden"
      >
        <div className="h-full rounded-full bg-foreground" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
