import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown, Navigation2, ChevronRight,
  Clock3, Users, ArrowRight, Zap, Moon, CloudRain, Sun,
} from 'lucide-react'

const DHAKA_AREAS = [
  { name: 'Mirpur 10',    lat: 23.8223, lng: 90.3654 },
  { name: 'Mirpur 1',     lat: 23.7925, lng: 90.3580 },
  { name: 'Farmgate',     lat: 23.7572, lng: 90.3893 },
  { name: 'Dhanmondi',    lat: 23.7461, lng: 90.3742 },
  { name: 'Shahbagh',     lat: 23.7388, lng: 90.3956 },
  { name: 'Gulshan 2',    lat: 23.7925, lng: 90.4148 },
  { name: 'Gulshan 1',    lat: 23.7805, lng: 90.4148 },
  { name: 'Banani',       lat: 23.7937, lng: 90.4036 },
  { name: 'Mohakhali',    lat: 23.7774, lng: 90.4031 },
  { name: 'Tejgaon',      lat: 23.7608, lng: 90.4010 },
  { name: 'Uttara',       lat: 23.8759, lng: 90.3795 },
  { name: 'Old Dhaka',    lat: 23.7104, lng: 90.4074 },
  { name: 'Sadarghat',    lat: 23.7080, lng: 90.4093 },
  { name: 'Motijheel',    lat: 23.7337, lng: 90.4170 },
  { name: 'Karwan Bazar', lat: 23.7514, lng: 90.3933 },
  { name: 'Rampura',      lat: 23.7629, lng: 90.4316 },
  { name: 'Badda',        lat: 23.7783, lng: 90.4265 },
]

function nearestArea(lat, lng) {
  let best = DHAKA_AREAS[0]
  let bestDist = Infinity
  for (const area of DHAKA_AREAS) {
    const d = Math.hypot(area.lat - lat, area.lng - lng)
    if (d < bestDist) { bestDist = d; best = area }
  }
  return best.name
}

function getCurrentTimeFilter() {
  const h = new Date().getHours()
  if (h >= 7  && h < 10) return 'morning_rush'
  if (h >= 17 && h < 20) return 'evening_rush'
  if (h >= 22 || h < 5)  return 'night'
  return 'now'
}

const FILTERS = [
  {
    id: 'now',
    label: 'Now',
    Icon: Sun,
    banner: null,
  },
  {
    id: 'morning_rush',
    label: 'Morning Rush',
    Icon: Zap,
    banner: {
      text: 'Morning rush hour (7–10am) · Expect fares 20–30% higher than usual',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text_color: 'text-amber-800',
      icon_color: 'text-amber-500',
      Icon: Zap,
    },
  },
  {
    id: 'evening_rush',
    label: 'Evening Rush',
    Icon: Zap,
    banner: {
      text: 'Evening rush hour (5–8pm) · Expect fares 20–30% higher than usual',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text_color: 'text-amber-800',
      icon_color: 'text-amber-500',
      Icon: Zap,
    },
  },
  {
    id: 'night',
    label: 'Late Night',
    Icon: Moon,
    banner: {
      text: 'Late night (after 10pm) · Drivers typically charge 15–20% extra',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      text_color: 'text-indigo-800',
      icon_color: 'text-indigo-400',
      Icon: Moon,
    },
  },
  {
    id: 'rainy',
    label: 'Rainy Day',
    Icon: CloudRain,
    banner: {
      text: 'Rainy conditions · Expect 10–20% surge and longer wait times',
      bg: 'bg-sky-50',
      border: 'border-sky-200',
      text_color: 'text-sky-800',
      icon_color: 'text-sky-500',
      Icon: CloudRain,
    },
  },
]

const FILTER_ACTIVE_STYLES = {
  morning_rush: 'bg-amber-500 text-white border-amber-500',
  evening_rush: 'bg-amber-500 text-white border-amber-500',
  night:        'bg-indigo-600 text-white border-indigo-600',
  rainy:        'bg-sky-500 text-white border-sky-500',
  now:          'bg-gray-900 text-white border-gray-900',
}

const POPULAR_FARES = [
  { id: 1, from: 'Mirpur 10',  to: 'Farmgate',  min: 30, max: 45, reports: 112, min_time: 18, lastReport: '45m ago' },
  { id: 2, from: 'Dhanmondi',  to: 'Shahbagh',  min: 20, max: 30, reports: 89,  min_time: 12, lastReport: '2h ago'  },
  { id: 3, from: 'Gulshan 2',  to: 'Banani',    min: 25, max: 35, reports: 74,  min_time: 10, lastReport: '1h ago'  },
  { id: 4, from: 'Mohakhali',  to: 'Tejgaon',   min: 20, max: 30, reports: 61,  min_time: 9,  lastReport: '3h ago'  },
  { id: 5, from: 'Uttara',     to: 'Airport',   min: 40, max: 60, reports: 55,  min_time: 22, lastReport: 'Today'   },
  { id: 6, from: 'Old Dhaka',  to: 'Sadarghat', min: 15, max: 25, reports: 48,  min_time: 8,  lastReport: '5h ago'  },
]

const QUICK_SPOTS = ['Farmgate', 'Shahbagh', 'Gulshan 2', 'Banani', 'Dhanmondi', 'Motijheel']

const CARD_W = 'w-[300px]'

export default function HomePage() {
  const [destination, setDestination] = useState('')
  const [result, setResult]           = useState(null)
  const [focused, setFocused]         = useState(false)
  const [fromLabel, setFromLabel]     = useState('Mirpur 10, Dhaka')
  const [locating, setLocating]       = useState(false)
  const [mapCoords, setMapCoords]     = useState({ lat: 23.7735, lng: 90.4095 })
  const [activeFilter, setActiveFilter] = useState(getCurrentTimeFilter)

  const activeBanner = FILTERS.find(f => f.id === activeFilter)?.banner ?? null

  function handleFind() {
    if (!destination.trim()) return
    setResult({ min: 25, max: 40, avg: 32, reports: 89, lastReport: '1h ago' })
    setFocused(false)
  }

  function pickSpot(spot) {
    setDestination(spot)
    setFocused(false)
    setResult(null)
  }

  function handleLocate() {
    if (!navigator.geolocation) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const area = nearestArea(coords.latitude, coords.longitude)
        setFromLabel(`${area}, Dhaka`)
        setMapCoords({ lat: coords.latitude, lng: coords.longitude })
        setLocating(false)
      },
      () => setLocating(false),
      { timeout: 8000, maximumAge: 60000 },
    )
  }

  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${mapCoords.lng - 0.06}%2C${mapCoords.lat - 0.06}%2C${mapCoords.lng + 0.06}%2C${mapCoords.lat + 0.06}&layer=mapnik&marker=${mapCoords.lat}%2C${mapCoords.lng}`

  return (
    <div className="absolute inset-0 flex flex-col">

      {/* Map */}
      <div className="absolute inset-0 z-0">
        <iframe
          src={mapSrc}
          className="w-full h-full border-none"
          title="Dhaka Map"
          loading="lazy"
        />
      </div>

      {/* Top white gradient — fades to transparent at ~48% so center map stays clean */}
      <div className="absolute inset-x-0 top-0 h-[52%] bg-gradient-to-b from-white via-white/80 to-transparent z-[2] pointer-events-none" />

      {/* Bottom white gradient — mirrors top, fare cards area */}
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-white via-white/80 to-transparent z-[2] pointer-events-none" />

      {/* ── Search section ── */}
      <div className="relative z-10 px-4 pt-6 space-y-3">

        {/* Title — single line, dark text on white gradient */}
        <h1 className="text-[30px] font-bold text-gray-900 leading-none tracking-[-0.5px]">
          Where to go
        </h1>

        {/* Time / Weather filter chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-0.5">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-semibold transition-all ${
                  isActive
                    ? FILTER_ACTIVE_STYLES[f.id]
                    : 'bg-white/90 text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                <f.Icon size={11} strokeWidth={2.5} />
                {f.label}
              </button>
            )
          })}
        </div>

        {/* Search card */}
        <div className="bg-white rounded-2xl shadow-float overflow-hidden">

          {/* From */}
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-gray-100">
            <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-60" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wider leading-none mb-[3px]">From</p>
              <p className="text-[13px] font-semibold text-gray-900 truncate leading-tight">{fromLabel}</p>
            </div>
            <button
              onClick={handleLocate}
              disabled={locating}
              className="shrink-0 w-7 h-7 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary-600 hover:border-primary-200 transition-colors"
            >
              {locating
                ? <span className="w-3 h-3 rounded-full border-2 border-gray-300 border-t-primary-500 animate-spin" />
                : <Navigation2 size={12} strokeWidth={2.2} />
              }
            </button>
          </div>

          {/* To */}
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-gray-100">
            <div className="w-4 flex items-center justify-center shrink-0">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-300 block" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-none mb-[3px]">To</p>
              <input
                type="text"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => { setDestination(e.target.value); setResult(null) }}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 160)}
                onKeyDown={(e) => e.key === 'Enter' && handleFind()}
                className="w-full text-[13px] font-semibold text-gray-900 placeholder-gray-500 bg-transparent outline-none leading-tight"
              />
            </div>
            {destination ? (
              <button
                onClick={() => { setDestination(''); setResult(null) }}
                className="shrink-0 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-bold hover:bg-gray-300 transition-colors"
              >×</button>
            ) : (
              <button className="shrink-0 w-7 h-7 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary-600 hover:border-primary-200 transition-colors">
                <ArrowUpDown size={12} strokeWidth={2.2} />
              </button>
            )}
          </div>

          {/* Quick spots */}
          {focused && !destination && (
            <div className="px-3.5 py-2.5 border-b border-gray-100 bg-gray-50/60">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.14em] mb-2">Popular spots</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_SPOTS.map((spot) => (
                  <button
                    key={spot}
                    onMouseDown={() => pickSpot(spot)}
                    className="text-[11px] font-medium text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-xl hover:border-primary-300 hover:text-primary-700 transition-colors"
                  >
                    {spot}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <button
            onClick={handleFind}
            disabled={!destination.trim()}
            className="w-full h-11 font-bold text-[13px] tracking-wide transition-all flex items-center justify-center gap-2
              disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed
              bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.99]"
          >
            <ArrowRight size={15} strokeWidth={2.5} />
            {destination.trim() ? `Find fare to ${destination}` : 'Enter a destination'}
          </button>
        </div>

        {/* Active filter banner — prominent, full width */}
        {activeBanner && (
          <div className={`flex items-start gap-2.5 px-3.5 py-3 rounded-2xl border ${activeBanner.bg} ${activeBanner.border}`}>
            <activeBanner.Icon size={15} strokeWidth={2.5} className={`${activeBanner.icon_color} shrink-0 mt-[1px]`} />
            <p className={`text-[12px] font-semibold leading-snug ${activeBanner.text_color}`}>
              {activeBanner.text}
            </p>
          </div>
        )}

        {/* Fare result */}
        {result && (
          <div className="bg-white rounded-2xl px-4 py-3.5 shadow-float">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                  Suggested fare · {destination}
                </p>
                <p className="text-[38px] font-bold text-gray-900 leading-none tracking-tight">
                  ৳{result.min}–{result.max}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                    <Users size={11} strokeWidth={2} /> {result.reports} reports
                  </span>
                  <span className="text-[11px] text-gray-400">·</span>
                  <span className="text-[11px] text-primary-600 font-semibold">Avg ৳{result.avg}</span>
                </div>
              </div>
              <Link to="/submit" className="shrink-0 flex flex-col items-end gap-1.5">
                <span className="bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-xl">
                  Fair fare
                </span>
                <span className="text-[11px] text-gray-400 font-medium hover:text-primary-600 transition-colors">
                  Submit yours →
                </span>
              </Link>
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[10px] text-gray-400 font-medium">Last report · {result.lastReport}</span>
              <span className="text-[10px] text-gray-500 font-medium">Show → Negotiate → Submit</span>
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom fare cards ── */}
      <div className="absolute bottom-4 left-0 right-0 z-10">

        {/* Section header */}
        <div className="flex items-end justify-between px-4 mb-2">
          <div>
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-[0.14em] leading-none mb-1">Dhaka · Live data</p>
            <p className="text-gray-900 text-[17px] font-bold tracking-[-0.2px]">Popular Routes</p>
          </div>
          <Link to="/fares" className="flex items-center gap-0.5 text-gray-400 hover:text-gray-900 text-[12px] font-semibold transition-colors pb-0.5">
            All <ChevronRight size={13} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Snap scroll fare cards — 16px space both sides via px-4 + trailing spacer */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-0 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {POPULAR_FARES.map((fare) => (
            <button
              key={fare.id}
              onClick={() => { setDestination(fare.to); setResult(null) }}
              className={`${CARD_W} shrink-0 bg-white rounded-2xl p-4 flex flex-col gap-3 shadow-float hover:-translate-y-0.5 active:scale-[0.98] transition-all text-left snap-start`}
            >
              {/* Header: icon + time */}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center">
                  <span className="text-lg leading-none">🛺</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-2 py-1 rounded-xl">
                  <Clock3 size={9} strokeWidth={2.2} />
                  ~{fare.min_time} min
                </span>
              </div>

              {/* Route */}
              <div className="flex items-start gap-2.5">
                <div className="flex flex-col items-center pt-1 gap-[3px] shrink-0">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  <span className="w-px h-6 bg-gray-200" />
                  <span className="w-2 h-2 rounded-full border-2 border-gray-400" />
                </div>
                <div className="flex flex-col gap-2 min-w-0">
                  <p className="text-[12px] font-semibold text-gray-500 truncate leading-none">{fare.from}</p>
                  <p className="text-[14px] font-bold text-gray-900 truncate leading-none">{fare.to}</p>
                </div>
              </div>

              {/* Fare + freshness */}
              <div className="border-t border-gray-100 pt-2.5 flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide leading-none mb-1">Fare range</p>
                  <p className="text-[30px] font-bold text-gray-900 leading-none tracking-tight">
                    ৳{fare.min}–{fare.max}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 pb-0.5">
                  <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                    <Users size={10} strokeWidth={2} />
                    {fare.reports}
                  </span>
                  <span className="text-[9px] text-gray-300 font-medium">{fare.lastReport}</span>
                </div>
              </div>
            </button>
          ))}

          {/* Submit fare card */}
          <Link
            to="/submit"
            className="shrink-0 w-[130px] bg-primary-600 rounded-2xl p-4 flex flex-col justify-between shadow-float-green hover:-translate-y-0.5 active:scale-[0.98] transition-all snap-start"
          >
            <div className="w-9 h-9 rounded-2xl bg-white/15 flex items-center justify-center">
              <span className="text-white text-xl font-bold leading-none">+</span>
            </div>
            <div>
              <p className="text-white font-bold text-[14px] leading-tight">Submit a Fare</p>
              <p className="text-white/60 text-[11px] font-medium mt-1">Help others</p>
            </div>
          </Link>

          {/* Trailing spacer — keeps 16px gap after last card on right edge */}
          <div className="shrink-0 w-px" />
        </div>
      </div>

    </div>
  )
}
