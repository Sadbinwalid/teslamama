import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium px-3 py-1.5 rounded-md transition-colors ${
      isActive
        ? 'bg-primary-100 text-primary-700'
        : 'text-text-secondary hover:text-text-primary hover:bg-surface-sunken'
    }`

  return (
    <header className="bg-surface border-b border-border sticky top-0 z-50">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-bold text-lg text-text-primary tracking-tight shrink-0"
        >
          Teslamama
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/lookup" className={linkClass}>
            Find Fare
          </NavLink>
          <NavLink to="/submit" className={linkClass}>
            Submit Fare
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
