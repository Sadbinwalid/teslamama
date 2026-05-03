import { cn } from '../../lib/utils'

export default function Input({ className, error, label, helperText, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
      )}
      <input
        className={cn(
          'w-full h-11 px-4 bg-gray-50 border rounded-xl text-sm text-gray-900 placeholder-gray-400 outline-none transition-all duration-150',
          'focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-100',
          error ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : 'border-gray-200',
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
      {!error && helperText && <span className="text-xs text-gray-400">{helperText}</span>}
    </div>
  )
}
