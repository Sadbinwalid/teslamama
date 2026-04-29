const variants = {
  primary: 'bg-primary-600 text-text-inverse hover:bg-primary-700 border-transparent',
  secondary: 'bg-surface text-primary-600 border-primary-600 hover:bg-surface-sunken',
  ghost: 'bg-transparent text-text-secondary border-transparent hover:bg-surface-sunken',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
}

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium border rounded-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
