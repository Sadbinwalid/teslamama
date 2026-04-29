export default function Card({ title, className = '', children }) {
  return (
    <div className={`bg-surface border border-border rounded-lg p-6 ${className}`}>
      {title && (
        <h2 className="text-lg font-semibold text-text-primary mb-4">{title}</h2>
      )}
      {children}
    </div>
  )
}
