import { cn } from '../../lib/utils'

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={cn('bg-white rounded-2xl border border-gray-100 shadow-card', className)}
      {...props}
    >
      {children}
    </div>
  )
}
