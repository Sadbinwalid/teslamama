import { useState } from 'react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const EMPTY_FORM = { from: '', to: '', fare: '' }

export default function SubmitFarePage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.from.trim()) e.from = 'Origin is required'
    if (!form.to.trim()) e.to = 'Destination is required'
    if (!form.fare) {
      e.fare = 'Fare is required'
    } else if (Number(form.fare) <= 0) {
      e.fare = 'Fare must be greater than ৳0'
    }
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
    setSubmitted(true)
  }

  function handleChange(field) {
    return (e) => {
      setForm((f) => ({ ...f, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function handleReset() {
    setForm(EMPTY_FORM)
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-8 pt-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Submit a Fare</h1>
        </div>
        <Card>
          <div className="flex flex-col items-center text-center gap-4 py-4">
            <div className="w-14 h-14 rounded-full bg-primary-50 border border-primary-200 flex items-center justify-center text-3xl">
              ✓
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-lg font-semibold text-text-primary">Thank you!</p>
              <p className="text-sm text-text-secondary">
                Your fare data helps others get a fair deal
              </p>
            </div>
            <div className="w-full p-3 bg-surface-raised rounded-md border border-border text-sm text-text-muted">
              {form.from} → {form.to} &nbsp;·&nbsp; ৳{form.fare}
            </div>
            <Button variant="secondary" onClick={handleReset} className="mt-2">
              Submit another
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 pt-4">
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Submit a Fare</h1>
        <p className="mt-2 text-text-secondary">
          Help others by sharing what you paid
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
          <Input
            label="Fare you paid (৳)"
            type="number"
            min="1"
            placeholder="e.g. 30"
            value={form.fare}
            onChange={handleChange('fare')}
            error={errors.fare}
            helperText="Enter the amount you agreed on with the driver"
          />
          <Button type="submit" size="lg" className="w-full mt-2">
            Submit Fare
          </Button>
        </form>
      </Card>
    </div>
  )
}
