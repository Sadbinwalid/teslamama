import { Link } from 'react-router-dom'

const recentSubmissions = [
  { from: 'Mirpur 10', to: 'Farmgate', fare: 30, date: 'Today' },
  { from: 'Dhanmondi 27', to: 'Shahbag', fare: 20, date: 'Yesterday' },
  { from: 'Gulshan 2', to: 'Banani', fare: 15, date: '3 days ago' },
]

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Avatar + name */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <div className="w-20 h-20 rounded-full bg-primary-100 border-2 border-primary-200 flex items-center justify-center text-3xl">
          🛺
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-text-primary">Anonymous Rider</p>
          <p className="text-sm text-text-muted">Dhaka, Bangladesh</p>
        </div>
      </div>

      {/* Contribution stats */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { value: '3', label: 'Fares Submitted' },
          { value: '47', label: 'People Helped' },
        ].map(({ value, label }) => (
          <div key={label} className="bg-surface rounded-2xl border border-border px-4 py-4 flex flex-col items-center gap-1">
            <p className="text-2xl font-bold text-primary-600">{value}</p>
            <p className="text-xs text-text-muted text-center">{label}</p>
          </div>
        ))}
      </div>

      {/* Submit CTA */}
      <Link
        to="/submit"
        className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-2xl text-sm text-center transition-colors"
      >
        + Submit a Fare
      </Link>

      {/* Recent submissions */}
      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">Recent Submissions</p>
        {recentSubmissions.map((item, i) => (
          <div key={i} className="bg-surface rounded-2xl border border-border px-4 py-3 flex items-center gap-3">
            <div className="flex flex-col items-center gap-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-primary-500" />
              <span className="w-px h-4 bg-border" />
              <span className="w-2 h-2 rounded-full border-2 border-primary-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{item.from} → {item.to}</p>
              <p className="text-xs text-text-muted">{item.date}</p>
            </div>
            <p className="text-sm font-bold text-primary-600 shrink-0">৳{item.fare}</p>
          </div>
        ))}
      </div>

      {/* Settings section */}
      <div className="bg-surface rounded-2xl border border-border divide-y divide-border overflow-hidden">
        {[
          { label: 'Language', value: 'English' },
          { label: 'City', value: 'Dhaka' },
          { label: 'About Teslamama', value: '' },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between px-4 py-3.5">
            <p className="text-sm text-text-primary">{label}</p>
            <p className="text-sm text-text-muted">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
