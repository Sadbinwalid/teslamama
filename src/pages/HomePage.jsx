import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

const MOCK_RESULT = { min: 25, max: 35, average: 30, submissions: 47 }

export default function HomePage() {
  const [form, setForm] = useState({ from: '', to: '' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
      setResult(null)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.from.trim()) errs.from = true
    if (!form.to.trim()) errs.to = true
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setResult(MOCK_RESULT)
  }

  function swapLocations() {
    setForm((f) => ({ from: f.to, to: f.from }))
    setResult(null)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold text-primary-600 uppercase tracking-widest mb-1">🛺 Teslamama</p>
        <h1 className="text-2xl font-bold text-text-primary">Find Fair Fare</h1>
        <p className="text-sm text-text-muted mt-0.5">See what others pay for your route</p>
      </div>

      {/* Search card */}
      <div className="bg-surface rounded-2xl border border-border p-4 flex flex-col gap-3 shadow-sm">
        {/* From */}
        <div className={`flex items-center gap-3 bg-surface-raised rounded-xl px-4 py-3 border ${errors.from ? 'border-red-300' : 'border-border'}`}>
          <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />
          <input
            type="text"
            placeholder="From — e.g. Mirpur 10"
            value={form.from}
            onChange={handleChange('from')}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none"
          />
        </div>

        {/* Swap + divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 border-t border-dashed border-border" />
          <button
            type="button"
            onClick={swapLocations}
            className="w-8 h-8 rounded-full bg-surface-raised border border-border flex items-center justify-center text-text-muted hover:text-primary-600 hover:border-primary-300 transition-colors shrink-0"
            title="Swap"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4" />
            </svg>
          </button>
          <div className="flex-1 border-t border-dashed border-border" />
        </div>

        {/* To */}
        <div className={`flex items-center gap-3 bg-surface-raised rounded-xl px-4 py-3 border ${errors.to ? 'border-red-300' : 'border-border'}`}>
          <span className="w-2 h-2 rounded-full border-2 border-primary-500 shrink-0" />
          <input
            type="text"
            placeholder="To — e.g. Farmgate"
            value={form.to}
            onChange={handleChange('to')}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors mt-1"
        >
          Find Fare
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-surface rounded-2xl border border-border p-5 flex flex-col items-center gap-4 shadow-sm">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">Suggested Fair Fare</p>
          <p className="text-5xl font-bold text-primary-600 tracking-tight">
            ৳{result.min}–{result.max}
          </p>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold border border-primary-200">
            Average ৳{result.average}
          </span>
          <p className="text-xs text-text-muted">Based on {result.submissions} community submissions</p>
          <div className="w-full bg-surface-raised rounded-xl border border-border px-4 py-3 text-center">
            <p className="text-xs text-text-secondary">Use this as your reference when bargaining</p>
          </div>
          <p className="text-xs text-text-muted">{form.from} → {form.to}</p>
          <Link
            to="/submit"
            className="text-xs text-primary-600 font-semibold hover:underline"
          >
            Submit what you actually paid →
          </Link>
        </div>
      )}

      {/* Empty state hint */}
      {!result && (
        <p className="text-center text-xs text-text-muted px-4">
          Enter a route above to see community-backed fares
        </p>
      )}
    </div>
  )
}
