import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpDown, Navigation2, ChevronRight,
  LocateFixed, Clock3, Users, ArrowRight,
} from 'lucide-react'

const POPULAR_FARES = [
  { id: 1, from: 'Mirpur 10',  to: 'Farmgate',  min: 30, max: 45, reports: 112, min_time: 18 },
  { id: 2, from: 'Dhanmondi',  to: 'Shahbagh',  min: 20, max: 30, reports: 89,  min_time: 12 },
  { id: 3, from: 'Gulshan 2',  to: 'Banani',    min: 25, max: 35, reports: 74,  min_time: 10 },
  { id: 4, from: 'Mohakhali',  to: 'Tejgaon',   min: 20, max: 30, reports: 61,  min_time: 9  },
  { id: 5, from: 'Uttara',     to: 'Airport',   min: 40, max: 60, reports: 55,  min_time: 22 },
  { id: 6, from: 'Old Dhaka',  to: 'Sadarghat', min: 15, max: 25, reports: 48,  min_time: 8  },
]

const QUICK_SPOTS = ['Farmgate', 'Shahbagh', 'Gulshan 2', 'Banani', 'Dhanmondi', 'Motijheel']

// 1 full card + 1/3 of the next visible within px-4 (16px) left offset.
// Available width from left edge: 430 − 16 = 414px
// Equation: card + 12gap + card/3 = 414 → card × 4/3 = 402 → card ≈ 300px
// Peek of next card: 414 − 300 − 12 = 102px ≈ 300/3 ✓
const CARD_W = 'w-[300px]'

export default function HomePage() {
  const [destination, setDestination] = useState('')
  const [result, setResult]           = useState(null)
  const [focused, setFocused]         = useState(false)

  function handleFind() {
    if (!destination.trim()) return
    setResult({ min: 25, max: 40, avg: 32, reports: 89 })
    setFocused(false)
  }

  function pickSpot(spot) {
    setDestination(spot)
    setFocused(false)
    setResult(null)
  }

  return (
    <div className="absolute inset-0 flex flex-col">

      {/* Map */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://www.openstreetmap.org/export/embed.html?bbox=90.3490%2C23.7104%2C90.4700%2C23.8300&layer=mapnik&marker=23.7735%2C90.4095"
          className="w-full h-full border-none"
          title="Dhaka Map"
          loading="lazy"
        />
      </div>

      {/* Top gradient — covers search area only, fades to clear before middle */}
      <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-black/78 via-black/32 to-transparent z-[2] pointer-events-none" />

      {/* Bottom gradient — covers cards area only, fades to clear before middle */}
      <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/88 via-black/50 to-transparent z-[2] pointer-events-none" />

      {/* ── Search section ── */}
      <div className="relative z-10 px-4 pt-6 space-y-3">

        {/* Title + locate button on same row */}
        <div className="flex items-start justify-between">
          <h1 className="text-[34px] font-bold text-white leading-[1.08] tracking-[-0.5px]">
            Where<br />to go
          </h1>
          <button
            className="mt-2 w-10 h-10 rounded-[4px] bg-white/12 border border-white/18 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all"
            aria-label="Locate me"
          >
            <LocateFixed size={17} strokeWidth={2} />
          </button>
        </div>

        {/* Search card */}
        <div className="bg-white rounded-[4px] shadow-float overflow-hidden">

          {/* From */}
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-gray-100">
            <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-60" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wider leading-none mb-[3px]">From</p>
              <p className="text-[13px] font-semibold text-gray-900 truncate leading-tight">Mirpur 10, Dhaka</p>
            </div>
            <button className="shrink-0 w-7 h-7 rounded-[4px] bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary-600 hover:border-primary-200 transition-colors">
              <Navigation2 size={12} strokeWidth={2.2} />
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
              <button className="shrink-0 w-7 h-7 rounded-[4px] bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-primary-600 hover:border-primary-200 transition-colors">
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
                    className="text-[11px] font-medium text-gray-600 bg-white border border-gray-200 px-2.5 py-1 rounded-[4px] hover:border-primary-300 hover:text-primary-700 transition-colors"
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

        {/* Fare result */}
        {result && (
          <div className="bg-white rounded-[4px] px-4 py-3.5 flex items-center justify-between shadow-float">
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
              <span className="bg-primary-600 text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-[4px]">
                Fair fare
              </span>
              <span className="text-[11px] text-gray-400 font-medium hover:text-primary-600 transition-colors">
                Submit yours →
              </span>
            </Link>
          </div>
        )}
      </div>

      {/* ── Bottom fare cards ── */}
      <div className="absolute bottom-16 left-0 right-0 z-10">

        {/* Section header */}
        <div className="flex items-end justify-between px-4 mb-3">
          <div>
            <p className="text-white/40 text-[10px] font-semibold uppercase tracking-[0.14em] leading-none mb-1">Dhaka · Live data</p>
            <p className="text-white text-[17px] font-bold tracking-[-0.2px]">Popular Routes</p>
          </div>
          <Link to="/fares" className="flex items-center gap-0.5 text-white/55 hover:text-white text-[12px] font-semibold transition-colors pb-0.5">
            All <ChevronRight size={13} strokeWidth={2.5} />
          </Link>
        </div>

        {/* 1 full card + half next — snap scroll */}
        <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {POPULAR_FARES.map((fare) => (
            <button
              key={fare.id}
              onClick={() => { setDestination(fare.to); setResult(null) }}
              className={`${CARD_W} shrink-0 bg-white rounded-[4px] p-4 flex flex-col gap-3 shadow-float hover:-translate-y-0.5 active:scale-[0.98] transition-all text-left snap-start`}
            >
              {/* Header: icon + time */}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-[4px] bg-primary-50 border border-primary-100 flex items-center justify-center">
                  <span className="text-lg leading-none">🛺</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-2 py-1 rounded-[4px]">
                  <Clock3 size={9} strokeWidth={2.2} />
                  ~{fare.min_time} min
                </span>
              </div>

              {/* Route with connector line */}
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

              {/* Fare — hero number */}
              <div className="border-t border-gray-100 pt-2.5 flex items-end justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide leading-none mb-1">Fare range</p>
                  <p className="text-[30px] font-bold text-gray-900 leading-none tracking-tight">
                    ৳{fare.min}–{fare.max}
                  </p>
                </div>
                <span className="flex items-center gap-1 text-[10px] text-gray-400 font-medium pb-0.5">
                  <Users size={10} strokeWidth={2} />
                  {fare.reports}
                </span>
              </div>
            </button>
          ))}

          {/* Submit fare card */}
          <Link
            to="/submit"
            className="shrink-0 w-[130px] bg-primary-600 rounded-[4px] p-4 flex flex-col justify-between shadow-float-green hover:-translate-y-0.5 active:scale-[0.98] transition-all snap-start"
          >
            <div className="w-9 h-9 rounded-[4px] bg-white/15 flex items-center justify-center">
              <span className="text-white text-xl font-bold leading-none">+</span>
            </div>
            <div>
              <p className="text-white font-bold text-[14px] leading-tight">Submit a Fare</p>
              <p className="text-white/60 text-[11px] font-medium mt-1">Help others</p>
            </div>
          </Link>
        </div>
      </div>

    </div>
  )
}
