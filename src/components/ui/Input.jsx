export default function Input({ label, error, helperText, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}
      <input
        className={`w-full px-3 py-2 bg-surface border rounded-md text-text-primary placeholder-text-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${error ? 'border-red-400' : 'border-border hover:border-border-strong'} ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
      {!error && helperText && (
        <span className="text-xs text-text-muted">{helperText}</span>
      )}
    </div>
  )
}
