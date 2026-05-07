import { useState } from 'react'
import { CheckCircle } from '@phosphor-icons/react'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const EMPTY_FORM = { from: '', to: '', fare: '' }

export default function SubmitFarePage() {
  const [form, setForm]         = useState(EMPTY_FORM)
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.from.trim()) e.from = 'Origin is required'
    if (!form.to.trim())   e.to   = 'Destination is required'
    if (!form.fare)              e.fare = 'Fare is required'
    else if (Number(form.fare) <= 0) e.fare = 'Fare must be greater than ৳0'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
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
      <div className="flex flex-col gap-6 pt-1">
        <div>
          <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-0.5">Submit</p>
          <h1 className="text-2xl font-extrabold text-gray-900">Submit a Fare</h1>
        </div>
        <Card className="p-6 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary-50 border border-primary-100 flex items-center justify-center">
            <CheckCircle size={32} className="text-primary-600" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">Thank you!</p>
            <p className="text-sm text-gray-500 mt-1">Your fare data helps others get a fair deal</p>
          </div>
          <div className="w-full bg-gray-50 rounded-xl border border-gray-100 px-4 py-3 text-sm text-gray-600 font-medium">
            {form.from} → {form.to} &nbsp;·&nbsp; ৳{form.fare}
          </div>
          <Button variant="secondary" onClick={handleReset} size="md" className="mt-1">
            Submit another
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 pt-1">
      <div>
        <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-0.5">Submit</p>
        <h1 className="text-2xl font-extrabold text-gray-900">Submit a Fare</h1>
        <p className="text-sm text-gray-400 mt-0.5">Help others by sharing what you paid</p>
      </div>

      <Card className="p-5">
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
            label="Fare Paid (৳)"
            type="number"
            min="1"
            placeholder="e.g. 30"
            value={form.fare}
            onChange={handleChange('fare')}
            error={errors.fare}
            helperText="Enter the amount you agreed on with the driver"
          />
          <Button type="submit" size="full" className="mt-1">
            Submit Fare
          </Button>
        </form>
      </Card>
    </div>
  )
}
