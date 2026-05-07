import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  NavigationArrow, CaretRight, CaretDown, CaretUp, ArrowLeft,
  Clock, Users, Lightning, Moon, CloudRain, Sun, MapPin, MagnifyingGlass, Plus,
} from '@phosphor-icons/react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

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

function getGreeting() {
  const h = new Date().getHours()
  if (h >= 5  && h < 12) return 'Good morning'
  if (h >= 12 && h < 17) return 'Good afternoon'
  if (h >= 17 && h < 21) return 'Good evening'
  return 'Good night'
}

const FILTERS = [
  { id: 'now',          label: 'Now',          Icon: Sun,        banner: null },
  {
    id: 'morning_rush', label: 'Morning Rush',  Icon: Lightning,
    banner: { text: 'Morning rush hour (7–10am) · Expect fares 20–30% higher than usual', bg: 'bg-amber-50', border: 'border-amber-200', text_color: 'text-amber-800', icon_color: 'text-amber-500', Icon: Lightning },
  },
  {
    id: 'evening_rush', label: 'Evening Rush',  Icon: Lightning,
    banner: { text: 'Evening rush hour (5–8pm) · Expect fares 20–30% higher than usual', bg: 'bg-amber-50', border: 'border-amber-200', text_color: 'text-amber-800', icon_color: 'text-amber-500', Icon: Lightning },
  },
  {
    id: 'night',        label: 'Late Night',    Icon: Moon,
    banner: { text: 'Late night (after 10pm) · Drivers typically charge 15–20% extra', bg: 'bg-indigo-50', border: 'border-indigo-200', text_color: 'text-indigo-800', icon_color: 'text-indigo-400', Icon: Moon },
  },
  {
    id: 'rainy',        label: 'Rainy Day',     Icon: CloudRain,
    banner: { text: 'Rainy conditions · Expect 10–20% surge and longer wait times', bg: 'bg-sky-50', border: 'border-sky-200', text_color: 'text-sky-800', icon_color: 'text-sky-500', Icon: CloudRain },
  },
]

const FILTER_ACTIVE_STYLE = 'bg-gray-900 text-white border-gray-900'

const POPULAR_FARES = [
  { id: 1, from: 'Mirpur 10',  to: 'Farmgate',  min: 30, max: 45, reports: 112, min_time: 18, lastReport: '45m ago' },
  { id: 2, from: 'Dhanmondi',  to: 'Shahbagh',  min: 20, max: 30, reports: 89,  min_time: 12, lastReport: '2h ago'  },
  { id: 3, from: 'Gulshan 2',  to: 'Banani',    min: 25, max: 35, reports: 74,  min_time: 10, lastReport: '1h ago'  },
  { id: 4, from: 'Mohakhali',  to: 'Tejgaon',   min: 20, max: 30, reports: 61,  min_time: 9,  lastReport: '3h ago'  },
  { id: 5, from: 'Uttara',     to: 'Airport',   min: 40, max: 60, reports: 55,  min_time: 22, lastReport: 'Today'   },
  { id: 6, from: 'Old Dhaka',  to: 'Sadarghat', min: 15, max: 25, reports: 48,  min_time: 8,  lastReport: '5h ago'  },
]

const ALL_SPOTS = [
  'Farmgate', 'Shahbagh', 'Gulshan 2', 'Banani', 'Dhanmondi', 'Motijheel',
  'Mirpur 10', 'Uttara', 'Mohakhali', 'Karwan Bazar', 'Tejgaon',
  'Badda', 'Rampura', 'Old Dhaka', 'Sadarghat', 'Gulshan 1',
]

// ── Leaflet map icons ───────────────────────────────────────────────────────
const PIN_ICON = L.divIcon({
  className: '',
  iconAnchor: [14, 36],
  html: `
    <div style="position:relative;width:28px;height:36px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.22))">
      <svg viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="36">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 22 14 22s14-12.667 14-22C28 6.268 21.732 0 14 0z" fill="#059669"/>
        <circle cx="14" cy="14" r="6" fill="white"/>
      </svg>
    </div>
  `,
})

const TO_PIN_ICON = L.divIcon({
  className: '',
  iconAnchor: [14, 36],
  html: `
    <div style="position:relative;width:28px;height:36px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.22))">
      <svg viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="36">
        <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 22 14 22s14-12.667 14-22C28 6.268 21.732 0 14 0z" fill="#111827"/>
        <circle cx="14" cy="14" r="6" fill="white"/>
      </svg>
    </div>
  `,
})

function MapView({ lat, lng, toCoords, onPinDrop }) {
  const containerRef  = useRef(null)
  const mapRef        = useRef(null)
  const markerRef     = useRef(null)
  const toMarkerRef   = useRef(null)
  const routeLineRef  = useRef(null)
  const pinDropRef    = useRef(onPinDrop)

  useEffect(() => { pinDropRef.current = onPinDrop }, [onPinDrop])

  useEffect(() => {
    if (mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
    })

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      { subdomains: 'abcd', maxZoom: 19 },
    ).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    markerRef.current = L.marker([lat, lng], { icon: PIN_ICON }).addTo(map)

    map.on('click', (e) => {
      const { lat: clat, lng: clng } = e.latlng
      markerRef.current.setLatLng([clat, clng])
      pinDropRef.current?.(clat, clng)
    })

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null; markerRef.current = null }
  }, [])

  // Fly to new from-location when GPS updates
  useEffect(() => {
    if (!mapRef.current) return
    mapRef.current.flyTo([lat, lng], Math.max(mapRef.current.getZoom(), 14), { duration: 1 })
    markerRef.current?.setLatLng([lat, lng])
  }, [lat, lng])

  // Draw / clear route line + destination marker
  useEffect(() => {
    if (!mapRef.current) return

    routeLineRef.current?.remove()
    toMarkerRef.current?.remove()
    routeLineRef.current = null
    toMarkerRef.current  = null

    if (!toCoords) return

    routeLineRef.current = L.polyline(
      [[lat, lng], [toCoords.lat, toCoords.lng]],
      { color: '#059669', weight: 3, dashArray: '10 7', opacity: 0.75 },
    ).addTo(mapRef.current)

    toMarkerRef.current = L.marker([toCoords.lat, toCoords.lng], { icon: TO_PIN_ICON })
      .addTo(mapRef.current)

    mapRef.current.fitBounds(
      [[lat, lng], [toCoords.lat, toCoords.lng]],
      { padding: [160, 60], maxZoom: 15, animate: true, duration: 0.8 },
    )
  }, [lat, lng, toCoords])

  return <div ref={containerRef} className="w-full h-full" />
}

// ── Full-screen search overlay ──────────────────────────────────────────────
function SearchOverlay({ fromLabel, toLabel, mode, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const isFrom  = mode === 'from'
  const title   = isFrom ? 'Set pickup location' : 'Search destination'
  const editDot = isFrom
    ? <><span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" /><span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-60" /></>
    : <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 block" />
  const staticDot = isFrom
    ? <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 block" />
    : <><span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" /><span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-60" /></>

  const staticLabel = isFrom ? 'Heading to' : 'Currently at'
  const staticValue = isFrom ? (toLabel || '—') : fromLabel
  const editLabel   = isFrom ? 'Currently at' : 'Heading to'
  const placeholder = isFrom ? 'Search your location…' : 'Where to?'

  const results = query.trim()
    ? ALL_SPOTS.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : ALL_SPOTS

  return (
    <div className="absolute inset-0 z-50 bg-white flex flex-col">

      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 pt-10 pb-4 border-b border-gray-100">
        <button
          onClick={() => onClose(null)}
          className="w-9 h-9 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors shrink-0"
        >
          <ArrowLeft size={18} />
        </button>
        <p className="text-[17px] font-bold text-gray-900 tracking-[-0.3px]">{title}</p>
      </div>

      {/* From / To fields */}
      <div className={`px-4 py-3 space-y-2 border-b border-gray-100 flex flex-col ${isFrom ? 'flex-col-reverse' : ''}`}>

        {/* Static field */}
        <div className="flex items-center gap-3 px-3.5 py-2.5 bg-gray-50 rounded-2xl">
          <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
            {staticDot}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider leading-none mb-[3px]">{staticLabel}</p>
            <p className="text-[13px] font-semibold text-gray-500 truncate leading-tight">{staticValue}</p>
          </div>
        </div>

        {/* Editable field */}
        <div className="flex items-center gap-3 px-3.5 py-2.5 bg-gray-50 rounded-2xl border-2 border-primary-200">
          <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
            {editDot}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-semibold text-primary-600 uppercase tracking-wider leading-none mb-[3px]">{editLabel}</p>
            <input
              ref={inputRef}
              type="text"
              placeholder={placeholder}
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full text-[13px] font-semibold text-gray-900 placeholder-gray-400 bg-transparent outline-none leading-tight"
            />
          </div>
          {query && (
            <button
              onClick={() => setQuery('')}
              className="shrink-0 w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-bold"
            >×</button>
          )}
        </div>
      </div>

      {/* Results list */}
      <div className="flex-1 overflow-y-auto">
        <p className="px-4 pt-4 pb-2 text-[10px] font-bold text-gray-400 uppercase tracking-[0.14em]">
          {query.trim() ? 'Results' : 'Popular spots'}
        </p>

        {results.length === 0 && (
          <p className="px-4 py-8 text-center text-[13px] text-gray-400 font-medium">No spots found</p>
        )}

        {results.map((spot) => (
          <button
            key={spot}
            onClick={() => onClose(spot)}
            className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left border-b border-gray-50"
          >
            <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
              <MapPin size={14} className="text-gray-500" />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-gray-900 leading-tight">{spot}</p>
              <p className="text-[11px] text-gray-400 font-medium">Dhaka</p>
            </div>
            <MagnifyingGlass size={13} className="text-gray-300 ml-auto shrink-0" />
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Route map (fare modal only) ──────────────────────────────────────────────
function RouteMapView({ fromCoords, toCoords }) {
  const containerRef = useRef(null)
  const mapRef       = useRef(null)

  useEffect(() => {
    if (mapRef.current) return

    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
    })

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      { subdomains: 'abcd', maxZoom: 19 },
    ).addTo(map)

    // Zoom top-right so it clears the bottom info panel
    L.control.zoom({ position: 'topright' }).addTo(map)

    L.marker([fromCoords.lat, fromCoords.lng], { icon: PIN_ICON }).addTo(map)
    L.marker([toCoords.lat,   toCoords.lng],   { icon: TO_PIN_ICON }).addTo(map)

    L.polyline(
      [[fromCoords.lat, fromCoords.lng], [toCoords.lat, toCoords.lng]],
      { color: '#059669', weight: 3, dashArray: '10 7', opacity: 0.8 },
    ).addTo(map)

    map.fitBounds(
      [[fromCoords.lat, fromCoords.lng], [toCoords.lat, toCoords.lng]],
      { padding: [70, 60], maxZoom: 14 },
    )

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null }
  }, [])

  return <div ref={containerRef} className="w-full h-full" />
}

// ── Fare result full-screen modal ────────────────────────────────────────────
function FareModal({ from, to, fromCoords, toCoords, result, activeBanner, onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-white">

      {/* Map — flex-1 fills remaining space */}
      <div className="flex-1 relative">
        <RouteMapView fromCoords={fromCoords} toCoords={toCoords} />
      </div>

      {/* Back button — z-[1001] clears Leaflet's internal z-index of 1000 */}
      <button
        onClick={onClose}
        className="absolute top-12 left-4 z-[1001] w-10 h-10 bg-white rounded-2xl shadow-float flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <ArrowLeft size={18} />
      </button>

      {/* Fare info panel */}
      <div className="bg-white shrink-0 px-5 pt-5 pb-10 border-t border-gray-100">

        {/* From → To pills */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-2xl px-3 py-2.5">
            <div className="relative shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" />
              <span className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-50" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-primary-600 uppercase tracking-widest leading-none mb-0.5">From</p>
              <p className="text-[13px] font-bold text-gray-900 truncate leading-tight">{from}</p>
            </div>
          </div>

          <CaretRight size={14} className="text-gray-300 shrink-0" />

          <div className="flex items-center gap-2 flex-1 min-w-0 bg-gray-50 rounded-2xl px-3 py-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-800 block shrink-0" />
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-0.5">To</p>
              <p className="text-[13px] font-bold text-gray-900 truncate leading-tight">{to}</p>
            </div>
          </div>
        </div>

        {/* Fare */}
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-2">Suggested fare</p>
        <div className="flex items-end gap-3 mb-3">
          <p className="text-[48px] font-extrabold text-gray-900 leading-none tracking-[-2px]">৳{result.min}–{result.max}</p>
          <span className="mb-1 bg-primary-50 border border-primary-100 text-primary-700 text-[11px] font-bold px-2.5 py-1 rounded-full">
            Avg ৳{result.avg}
          </span>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-2 mb-4">
          <span className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
            <Users size={11} /> {result.reports} reports
          </span>
          <span className="text-gray-300">·</span>
          <span className="text-[11px] text-gray-400 font-medium">Last: {result.lastReport}</span>
        </div>

        {/* Condition banner */}
        {activeBanner && (
          <div className={`mb-4 flex items-start gap-2.5 px-3.5 py-3 rounded-2xl border ${activeBanner.bg} ${activeBanner.border}`}>
            <activeBanner.Icon size={14} className={`${activeBanner.icon_color} shrink-0 mt-[1px]`} />
            <p className={`text-[11px] font-semibold leading-snug ${activeBanner.text_color}`}>{activeBanner.text}</p>
          </div>
        )}

        {/* CTA */}
        <Link
          to="/submit"
          className="w-full flex items-center justify-center bg-primary-600 text-white text-[15px] font-bold py-4 rounded-2xl"
        >
          Submit your fare
        </Link>

      </div>
    </div>
  )
}

// ── Home page ───────────────────────────────────────────────────────────────
export default function HomePage() {
  const [destination, setDestination]   = useState('')
  const [result, setResult]             = useState(null)
  const [fromLabel, setFromLabel]       = useState('Mirpur 10, Dhaka')
  const [locating, setLocating]         = useState(false)
  const [mapCoords, setMapCoords]       = useState({ lat: 23.7735, lng: 90.4095 })
  const [toCoords, setToCoords]         = useState(null)
  const [activeFilter, setActiveFilter] = useState(getCurrentTimeFilter)
  const [searchMode, setSearchMode]     = useState(null) // null | 'from' | 'to'
  const [fareModalOpen, setFareModalOpen] = useState(false)
  const [sheetExpanded, setSheetExpanded] = useState(false)
  const [pinMode, setPinMode]           = useState(null)
  const touchStartY = useRef(0)

  function handlePinDrop(lat, lng) {
    if (!pinMode) return
    const area = nearestArea(lat, lng)
    if (pinMode === 'from') {
      setFromLabel(`${area}, Dhaka`)
      setMapCoords({ lat, lng })
    } else {
      const found = DHAKA_AREAS.find(a => a.name === area)
      setDestination(area)
      setToCoords(found ? { lat: found.lat, lng: found.lng } : null)
      setResult({ min: 25, max: 40, avg: 32, reports: 89, lastReport: 'Just now' })
      setFareModalOpen(true)
    }
    setPinMode(null)
  }

  function enterPinMode(mode) {
    setPinMode(mode)
    setSheetExpanded(false)
  }

  const activeBanner = FILTERS.find(f => f.id === activeFilter)?.banner ?? null

  function openSearch(mode) { setSearchMode(mode) }

  function closeSearch(spot) {
    if (!spot) { setSearchMode(null); return }
    if (searchMode === 'from') {
      const found = DHAKA_AREAS.find(a => a.name === spot)
      setFromLabel(`${spot}, Dhaka`)
      if (found) setMapCoords({ lat: found.lat, lng: found.lng })
    } else {
      const found = DHAKA_AREAS.find(a => a.name === spot)
      setDestination(spot)
      setToCoords(found ? { lat: found.lat, lng: found.lng } : null)
      setResult({ min: 25, max: 40, avg: 32, reports: 89, lastReport: '1h ago' })
      setFareModalOpen(true)
    }
    setSearchMode(null)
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

  return (
    <div className="absolute inset-0 flex flex-col">

      {/* Map */}
      <div className="absolute inset-0 z-0">
        <MapView
          lat={mapCoords.lat}
          lng={mapCoords.lng}
          toCoords={toCoords}
          onPinDrop={handlePinDrop}
        />
      </div>

      {/* Top white gradient */}
      <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white via-white/75 to-transparent z-[2] pointer-events-none" />


      {/* ── Search section ── */}
      <div className="relative z-10 px-4 pt-10 space-y-4">

        <div className="flex items-center justify-between">
          <p className="text-[13px] font-semibold text-gray-400 leading-none">{getGreeting()}, Sadbin</p>
          <Link
            to="/submit"
            className="flex items-center gap-1.5 bg-gray-900 text-white text-[12px] font-bold px-3 py-1.5 rounded-full"
          >
            <Plus size={12} weight="bold" />
            Add fare
          </Link>
        </div>

        {/* From — big tappable text row */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b-2 border-gray-900/10">
          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => openSearch('from')}>
            <p className="text-[11px] font-bold text-primary-600 uppercase tracking-widest leading-none mb-2">Currently at</p>
            <p className="text-[34px] font-extrabold text-gray-900 leading-tight truncate tracking-[-0.8px]">
              {fromLabel}
            </p>
          </div>
          <button
            onClick={handleLocate}
            disabled={locating}
            className="shrink-0 w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors"
          >
            {locating
              ? <span className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 border-t-gray-700 animate-spin" />
              : <NavigationArrow size={18} />
            }
          </button>
        </div>

        {/* To — big tappable text row */}
        <div
          onClick={() => openSearch('to')}
          className="flex items-center justify-between gap-4 pb-5 border-b-2 border-gray-900/10 cursor-pointer"
        >
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-2">Heading to</p>
            <p className={`text-[34px] font-extrabold leading-tight truncate tracking-[-0.8px] ${destination ? 'text-gray-900' : 'text-gray-300'}`}>
              {destination || 'Tap to add'}
            </p>
          </div>
          {destination
            ? <button
                onClick={e => { e.stopPropagation(); setDestination(''); setToCoords(null); setResult(null); setFareModalOpen(false) }}
                className="shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold hover:bg-gray-300 transition-colors"
              >×</button>
            : null
          }
        </div>

      </div>

      {/* Scrim — dims map + search when sheet is expanded */}
      {sheetExpanded && (
        <div
          className="absolute inset-0 z-[19] bg-black/30 transition-opacity duration-300"
          onClick={() => setSheetExpanded(false)}
        />
      )}

      {/* ── Bottom sheet ── */}
      <div
        className="absolute left-0 right-0 bottom-0 z-20 flex flex-col bg-white rounded-t-3xl shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
        style={{
          height: '82vh',
          transform: sheetExpanded ? 'translateY(0)' : 'translateY(calc(82vh - 96px))',
        }}
      >
        {/* Arrow handle — tap or swipe to expand/collapse */}
        <div
          className="flex justify-center pt-3 pb-1 cursor-pointer shrink-0"
          onTouchStart={e => { touchStartY.current = e.touches[0].clientY }}
          onTouchEnd={e => {
            const delta = touchStartY.current - e.changedTouches[0].clientY
            if (delta > 50)  setSheetExpanded(true)
            if (delta < -50) setSheetExpanded(false)
          }}
          onClick={() => setSheetExpanded(v => !v)}
        >
          {sheetExpanded
            ? <CaretDown size={20} className="text-gray-400" />
            : <CaretUp   size={20} className="text-gray-400" />
          }
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 pb-3 shrink-0">
          <div>
            <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-[0.14em] leading-none mb-1">Dhaka · Live data</p>
            <p className="text-gray-900 text-[20px] font-bold tracking-[-0.3px]">Popular Routes</p>
          </div>
          <div className="flex items-center gap-1.5 bg-primary-50 border border-primary-100 px-2.5 py-1.5 rounded-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-[11px] font-bold text-primary-700">1.2k reports</span>
          </div>
        </div>

        {/* Time / condition filter chips */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-4 pb-4 shrink-0">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id
            return (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-semibold transition-all ${
                  isActive
                    ? FILTER_ACTIVE_STYLE
                    : 'bg-gray-100 text-gray-500 border-gray-100 hover:bg-gray-200'
                }`}
              >
                <f.Icon size={11} />
                {f.label}
              </button>
            )
          })}
        </div>

        {/* Active filter banner */}
        {activeBanner && (
          <div className={`mx-4 mb-3 flex items-start gap-2.5 px-3.5 py-3 rounded-2xl border shrink-0 ${activeBanner.bg} ${activeBanner.border}`}>
            <activeBanner.Icon size={15} className={`${activeBanner.icon_color} shrink-0 mt-[1px]`} />
            <p className={`text-[12px] font-semibold leading-snug ${activeBanner.text_color}`}>
              {activeBanner.text}
            </p>
          </div>
        )}

        {/* ── Expanded: vertical full list ── */}
        {sheetExpanded && (
          <div className="flex-1 overflow-y-auto pb-8">
            {POPULAR_FARES.map((fare, i) => (
              <button
                key={fare.id}
                onClick={() => {
                  const found = DHAKA_AREAS.find(a => a.name === fare.to)
                  setDestination(fare.to)
                  setToCoords(found ? { lat: found.lat, lng: found.lng } : null)
                  setResult({ min: fare.min, max: fare.max, avg: Math.round((fare.min + fare.max) / 2), reports: fare.reports, lastReport: fare.lastReport })
                  setFareModalOpen(true)
                  setSheetExpanded(false)
                }}
                className={`w-full flex items-center gap-4 px-4 py-4 text-left hover:bg-gray-50 active:bg-gray-100 transition-colors ${i < POPULAR_FARES.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0">
                  <span className="text-xl leading-none">🛺</span>
                </div>

                {/* Route + meta */}
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-bold text-gray-900 leading-tight">
                    {fare.from} → {fare.to}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                      <Clock size={10} /> ~{fare.min_time}m
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                      <Users size={10} /> {fare.reports}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="text-[11px] text-gray-300 font-medium">{fare.lastReport}</span>
                  </div>
                </div>

                {/* Fare */}
                <div className="text-right shrink-0">
                  <p className="text-[22px] font-bold text-gray-900 leading-none tracking-tight">
                    ৳{fare.min}–{fare.max}
                  </p>
                  <p className="text-[10px] text-primary-600 font-semibold mt-0.5">Fare range</p>
                </div>
              </button>
            ))}

            {/* Submit row */}
            <Link
              to="/submit"
              className="w-full flex items-center gap-4 px-4 py-4 bg-primary-50 hover:bg-primary-100 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-primary-600 flex items-center justify-center shrink-0">
                <span className="text-white text-2xl font-bold leading-none">+</span>
              </div>
              <div>
                <p className="text-[14px] font-bold text-primary-700">Submit a Fare</p>
                <p className="text-[11px] text-primary-500 font-medium mt-0.5">Help the community with your ride data</p>
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Pin mode instruction bar */}
      {pinMode && (
        <div className="absolute bottom-24 left-4 right-4 z-30 bg-gray-900 rounded-2xl px-5 py-4 flex items-center justify-between shadow-float">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <MapPin size={16} className="text-white" />
            </div>
            <div>
              <p className="text-[14px] font-bold text-white leading-tight">Tap the map to pin</p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {pinMode === 'from' ? 'Setting your pickup location' : 'Setting your destination'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setPinMode(null)}
            className="text-[12px] font-bold text-gray-400 hover:text-white transition-colors ml-4"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Fare modal */}
      {fareModalOpen && result && toCoords && (
        <FareModal
          from={fromLabel}
          to={destination}
          fromCoords={mapCoords}
          toCoords={toCoords}
          result={result}
          activeBanner={activeBanner}
          onClose={() => setFareModalOpen(false)}
        />
      )}

      {/* Search overlay — mounts on top of everything */}
      {searchMode && (
        <SearchOverlay
          fromLabel={fromLabel}
          toLabel={destination}
          mode={searchMode}
          onClose={closeSearch}
        />
      )}

    </div>
  )
}
