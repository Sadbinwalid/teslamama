import { useState } from 'react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const MOCK_RESULT = {
  min: 25,
  max: 35,
  average: 30,
  submissions: 47,
}

export default function FareLookupPage() {
  const [form, setForm] = useState({ from: '', to: '' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  function validate() {
    const e = {}
    if (!form.from.trim()) e.from = 'Origin is required'
    if (!form.to.trim()) e.to = 'Destination is required'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setErrors({})
    setResult(MOCK_RESULT)
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
      setResult(null)
    }
  }

  return (
    <div className="flex flex-col gap-8 pt-4">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Find the Fair Fare</h1>
        <p className="mt-2 text-text-secondary">
          Enter your route to see a community-backed suggested price
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="From"
            placeholder="e.g. Mirpur 10"
            value={form.from}
            onChange={handleChange('from')}
            error={errors.from}
          />
          <Input
            label="To"
            placeholder="e.g. Farmgate"
            value={form.to}
            onChange={handleChange('to')}
            error={errors.to}
          />
          <Button type="submit" size="lg" className="w-full mt-2">
            Find Fare
          </Button>
        </form>
      </Card>

      {result && (
        <Card>
          <div className="flex flex-col items-center text-center gap-3">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-widest">
              Suggested Fair Fare
            </p>
            <p className="text-5xl font-bold text-primary-600">
              ৳{result.min} – ৳{result.max}
            </p>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium border border-primary-200">
              Average: ৳{result.average}
            </span>
            <p className="text-xs text-text-muted">
              Based on {result.submissions} community submissions
            </p>
            <div className="w-full mt-1 p-3 bg-surface-raised rounded-md border border-border">
              <p className="text-sm text-text-secondary">
                Use this as your reference when bargaining with the Rishka driver
              </p>
            </div>
            <p className="text-xs text-text-muted pt-1">
              {form.from} → {form.to}
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
