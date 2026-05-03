import { useState } from 'react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

const MOCK_RESULT = { min: 25, max: 35, average: 30, submissions: 47 }

export default function FareLookupPage() {
  const [form, setForm]     = useState({ from: '', to: '' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    if (!form.from.trim()) errs.from = 'Origin is required'
    if (!form.to.trim())   errs.to   = 'Destination is required'
    if (Object.keys(errs).length) { setErrors(errs); return }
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
    <div className="flex flex-col gap-5 pt-1">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Find the Fair Fare</h1>
        <p className="text-sm text-gray-400 mt-0.5">Community-backed suggested prices for your route</p>
      </div>

      <Card className="p-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input label="From" placeholder="e.g. Mirpur 10" value={form.from} onChange={handleChange('from')} error={errors.from} />
          <Input label="To"   placeholder="e.g. Farmgate"  value={form.to}   onChange={handleChange('to')}   error={errors.to}   />
          <Button type="submit" size="full" className="mt-1">Find Fare</Button>
        </form>
      </Card>

      {result && (
        <Card className="p-5 flex flex-col items-center text-center gap-3">
          <Badge variant="primary">Suggested Fair Fare</Badge>
          <p className="text-5xl font-extrabold text-gray-900 tracking-tight">
            ৳{result.min}–{result.max}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="amber">Avg ৳{result.average}</Badge>
            <Badge variant="default">{result.submissions} reports</Badge>
          </div>
          <div className="w-full bg-primary-50 rounded-xl px-4 py-3 border border-primary-100">
            <p className="text-xs text-primary-700 font-medium">Use this as your reference when bargaining</p>
          </div>
          <p className="text-xs text-gray-400">{form.from} → {form.to}</p>
        </Card>
      )}
    </div>
  )
}
