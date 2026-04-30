import { cn } from '../../lib/utils'

const variants = {
  default: 'bg-gray-100 text-gray-600',
  primary: 'bg-primary-50 text-primary-700 border border-primary-100',
  amber: 'bg-amber-50 text-amber-700 border border-amber-100',
  green: 'bg-green-50 text-green-700',
  red: 'bg-red-50 text-red-600',
}

export default function Badge({ variant = 'default', className, children }) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}
