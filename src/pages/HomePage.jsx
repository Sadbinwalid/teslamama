import { useState, useRef, useEffect, useMemo } from 'react'
import {
  NavigationArrow, ArrowLeft, ArrowsDownUp,
  Users, Lightning, Moon, CloudRain, Sun, MapPin, MagnifyingGlass,
} from '@phosphor-icons/react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { GestureHandling } from 'leaflet-gesture-handling'
import 'leaflet-gesture-handling/dist/leaflet-gesture-handling.css'

L.Map.addInitHook('addHandler', 'gestureHandling', GestureHandling)

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_KEY

const DHAKA_AREAS = [
  // ── Mirpur ──────────────────────────────────────────────────────────────────
  { name: 'Mirpur 1',           lat: 23.7926, lng: 90.3582 },
  { name: 'Mirpur 2',           lat: 23.8040, lng: 90.3666 },
  { name: 'Mirpur 6',           lat: 23.8095, lng: 90.3640 },
  { name: 'Mirpur 7',           lat: 23.8110, lng: 90.3612 },
  { name: 'Mirpur 10',          lat: 23.8223, lng: 90.3654 },
  { name: 'Mirpur 11',          lat: 23.8338, lng: 90.3684 },
  { name: 'Mirpur 12',          lat: 23.8430, lng: 90.3700 },
  { name: 'Mirpur 13',          lat: 23.8490, lng: 90.3725 },
  { name: 'Mirpur 14',          lat: 23.8558, lng: 90.3745 },
  { name: 'Pallabi',            lat: 23.8322, lng: 90.3732 },
  { name: 'Kafrul',             lat: 23.8000, lng: 90.3705 },
  { name: 'Shewrapara',         lat: 23.8132, lng: 90.3695 },
  { name: 'Kazipara',           lat: 23.8160, lng: 90.3705 },
  { name: 'Darussalam',         lat: 23.8168, lng: 90.3638 },
  { name: 'Pirerbag',           lat: 23.8052, lng: 90.3572 },
  { name: 'Tolarbag',           lat: 23.8060, lng: 90.3625 },
  { name: 'Kalshi',             lat: 23.8280, lng: 90.3715 },
  { name: 'Rupnagar',           lat: 23.8400, lng: 90.3760 },
  { name: 'Matikata',           lat: 23.8650, lng: 90.3752 },
  { name: 'Mirpur DOHS',        lat: 23.8110, lng: 90.3808 },
  { name: 'ECB Chattar',        lat: 23.8198, lng: 90.3770 },

  // ── Uttara & Airport ────────────────────────────────────────────────────────
  { name: 'Uttara',             lat: 23.8759, lng: 90.3795 },
  { name: 'Uttara Sector 7',    lat: 23.8630, lng: 90.3802 },
  { name: 'Uttara Sector 11',   lat: 23.8720, lng: 90.3862 },
  { name: 'Abdullahpur',        lat: 23.8875, lng: 90.3792 },
  { name: 'Diabari',            lat: 23.8920, lng: 90.3752 },
  { name: 'Ashkona',            lat: 23.8558, lng: 90.3800 },
  { name: 'Nikunja',            lat: 23.8480, lng: 90.4082 },
  { name: 'Khilkhet',           lat: 23.8370, lng: 90.4172 },
  { name: 'Airport',            lat: 23.8433, lng: 90.3978 },
  { name: 'Cantonment',         lat: 23.8200, lng: 90.3892 },

  // ── Gulshan / Banani / Baridhara ────────────────────────────────────────────
  { name: 'Gulshan 1',          lat: 23.7805, lng: 90.4148 },
  { name: 'Gulshan 2',          lat: 23.7925, lng: 90.4148 },
  { name: 'Banani',             lat: 23.7937, lng: 90.4036 },
  { name: 'Banani DOHS',        lat: 23.8000, lng: 90.4052 },
  { name: 'Baridhara',          lat: 23.8008, lng: 90.4266 },
  { name: 'Baridhara DOHS',     lat: 23.8150, lng: 90.4315 },
  { name: 'Bashundhara',        lat: 23.8180, lng: 90.4338 },
  { name: 'Mohakhali DOHS',     lat: 23.7810, lng: 90.4050 },

  // ── Mohakhali / Tejgaon ─────────────────────────────────────────────────────
  { name: 'Mohakhali',          lat: 23.7774, lng: 90.4031 },
  { name: 'Nakhalpara',         lat: 23.7752, lng: 90.3952 },
  { name: 'Tejgaon',            lat: 23.7608, lng: 90.4010 },
  { name: 'Tejgaon Industrial', lat: 23.7680, lng: 90.4055 },
  { name: 'Begunbari',          lat: 23.7700, lng: 90.4102 },
  { name: 'Karwan Bazar',       lat: 23.7514, lng: 90.3933 },

  // ── Farmgate / Bijoy Sarani ─────────────────────────────────────────────────
  { name: 'Farmgate',           lat: 23.7572, lng: 90.3893 },
  { name: 'Bijoy Sarani',       lat: 23.7630, lng: 90.3922 },

  // ── Dhanmondi / Mohammadpur / Shyamoli ─────────────────────────────────────
  { name: 'Dhanmondi',          lat: 23.7461, lng: 90.3742 },
  { name: 'Kalabagan',          lat: 23.7500, lng: 90.3802 },
  { name: 'Lalmatia',           lat: 23.7460, lng: 90.3702 },
  { name: 'New Market',         lat: 23.7440, lng: 90.3808 },
  { name: 'Elephant Road',      lat: 23.7420, lng: 90.3890 },
  { name: 'Jigatola',           lat: 23.7352, lng: 90.3702 },
  { name: 'Hazaribagh',         lat: 23.7260, lng: 90.3702 },
  { name: 'Rayerbazar',         lat: 23.7380, lng: 90.3702 },
  { name: 'Mohammadpur',        lat: 23.7654, lng: 90.3618 },
  { name: 'Shyamoli',           lat: 23.7700, lng: 90.3652 },
  { name: 'Shamoli',            lat: 23.7728, lng: 90.3628 },
  { name: 'Adabor',             lat: 23.7700, lng: 90.3552 },
  { name: 'Bosila',             lat: 23.7600, lng: 90.3502 },
  { name: 'Ring Road',          lat: 23.7720, lng: 90.3602 },
  { name: 'Sat Masjid Road',    lat: 23.7530, lng: 90.3718 },

  // ── Shahbagh / Ramna ────────────────────────────────────────────────────────
  { name: 'Shahbagh',           lat: 23.7388, lng: 90.3956 },
  { name: 'Ramna',              lat: 23.7300, lng: 90.4102 },
  { name: 'Segunbagicha',       lat: 23.7362, lng: 90.4102 },
  { name: 'Kakrail',            lat: 23.7400, lng: 90.4102 },
  { name: 'Shantinagar',        lat: 23.7440, lng: 90.4172 },
  { name: 'Nayapaltan',         lat: 23.7350, lng: 90.4192 },
  { name: 'Azimpur',            lat: 23.7262, lng: 90.3902 },

  // ── Motijheel / Paltan / CBD ────────────────────────────────────────────────
  { name: 'Motijheel',          lat: 23.7337, lng: 90.4170 },
  { name: 'Paltan',             lat: 23.7340, lng: 90.4185 },
  { name: 'Dilkusha',           lat: 23.7318, lng: 90.4192 },
  { name: 'Arambagh',           lat: 23.7262, lng: 90.4172 },
  { name: 'Fakirapool',         lat: 23.7280, lng: 90.4202 },

  // ── Old Dhaka ───────────────────────────────────────────────────────────────
  { name: 'Old Dhaka',          lat: 23.7104, lng: 90.4074 },
  { name: 'Sadarghat',          lat: 23.7080, lng: 90.4093 },
  { name: 'Lalbagh',            lat: 23.7182, lng: 90.3940 },
  { name: 'Chawkbazar',         lat: 23.7202, lng: 90.4012 },
  { name: 'Wari',               lat: 23.7210, lng: 90.4172 },
  { name: 'Nawabpur',           lat: 23.7202, lng: 90.4092 },
  { name: 'Sutrapur',           lat: 23.7102, lng: 90.4132 },
  { name: 'Bangshal',           lat: 23.7202, lng: 90.3972 },
  { name: 'Islampur',           lat: 23.7182, lng: 90.4032 },
  { name: 'Bakshi Bazar',       lat: 23.7212, lng: 90.3962 },
  { name: 'Nayabazar',          lat: 23.7222, lng: 90.4012 },
  { name: 'Kamrangirchar',      lat: 23.7102, lng: 90.3852 },
  { name: 'Farashganj',         lat: 23.7072, lng: 90.4122 },
  { name: 'Postogola',          lat: 23.7002, lng: 90.4302 },

  // ── East Dhaka ──────────────────────────────────────────────────────────────
  { name: 'Rampura',            lat: 23.7629, lng: 90.4316 },
  { name: 'Badda',              lat: 23.7783, lng: 90.4265 },
  { name: 'Merul Badda',        lat: 23.7752, lng: 90.4282 },
  { name: 'Aftabnagar',         lat: 23.7800, lng: 90.4350 },
  { name: 'Malibagh',           lat: 23.7502, lng: 90.4202 },
  { name: 'Mouchak',            lat: 23.7552, lng: 90.4232 },
  { name: 'Khilgaon',           lat: 23.7472, lng: 90.4292 },
  { name: 'Rajarbagh',          lat: 23.7382, lng: 90.4302 },
  { name: 'Mugda',              lat: 23.7432, lng: 90.4362 },
  { name: 'Basabo',             lat: 23.7402, lng: 90.4422 },
  { name: 'Matuail',            lat: 23.7302, lng: 90.4502 },
  { name: 'Demra',              lat: 23.7202, lng: 90.4602 },
  { name: 'Shampur',            lat: 23.7252, lng: 90.4482 },
  { name: 'Jatrabari',          lat: 23.7112, lng: 90.4392 },
  { name: 'Shyampur',           lat: 23.7052, lng: 90.4252 },
  { name: 'Kadamtali',          lat: 23.7102, lng: 90.4202 },

  // ── South / Keraniganj ──────────────────────────────────────────────────────
  { name: 'Keraniganj',         lat: 23.6902, lng: 90.3832 },
]

function nearestArea(lat, lng) {
  let best = DHAKA_AREAS[0]
  let bestDist = Infinity
  for (const area of DHAKA_AREAS) {
    const d = haversineKm({ lat, lng }, area)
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


const ALL_SPOTS = DHAKA_AREAS.map(a => a.name)

// ── Multi-modal routing ─────────────────────────────────────────────────────
function haversineKm(a, b) {
  const R = 6371
  const dLat = (b.lat - a.lat) * Math.PI / 180
  const dLng = (b.lng - a.lng) * Math.PI / 180
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.asin(Math.sqrt(h))
}

const MODE_ICONS  = { rickshaw: '🛺' }
const MODE_LABELS = { rickshaw: 'Rickshaw' }

// Known zone boundaries — rickshaws often won't cross these without a change
const ZONE_BOUNDARIES = [
  { name: 'Mirpur 10',    lat: 23.8223, lng: 90.3654 }, // Mirpur boundary
  { name: 'Farmgate',     lat: 23.7572, lng: 90.3893 }, // Farmgate junction
  { name: 'Shahbagh',     lat: 23.7388, lng: 90.3956 }, // Shahbagh junction
  { name: 'Gulshan 1',    lat: 23.7805, lng: 90.4148 }, // Gulshan boundary
  { name: 'Mohakhali',    lat: 23.7774, lng: 90.4031 }, // Mohakhali junction
]

function nearestBoundary(coords) {
  let best = ZONE_BOUNDARIES[0], bestDist = Infinity
  for (const b of ZONE_BOUNDARIES) {
    const d = haversineKm(coords, b)
    if (d < bestDist) { bestDist = d; best = b }
  }
  return { boundary: best, dist: bestDist }
}

function rickshawFare(km) {
  if (km < 1)   return { min: 15, max: 20 }
  if (km < 2)   return { min: 20, max: 30 }
  if (km < 3.5) return { min: 30, max: 50 }
  if (km < 5)   return { min: 50, max: 70 }
  return               { min: 70, max: 100 }
}

// fromCoords / toCoords are actual lat/lng — more accurate than area centres
function computeRoute(fromName, toName, fromCoords, toCoords) {
  const fromArea = DHAKA_AREAS.find(a => a.name === fromName) || DHAKA_AREAS[0]
  const toArea   = DHAKA_AREAS.find(a => a.name === toName)   || DHAKA_AREAS[0]
  const from     = fromCoords || fromArea
  const to       = toCoords   || toArea
  const totalKm  = haversineKm(from, to)

  if (totalKm < 3.5) {
    const fare = rickshawFare(totalKm)
    return { legs: [{ mode: 'rickshaw', from: fromName, to: toName, fare }], total: fare, reports: 74, lastReport: '2h ago' }
  }

  const { boundary, dist: fromBoundaryKm } = nearestBoundary(from)
  const toBoundaryKm = haversineKm(to, boundary)
  const boundaryIsEnRoute = (
    boundary.name !== fromName &&
    boundary.name !== toName &&
    fromBoundaryKm < totalKm * 0.75 &&
    toBoundaryKm   < totalKm * 0.75
  )

  if (boundaryIsEnRoute) {
    const leg1 = rickshawFare(fromBoundaryKm)
    const leg2 = rickshawFare(toBoundaryKm)
    const total = { min: leg1.min + leg2.min, max: leg1.max + leg2.max }
    return {
      legs: [
        { mode: 'rickshaw', from: fromName,      to: boundary.name, fare: leg1 },
        { mode: 'rickshaw', from: boundary.name, to: toName,        fare: leg2 },
      ],
      total, reports: 89, lastReport: '1h ago',
    }
  }

  const fare = rickshawFare(totalKm)
  return { legs: [{ mode: 'rickshaw', from: fromName, to: toName, fare }], total: fare, reports: 53, lastReport: '3h ago' }
}

// Passes actual coords to first and last segment for accurate distance
function computeFullRoute(fromName, stops, toName, fromCoords, toCoords) {
  const points = [fromName, ...stops, toName]
  const segments = []
  for (let i = 0; i < points.length - 1; i++) {
    const isFirst = i === 0
    const isLast  = i === points.length - 2
    const seg = computeRoute(
      points[i], points[i + 1],
      isFirst ? fromCoords : null,
      isLast  ? toCoords   : null,
    )
    segments.push({ legs: seg.legs, stopAfter: i < points.length - 2 ? points[i + 1] : null })
  }
  const allLegs = segments.flatMap(s => s.legs)
  const total   = { min: allLegs.reduce((s,l)=>s+l.fare.min,0), max: allLegs.reduce((s,l)=>s+l.fare.max,0) }
  return { segments, total, reports: 89, lastReport: '1h ago' }
}

// Generate alternative routes via different zone boundaries
function computeRouteAlts(fromName, stops, toName, fromCoords, toCoords) {
  const fromArea = DHAKA_AREAS.find(a => a.name === fromName) || DHAKA_AREAS[0]
  const toArea   = DHAKA_AREAS.find(a => a.name === toName)   || DHAKA_AREAS[0]
  const from     = fromCoords || fromArea
  const to       = toCoords   || toArea
  const directKm = haversineKm(from, to)

  const baseRoute = computeFullRoute(fromName, stops, toName, fromCoords, toCoords)
  const alts = [{ id: 'auto', label: 'Recommended', ...baseRoute }]

  if (directKm > 3 && stops.length === 0) {
    const naturalKey = baseRoute.segments.flatMap(s => s.legs).map(l => `${l.from}→${l.to}`).join('|')

    for (const boundary of ZONE_BOUNDARIES) {
      if (boundary.name === fromName || boundary.name === toName) continue
      const d1 = haversineKm(from, boundary)
      const d2 = haversineKm(boundary, to)
      if (d1 + d2 > directKm * 1.3) continue

      const fare1  = rickshawFare(d1)
      const fare2  = rickshawFare(d2)
      const total  = { min: fare1.min + fare2.min, max: fare1.max + fare2.max }
      const altResult = {
        segments: [
          { legs: [{ mode: 'rickshaw', from: fromName,      to: boundary.name, fare: fare1 }], stopAfter: null },
          { legs: [{ mode: 'rickshaw', from: boundary.name, to: toName,        fare: fare2 }], stopAfter: null },
        ],
        total, reports: 0, lastReport: null,
      }
      const altKey = `${fromName}→${boundary.name}|${boundary.name}→${toName}`
      if (altKey !== naturalKey) alts.push({ id: boundary.name, label: `Via ${boundary.name}`, ...altResult })
    }
  }

  const seen = new Set()
  return alts.filter(alt => {
    const key = alt.segments.flatMap(s => s.legs).map(l => `${l.from}→${l.to}`).join('|')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// ── Nominatim reverse geocoding ─────────────────────────────────────────────
async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en&zoom=16`,
      { headers: { 'User-Agent': 'teslamama/1.0 (dhaka-rickshaw-fare-app)' } },
    )
    if (!res.ok) return null
    const { address } = await res.json()
    if (!address) return null
    return address.neighbourhood || address.suburb || address.quarter || address.city_district || address.road || null
  } catch {
    return null
  }
}

// Match a Nominatim name to the nearest DHAKA_AREAS entry (fuzzy)
function resolveArea(nomName, lat, lng) {
  const fallback = nearestArea(lat, lng)
  if (!nomName) return { name: fallback, label: `${fallback}, Dhaka` }
  const lower = nomName.toLowerCase()
  const matched = DHAKA_AREAS.find(a => {
    const al = a.name.toLowerCase()
    return al === lower || al.includes(lower) || lower.includes(al)
  })
  return { name: matched?.name ?? fallback, label: `${nomName}, Dhaka` }
}

// Flattens route segments into ordered {name,lat,lng,type} waypoints for the map
function buildRouteWaypoints(result) {
  const allLegs = result.segments.flatMap(s => s.legs)
  const names = []
  for (const leg of allLegs) {
    if (!names.length) names.push(leg.from)
    if (names[names.length - 1] !== leg.to) names.push(leg.to)
  }
  return names.map((name, i) => {
    const area = DHAKA_AREAS.find(a => a.name === name)
    if (!area) return null
    return { name, lat: area.lat, lng: area.lng, type: i === 0 ? 'from' : i === names.length - 1 ? 'to' : 'boundary' }
  }).filter(Boolean)
}

// ── Leaflet map icons ───────────────────────────────────────────────────────
const PIN_ICON = L.divIcon({
  className: '',
  iconAnchor: [13, 34],
  html: `<div style="filter:drop-shadow(0 3px 8px rgba(5,150,105,0.4))">
    <svg viewBox="0 0 26 34" width="26" height="34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <path d="M13 1C6.373 1 1 6.373 1 13C1 21.5 13 33 13 33S25 21.5 25 13C25 6.373 19.627 1 13 1Z" fill="url(#pg)" stroke="white" stroke-width="1.2"/>
      <circle cx="13" cy="12" r="5" fill="white" opacity="0.95"/>
      <circle cx="13" cy="12" r="2.5" fill="#059669"/>
    </svg>
  </div>`,
})

const TO_PIN_ICON = L.divIcon({
  className: '',
  iconAnchor: [13, 34],
  html: `<div style="filter:drop-shadow(0 3px 8px rgba(17,24,39,0.32))">
    <svg viewBox="0 0 26 34" width="26" height="34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#374151"/>
          <stop offset="100%" stop-color="#111827"/>
        </linearGradient>
      </defs>
      <path d="M13 1C6.373 1 1 6.373 1 13C1 21.5 13 33 13 33S25 21.5 25 13C25 6.373 19.627 1 13 1Z" fill="url(#tg)" stroke="rgba(255,255,255,0.12)" stroke-width="1.2"/>
      <circle cx="13" cy="12" r="5" fill="white" opacity="0.9"/>
      <circle cx="13" cy="12" r="2.5" fill="#111827"/>
    </svg>
  </div>`,
})

function makeBoundaryIcon(name) {
  return L.divIcon({
    className: '',
    iconAnchor: [10, 10],
    html: `<div style="display:flex;align-items:center;gap:5px">
      <div style="width:20px;height:20px;border-radius:50%;background:#f59e0b;border:2.5px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.28);flex-shrink:0"></div>
      <div style="background:white;border-radius:7px;padding:2px 7px;font-size:10.5px;font-weight:700;color:#92400e;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.12);border:1px solid #fde68a;line-height:1.4">${name}</div>
    </div>`,
  })
}

function MapView({ lat, lng, routeWaypoints, altRouteWaypoints, onSelectAlt, onPinDrop, onCenterChange, hideFromMarker }) {
  const containerRef      = useRef(null)
  const mapRef            = useRef(null)
  const fromMarkerRef     = useRef(null)
  const routeLayersRef    = useRef([])
  const pinDropRef        = useRef(onPinDrop)
  const onCenterChangeRef = useRef(onCenterChange)
  const onSelectAltRef    = useRef(onSelectAlt)

  useEffect(() => { pinDropRef.current = onPinDrop }, [onPinDrop])
  useEffect(() => { onCenterChangeRef.current = onCenterChange }, [onCenterChange])
  useEffect(() => { onSelectAltRef.current = onSelectAlt }, [onSelectAlt])

  // Show/hide from marker when hideFromMarker changes
  useEffect(() => {
    if (!fromMarkerRef.current) return
    const el = fromMarkerRef.current.getElement()
    if (el) el.style.opacity = hideFromMarker ? '0' : '1'
  }, [hideFromMarker])

  // Init map once
  useEffect(() => {
    if (mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [lat, lng],
      zoom: 12,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
      gestureHandling: true,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
    })

    if (MAPTILER_KEY) {
      L.tileLayer(
        `https://api.maptiler.com/maps/basic-v2/{z}/{x}/{y}.png?key=${MAPTILER_KEY}`,
        { maxZoom: 20, tileSize: 256, attribution: '© <a href="https://www.maptiler.com">MapTiler</a> © <a href="https://www.openstreetmap.org">OpenStreetMap</a>' },
      ).addTo(map)
    } else {
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        { subdomains: 'abcd', maxZoom: 19 },
      ).addTo(map)
    }

    fromMarkerRef.current = L.marker([lat, lng], { icon: PIN_ICON }).addTo(map)

    map.on('click', (e) => {
      const { lat: clat, lng: clng } = e.latlng
      pinDropRef.current?.(clat, clng)
    })

    map.on('move', () => {
      const c = map.getCenter()
      onCenterChangeRef.current?.(c.lat, c.lng)
    })

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null; fromMarkerRef.current = null; routeLayersRef.current = [] }
  }, [])

  // Move from-marker when GPS / from-location changes
  useEffect(() => {
    if (!mapRef.current) return
    mapRef.current.flyTo([lat, lng], Math.max(mapRef.current.getZoom(), 14), { duration: 1 })
    fromMarkerRef.current?.setLatLng([lat, lng])
  }, [lat, lng])

  // Draw route whenever waypoints change
  useEffect(() => {
    if (!mapRef.current) return

    // Clear previous route layers
    routeLayersRef.current.forEach(l => l.remove())
    routeLayersRef.current = []

    if (!routeWaypoints || routeWaypoints.length < 2) return

    const map = mapRef.current

    // Alt route dashed lines (drawn first so they appear underneath)
    if (altRouteWaypoints) {
      altRouteWaypoints.forEach((wps, i) => {
        if (!wps || wps.length < 2) return
        const altLine = L.polyline(
          wps.map(wp => [wp.lat, wp.lng]),
          { color: '#9ca3af', weight: 3, opacity: 0.5, dashArray: '7 6' },
        ).addTo(map)
        altLine.on('click', (e) => {
          L.DomEvent.stopPropagation(e)
          onSelectAltRef.current?.(i)
        })
        routeLayersRef.current.push(altLine)
      })
    }

    // Destination marker
    const last = routeWaypoints[routeWaypoints.length - 1]
    const toMarker = L.marker([last.lat, last.lng], { icon: TO_PIN_ICON }).addTo(map)
    routeLayersRef.current.push(toMarker)

    // Boundary / stop markers for intermediate points
    routeWaypoints.slice(1, -1).forEach(wp => {
      const m = L.marker([wp.lat, wp.lng], { icon: makeBoundaryIcon(wp.name) }).addTo(map)
      routeLayersRef.current.push(m)
    })

    // Fit map to all waypoints
    map.fitBounds(routeWaypoints.map(wp => [wp.lat, wp.lng]), {
      paddingTopLeft: [60, 180], paddingBottomRight: [60, 320], maxZoom: 15, animate: true, duration: 0.8,
    })

    // Straight-line placeholder while OSRM loads
    const straightLine = L.polyline(
      routeWaypoints.map(wp => [wp.lat, wp.lng]),
      { color: '#059669', weight: 4, opacity: 0.5, dashArray: '10 8' },
    ).addTo(map)
    routeLayersRef.current.push(straightLine)

    // Fetch road-following route from OSRM
    const coordStr = routeWaypoints.map(wp => `${wp.lng},${wp.lat}`).join(';')
    let cancelled = false
    fetch(`https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=full&geometries=geojson`)
      .then(r => r.json())
      .then(data => {
        if (cancelled || !mapRef.current) return
        straightLine.remove()
        const idx = routeLayersRef.current.indexOf(straightLine)
        if (idx !== -1) routeLayersRef.current.splice(idx, 1)

        const geo = data?.routes?.[0]?.geometry?.coordinates
        const latlngs = geo ? geo.map(([ln, lt]) => [lt, ln]) : routeWaypoints.map(wp => [wp.lat, wp.lng])

        const line = L.polyline(latlngs, {
          color: '#059669', weight: 5, opacity: 0.88, lineCap: 'round', lineJoin: 'round',
        }).addTo(map)
        line.bringToBack()
        routeLayersRef.current.push(line)

        map.fitBounds(line.getBounds(), {
          paddingTopLeft: [60, 180], paddingBottomRight: [60, 320], maxZoom: 15, animate: true, duration: 0.6,
        })
      })
      .catch(() => {})

    return () => { cancelled = true }
  }, [routeWaypoints, altRouteWaypoints])

  return <div ref={containerRef} className="w-full h-full" />
}

// ── Full-screen search overlay ──────────────────────────────────────────────
function SearchOverlay({ fromLabel, toLabel, mode, onClose, onUseGPS, onPickOnMap }) {
  const [query, setQuery]         = useState('')
  const [geoResults, setGeoResults] = useState([])
  const [geoLoading, setGeoLoading] = useState(false)
  const inputRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  // Nominatim forward geocoding — debounced 350ms
  useEffect(() => {
    clearTimeout(timerRef.current)
    const q = query.trim()
    if (q.length < 2) { setGeoResults([]); setGeoLoading(false); return }

    setGeoLoading(true)
    timerRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q + ' Dhaka')}&countrycodes=bd&format=json&accept-language=en&limit=5&addressdetails=1`,
          { headers: { 'User-Agent': 'teslamama/1.0 (dhaka-rickshaw-fare-app)' } },
        )
        if (!res.ok) throw new Error()
        const items = await res.json()
        setGeoResults(items.map(item => {
          const short = item.address.neighbourhood || item.address.suburb || item.address.quarter || item.address.road || item.display_name.split(',')[0].trim()
          const { name, label } = resolveArea(short, parseFloat(item.lat), parseFloat(item.lon))
          return { displayName: short, label, name, lat: parseFloat(item.lat), lng: parseFloat(item.lon) }
        }))
      } catch {
        setGeoResults([])
      } finally {
        setGeoLoading(false)
      }
    }, 350)
    return () => clearTimeout(timerRef.current)
  }, [query])

  const isFrom      = mode === 'from'
  const isStop      = mode === 'stop'
  const title       = isStop ? 'Add a stop' : isFrom ? 'Set pickup' : 'Choose destination'
  const placeholder = isFrom ? 'Search your area…' : 'Where to?'

  const localResults = query.trim()
    ? ALL_SPOTS.filter(s => s.toLowerCase().includes(query.trim().toLowerCase()))
    : ALL_SPOTS

  // Deduplicate — hide geocoded results that are already in local list
  const filteredGeo = geoResults.filter(r => !localResults.includes(r.name))

  return (
    <div className="absolute inset-0 z-50 bg-white flex flex-col">

      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-12 pb-3">
        <button
          onClick={() => onClose(null)}
          className="w-9 h-9 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-600 active:bg-gray-200 transition-colors shrink-0"
        >
          <ArrowLeft size={18} weight="bold" />
        </button>
        <p className="text-[18px] font-bold text-gray-900 tracking-tight">{title}</p>
      </div>

      {/* Route context pill */}
      {!isStop && (
        <div className={`flex flex-col gap-1 px-4 pb-3 ${isFrom ? 'flex-col-reverse' : ''}`}>
          <div className="flex items-center gap-3 px-3.5 py-2.5 bg-gray-50 rounded-2xl">
            <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
              {isFrom
                ? <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-300 block" />
                : <><span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" /><span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-50" /></>
              }
            </div>
            <p className="text-[13px] font-semibold text-gray-400 truncate">
              {isFrom ? (toLabel || 'No destination') : fromLabel}
            </p>
          </div>
        </div>
      )}

      {/* Search input */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="relative w-4 h-4 flex items-center justify-center shrink-0">
            {isFrom
              ? <><span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" /><span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-50" /></>
              : isStop
                ? <span className="w-2.5 h-2.5 rounded-full bg-amber-400 block" />
                : <span className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 block" />
            }
          </div>
          <input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 text-[14px] font-semibold text-gray-900 placeholder-gray-300 bg-transparent outline-none"
          />
          {geoLoading
            ? <span className="w-4 h-4 rounded-full border-2 border-gray-200 border-t-gray-500 animate-spin shrink-0" />
            : query && <button onClick={() => { setQuery(''); setGeoResults([]) }} className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm font-bold shrink-0">×</button>
          }
        </div>
      </div>

      {/* Results list */}
      <div className="flex-1 overflow-y-auto">

        {/* Quick actions — only when query is empty */}
        {!query.trim() && (
          <div className="px-4 pt-1 pb-2 flex flex-col gap-1">
            {mode === 'from' && (
              <button onClick={onUseGPS} className="w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl active:bg-gray-50 transition-colors text-left">
                <div className="w-10 h-10 rounded-2xl bg-primary-500 flex items-center justify-center shrink-0">
                  <NavigationArrow size={16} className="text-white" weight="fill" />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-gray-900">Use my location</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Detect via GPS</p>
                </div>
              </button>
            )}
            <button onClick={onPickOnMap} className="w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl active:bg-gray-50 transition-colors text-left">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-gray-600" weight="duotone" />
              </div>
              <div>
                <p className="text-[14px] font-bold text-gray-900">Pick on map</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Drag the map to place a pin</p>
              </div>
            </button>
          </div>
        )}

        {!query.trim() && <div className="mx-4 h-px bg-gray-100 mb-1" />}

        {/* Local area results */}
        {localResults.length > 0 && (
          <>
            <p className="px-4 pt-3 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              {query.trim() ? `${localResults.length} area${localResults.length !== 1 ? 's' : ''}` : 'All areas'}
            </p>
            {localResults.map(spot => (
              <button
                key={spot}
                onClick={() => onClose({ name: spot, label: `${spot}, Dhaka` })}
                className="w-full flex items-center gap-3 px-4 py-2.5 active:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-gray-400" weight="fill" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold text-gray-900 leading-tight">{spot}</p>
                  <p className="text-[11px] text-gray-400">Dhaka</p>
                </div>
              </button>
            ))}
          </>
        )}

        {/* Nominatim geocoded results */}
        {filteredGeo.length > 0 && (
          <>
            <div className="mx-4 h-px bg-gray-100 my-2" />
            <p className="px-4 pb-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              From map search
            </p>
            {filteredGeo.map((r, i) => (
              <button
                key={i}
                onClick={() => onClose({ name: r.name, label: r.label, coords: { lat: r.lat, lng: r.lng } })}
                className="w-full flex items-center gap-3 px-4 py-2.5 active:bg-gray-50 transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <MagnifyingGlass size={14} className="text-primary-500" weight="bold" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold text-gray-900 leading-tight">{r.displayName}</p>
                  <p className="text-[11px] text-gray-400 truncate">{r.label}</p>
                </div>
              </button>
            ))}
          </>
        )}

        {/* Empty state */}
        {query.trim() && localResults.length === 0 && filteredGeo.length === 0 && !geoLoading && (
          <p className="px-4 py-10 text-center text-[13px] text-gray-400">No results for "{query}"</p>
        )}

        <div className="h-8" />
      </div>
    </div>
  )
}

const LEG_COLORS = [
  { line: '#10b981', bg: '#ecfdf5', border: '#a7f3d0', label: '#065f46' }, // emerald
  { line: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe', label: '#1e40af' }, // blue
  { line: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe', label: '#5b21b6' }, // violet
  { line: '#f97316', bg: '#fff7ed', border: '#fed7aa', label: '#9a3412' }, // orange
]

// ── Fare bottom sheet ────────────────────────────────────────────────────────
function FareCallout({ result, routeAlts, selectedAltIdx, onSelectAlt, activeBanner, onClose, onAddStop, onRemoveStop }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const allLegs  = result.segments.flatMap(s => s.legs)
  const numStops = result.segments.filter(s => s.stopAfter).length
  const multiLeg = allLegs.length > 1
  const routeFrom = result.segments[0].legs[0].from
  const lastSeg   = result.segments[result.segments.length - 1]
  const routeTo   = lastSeg.legs[lastSeg.legs.length - 1].to

  function fmt(fare) {
    return fare.min !== fare.max ? `৳${fare.min}–${fare.max}` : `৳${fare.min}`
  }

  // Build a flat timeline: alternating place nodes and leg rows
  const timeline = []
  let legCount = 0
  result.segments.forEach((seg, si) => {
    seg.legs.forEach((leg, li) => {
      const isVeryFirst = si === 0 && li === 0
      const isVeryLast  = si === result.segments.length - 1 && li === seg.legs.length - 1
      const isUserStop  = !isVeryLast && li === seg.legs.length - 1 && !!seg.stopAfter
      const ci = legCount

      if (isVeryFirst) timeline.push({ kind: 'place', name: leg.from, dot: 'start', colorIdx: ci })

      timeline.push({ kind: 'leg', mode: leg.mode, fare: leg.fare, colorIdx: ci })
      legCount++

      if (isVeryLast) {
        timeline.push({ kind: 'place', name: leg.to, dot: 'end', colorIdx: ci })
      } else if (isUserStop) {
        timeline.push({ kind: 'place', name: leg.to, dot: 'user_stop', segIdx: si, colorIdx: ci })
      } else {
        timeline.push({ kind: 'place', name: leg.to, dot: 'boundary', colorIdx: ci })
      }
    })
  })

  return (
    <div
      className="absolute left-0 right-0 bottom-0 z-40 bg-white rounded-t-4xl shadow-sheet overflow-y-auto"
      style={{ transform: visible ? 'translateY(0)' : 'translateY(110%)', maxHeight: '74vh', transition: 'transform 0.35s cubic-bezier(0.32,0.72,0,1)' }}
    >
      {/* Sticky header: handle + route context */}
      <div className="sticky top-0 bg-white z-10">
        <div className="flex justify-center pt-3 pb-2 cursor-pointer" onClick={onClose}>
          <div className="w-8 h-1 rounded-full bg-gray-200" />
        </div>
        <div className="flex items-center gap-2 px-4 pb-2.5">
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <div className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />
            <p className="text-[12px] font-bold text-gray-500 truncate">{routeFrom}</p>
          </div>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="shrink-0">
            <path d="M1 5h14M10 1l4 4-4 4" stroke="#d1d5db" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="flex items-center gap-1.5 min-w-0 flex-1 justify-end">
            <p className="text-[12px] font-bold text-gray-900 truncate">{routeTo}</p>
            <div className="w-2 h-2 rounded-full bg-gray-800 shrink-0" />
          </div>
        </div>
        <div className="h-px bg-gray-100 mx-4" />
      </div>

      {/* Route alternatives selector */}
      {routeAlts && routeAlts.length > 1 && (
        <div className="flex gap-2 px-4 pt-3 pb-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {routeAlts.map((alt, i) => (
            <button
              key={alt.id}
              onClick={() => onSelectAlt(i)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors ${
                i === selectedAltIdx
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-white text-gray-500 border-gray-200 active:bg-gray-50'
              }`}
            >
              {alt.label}
              <span className={`text-[10px] font-semibold ${i === selectedAltIdx ? 'text-primary-100' : 'text-gray-400'}`}>
                ৳{Math.round((alt.total.min + alt.total.max) / 2)}
              </span>
            </button>
          ))}
        </div>
      )}

      <div className="px-4 pb-8 pt-3">

        {/* Fare hero */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              {numStops > 0 ? `${numStops} stop${numStops > 1 ? 's' : ''} · Rickshaw` : multiLeg ? 'Multi-leg · Rickshaw' : 'Rickshaw fare'}
            </p>
            <div className="flex items-end gap-2">
              <p className="text-[36px] font-black text-gray-900 leading-none tracking-tight">
                {fmt(result.total)}
              </p>
              {!multiLeg && !numStops && (
                <div className="mb-1 bg-primary-50 rounded-full px-2.5 py-0.5 border border-primary-100">
                  <p className="text-[10px] font-bold text-primary-700">avg ৳{Math.round((result.total.min + result.total.max) / 2)}</p>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onAddStop}
            className="shrink-0 flex items-center gap-1 bg-gray-100 text-gray-500 text-[11px] font-semibold px-2.5 py-1.5 rounded-xl active:bg-gray-200 transition-colors mt-1"
          >
            <span className="text-base leading-none font-light">+</span> Stop
          </button>
        </div>

        {/* Route timeline */}
        <div className="mb-4">
          {timeline.map((item, i) => {
            const color = LEG_COLORS[item.colorIdx % LEG_COLORS.length]

            if (item.kind === 'place') {
              const isBoundary = item.dot === 'boundary'
              const isUserStop = item.dot === 'user_stop'

              // Start and end are shown in the header — skip them here
              if (item.dot === 'start' || item.dot === 'end') return null

              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex flex-col items-center shrink-0" style={{ width: 14 }}>
                    {isBoundary && (
                      <div className="w-3 h-3 rounded-full bg-white border-2" style={{ borderColor: color.line }} />
                    )}
                    {isUserStop && (
                      <div className="w-3 h-3 rounded-full" style={{ background: color.line, boxShadow: `0 0 0 3px ${color.bg}` }} />
                    )}
                  </div>

                  {isUserStop ? (
                    <div className="flex-1 flex items-center justify-between rounded-xl px-2.5 py-1.5 my-0.5 border"
                      style={{ background: color.bg, borderColor: color.border }}>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MapPin size={11} style={{ color: color.line }} className="shrink-0" weight="fill" />
                        <p className="text-[11px] font-bold truncate" style={{ color: color.label }}>{item.name}</p>
                      </div>
                      <button
                        onClick={() => onRemoveStop(item.segIdx)}
                        className="w-4 h-4 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ml-2"
                        style={{ background: color.border, color: color.label }}
                      >×</button>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center gap-2 py-1 my-0.5">
                      <p className="text-[12px] font-bold text-gray-700">{item.name}</p>
                      <span className="text-[9px] font-bold rounded-full px-1.5 py-0.5 shrink-0"
                        style={{ color: color.label, background: color.bg, border: `1px solid ${color.border}` }}>
                        change rickshaw
                      </span>
                    </div>
                  )}
                </div>
              )
            }

            // Leg row — colored line + icon
            return (
              <div key={i} className="flex items-stretch gap-3">
                {/* Colored vertical line */}
                <div className="flex justify-center shrink-0" style={{ width: 14 }}>
                  <div className="w-0.5 my-0.5 rounded-full" style={{ background: color.line }} />
                </div>
                {/* Leg detail */}
                <div className="flex items-center gap-2 flex-1 py-1.5">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[13px] leading-none"
                    style={{ background: color.bg, border: `1px solid ${color.border}` }}>
                    {MODE_ICONS[item.mode]}
                  </div>
                  <p className="flex-1 text-[11px] font-semibold" style={{ color: color.label }}>{MODE_LABELS[item.mode]}</p>
                  <p className="text-[12px] font-bold" style={{ color: color.line }}>{fmt(item.fare)}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Total row — only for multi-leg */}
        {(multiLeg || numStops > 0) && (
          <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5 mb-3">
            <p className="text-[11px] font-semibold text-gray-500">Estimated total</p>
            <p className="text-[14px] font-black text-gray-900">{fmt(result.total)}</p>
          </div>
        )}

        {/* Condition banner */}
        {activeBanner && (
          <div className={`flex items-start gap-2.5 px-3 py-3 rounded-xl ${activeBanner.bg} border ${activeBanner.border}`}>
            <activeBanner.Icon size={13} className={`${activeBanner.icon_color} shrink-0 mt-px`} />
            <p className={`text-[11px] font-semibold leading-snug ${activeBanner.text_color}`}>{activeBanner.text}</p>
          </div>
        )}

      </div>
    </div>
  )
}

// ── Home page ───────────────────────────────────────────────────────────────
export default function HomePage() {
  const [destination, setDestination]   = useState('')
  const [routeAlts, setRouteAlts]       = useState([])
  const [selectedAltIdx, setSelectedAltIdx] = useState(0)
  const [fromLabel, setFromLabel]       = useState('Mirpur 10, Dhaka')
  const [fromName, setFromName]         = useState('Mirpur 10')
  const [locating, setLocating]         = useState(false)
  const [mapCoords, setMapCoords]       = useState({ lat: 23.7735, lng: 90.4095 })
  const [activeFilter, setActiveFilter] = useState(getCurrentTimeFilter)
  const [searchMode, setSearchMode]     = useState(null) // null | 'from' | 'to' | 'stop'
  const [calloutOpen, setCalloutOpen]   = useState(false)
  const [waypoints, setWaypoints]       = useState([])
  const [pinMode, setPinMode]           = useState(null) // null | 'from' | 'to'
  const [pinCenter, setPinCenter]       = useState(null) // { lat, lng }
  const [pinLoading, setPinLoading]     = useState(false)
  const [toCoords, setToCoords]         = useState(null) // actual destination lat/lng

  const result = routeAlts[selectedAltIdx] ?? null

  const routeWaypoints = useMemo(() => result ? buildRouteWaypoints(result) : null, [result])

  const altRouteWaypoints = useMemo(() => {
    if (routeAlts.length <= 1) return null
    return routeAlts.map((alt, i) => i === selectedAltIdx ? null : buildRouteWaypoints(alt))
  }, [routeAlts, selectedAltIdx])

  const pinAreaName = pinCenter ? nearestArea(pinCenter.lat, pinCenter.lng) : null

  function openPinMode(mode) {
    setSearchMode(null)
    setPinCenter({ lat: mapCoords.lat, lng: mapCoords.lng })
    setPinMode(mode)
  }

  async function confirmPin() {
    if (!pinCenter) return
    setPinLoading(true)
    try {
      const nomName = await reverseGeocode(pinCenter.lat, pinCenter.lng)
      const { name, label } = resolveArea(nomName, pinCenter.lat, pinCenter.lng)
      if (pinMode === 'from') {
        setFromLabel(label)
        setFromName(name)
        setMapCoords(pinCenter) // keep exact pin position, not area centre
        if (destination) { setRouteAlts(computeRouteAlts(name, waypoints, destination, pinCenter, toCoords)); setSelectedAltIdx(0) }
      } else {
        setDestination(name)
        setToCoords(pinCenter)  // store exact pin position
        setRouteAlts(computeRouteAlts(fromName, waypoints, name, mapCoords, pinCenter))
        setSelectedAltIdx(0)
        setCalloutOpen(true)
      }
      setPinMode(null)
      setPinCenter(null)
    } finally {
      setPinLoading(false)
    }
  }

  function handlePinDrop(lat, lng) {
    const area = nearestArea(lat, lng)
    const dropCoords = { lat, lng }
    setDestination(area)
    setToCoords(dropCoords)
    setRouteAlts(computeRouteAlts(fromName, waypoints, area, mapCoords, dropCoords))
    setSelectedAltIdx(0)
    setCalloutOpen(true)
  }

  const activeBanner = FILTERS.find(f => f.id === activeFilter)?.banner ?? null

  function openSearch(mode) { setSearchMode(mode) }

  function closeSearch(sel) {
    if (!sel) { setSearchMode(null); return }
    const { name, label, coords } = sel
    if (searchMode === 'from') {
      const newMapCoords = coords || DHAKA_AREAS.find(a => a.name === name) || mapCoords
      setFromLabel(label)
      setFromName(name)
      setMapCoords(newMapCoords)
      if (destination) { setRouteAlts(computeRouteAlts(name, waypoints, destination, newMapCoords, toCoords)); setSelectedAltIdx(0) }
    } else if (searchMode === 'stop') {
      const newWaypoints = [...waypoints, name]
      setWaypoints(newWaypoints)
      setRouteAlts(computeRouteAlts(fromName, newWaypoints, destination, mapCoords, toCoords))
      setSelectedAltIdx(0)
    } else {
      // 'to' — never touch mapCoords (that would move the from-marker)
      const newToCoords = coords || null
      setDestination(name)
      setToCoords(newToCoords)
      setRouteAlts(computeRouteAlts(fromName, waypoints, name, mapCoords, newToCoords))
      setSelectedAltIdx(0)
      setCalloutOpen(true)
    }
    setSearchMode(null)
  }

  function removeStop(segIndex) {
    const newWaypoints = waypoints.filter((_, i) => i !== segIndex)
    setWaypoints(newWaypoints)
    setRouteAlts(computeRouteAlts(fromName, newWaypoints, destination, mapCoords, toCoords))
    setSelectedAltIdx(0)
  }

  function handleSwap() {
    if (!destination) return
    const prevFromName  = fromName
    const prevFromLabel = fromLabel
    const prevMapCoords = mapCoords
    const prevToCoords  = toCoords
    // new from = old destination, new from-marker = old toCoords or area centre
    const newMapCoords = prevToCoords || DHAKA_AREAS.find(a => a.name === destination) || mapCoords
    setFromName(destination)
    setFromLabel(`${destination}, Dhaka`)
    setMapCoords(newMapCoords)
    // new to = old from, new toCoords = old mapCoords (actual from position)
    setDestination(prevFromName)
    setToCoords(prevMapCoords)
    if (prevFromName) { setRouteAlts(computeRouteAlts(destination, waypoints, prevFromName, newMapCoords, prevMapCoords)); setSelectedAltIdx(0) }
    else { setRouteAlts([]); setSelectedAltIdx(0); setCalloutOpen(false) }
  }

  function handleLocate() {
    if (!navigator.geolocation) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async ({ coords: gps }) => {
        const newMapCoords = { lat: gps.latitude, lng: gps.longitude }
        const area = nearestArea(gps.latitude, gps.longitude)
        setFromName(area)
        setMapCoords(newMapCoords)
        const nomName = await reverseGeocode(gps.latitude, gps.longitude)
        setFromLabel(nomName ? `${nomName}, Dhaka` : `${area}, Dhaka`)
        if (destination) { setRouteAlts(computeRouteAlts(area, waypoints, destination, newMapCoords, toCoords)); setSelectedAltIdx(0) }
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
          routeWaypoints={pinMode ? null : routeWaypoints}
          altRouteWaypoints={pinMode ? null : altRouteWaypoints}
          onSelectAlt={setSelectedAltIdx}
          onPinDrop={pinMode ? null : handlePinDrop}
          onCenterChange={(lat, lng) => { if (pinMode) setPinCenter({ lat, lng }) }}
          hideFromMarker={pinMode === 'from'}
        />

        {/* Centered draggable pin overlay */}
        {pinMode && (
          <div className="absolute inset-0 pointer-events-none z-10">
            {/* Shadow */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%, 1px)',
              width: 14, height: 5,
              background: 'rgba(0,0,0,0.16)',
              borderRadius: '50%',
              filter: 'blur(2px)',
            }} />

            {/* Pin tip at exact center */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -100%)' }}>
              <svg viewBox="0 0 30 40" width="30" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id={`pmg_${pinMode}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    {pinMode === 'from'
                      ? <><stop offset="0%" stopColor="#34d399"/><stop offset="100%" stopColor="#059669"/></>
                      : <><stop offset="0%" stopColor="#4b5563"/><stop offset="100%" stopColor="#111827"/></>
                    }
                  </linearGradient>
                </defs>
                <path
                  d="M15 1C7.82 1 2 6.82 2 14C2 23.5 15 39 15 39S28 23.5 28 14C28 6.82 22.18 1 15 1Z"
                  fill={`url(#pmg_${pinMode})`}
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="1.2"
                  style={{ filter: `drop-shadow(0 3px 6px ${pinMode === 'from' ? 'rgba(5,150,105,0.4)' : 'rgba(17,24,39,0.35)'})`}}
                />
                <circle cx="15" cy="13" r="6" fill="white" opacity="0.95"/>
                <circle cx="15" cy="13" r="3" fill={pinMode === 'from' ? '#059669' : '#111827'}/>
              </svg>
            </div>

            {/* Area label */}
            {pinAreaName && (
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, 12px)',
                background: 'white',
                borderRadius: 99,
                padding: '3px 12px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
                whiteSpace: 'nowrap',
              }}>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>{pinAreaName}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pin mode confirm card */}
      {pinMode && (
        <div className="absolute bottom-0 left-0 right-0 z-40 px-4 pb-6">
          <div className="bg-white rounded-3xl shadow-sheet border border-gray-100 p-4">
            <div className="flex items-center gap-2 mb-0.5">
              <div className={`w-2 h-2 rounded-full shrink-0 ${pinMode === 'from' ? 'bg-primary-500' : 'bg-gray-800'}`} />
              <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest">
                {pinMode === 'from' ? 'Set pickup at' : 'Set destination at'}
              </p>
            </div>
            <p className="text-[16px] font-bold text-gray-900 mb-3.5 truncate pl-4">
              {pinAreaName || 'Move the map…'}
            </p>
            <button
              onClick={confirmPin}
              disabled={!pinAreaName || pinLoading}
              className="w-full bg-primary-500 text-white rounded-2xl py-3 font-bold text-[14px] active:bg-primary-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {pinLoading
                ? <><span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" /> Looking up address…</>
                : 'Confirm location'
              }
            </button>
            <button
              onClick={() => { setPinMode(null); setPinCenter(null) }}
              className="w-full py-2.5 text-[12px] font-semibold text-gray-400 active:text-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Floating search card */}
      <div className="relative z-10 px-4 pt-11">
        <div className="bg-white rounded-3xl shadow-float border border-gray-100/80 overflow-hidden">

          {/* From */}
          <button
            onClick={() => openSearch('from')}
            className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-gray-50/80 transition-colors"
          >
            <div className="relative flex items-center justify-center shrink-0" style={{ width: 20, height: 20 }}>
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 block relative z-10" />
              <span className="absolute w-2.5 h-2.5 rounded-full bg-primary-400 animate-ping opacity-40" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-0.5">From</p>
              <p className="text-[13.5px] font-semibold text-gray-800 truncate leading-tight">{fromLabel}</p>
            </div>
            <button
              onClick={e => { e.stopPropagation(); handleLocate() }}
              disabled={locating}
              className="shrink-0 w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 active:bg-primary-100 transition-colors"
            >
              {locating
                ? <span className="w-3.5 h-3.5 rounded-full border-2 border-primary-200 border-t-primary-600 animate-spin" />
                : <NavigationArrow size={14} weight="bold" />
              }
            </button>
          </button>

          {/* Connector with swap */}
          <div className="flex items-center px-4 gap-2">
            <div className="shrink-0 flex justify-center" style={{ width: 20 }}>
              <div className="w-px h-3 bg-gray-200 rounded-full" />
            </div>
            <div className="flex-1 h-px bg-gray-100" />
            <button
              onClick={handleSwap}
              disabled={!destination}
              className="shrink-0 w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 active:bg-gray-200 disabled:opacity-30 transition-colors"
            >
              <ArrowsDownUp size={12} weight="bold" />
            </button>
          </div>

          {/* To */}
          <button
            onClick={() => openSearch('to')}
            className="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-gray-50/80 transition-colors"
          >
            <div className="shrink-0 flex items-center justify-center" style={{ width: 20, height: 20 }}>
              <span className={`w-2.5 h-2.5 rounded-full border-2 block transition-colors ${destination ? 'border-gray-700' : 'border-gray-300'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-0.5">To</p>
              <p className={`text-[13.5px] font-semibold truncate leading-tight ${destination ? 'text-gray-800' : 'text-gray-300'}`}>
                {destination || 'Where to?'}
              </p>
            </div>
            {destination ? (
              <button
                onClick={e => { e.stopPropagation(); setDestination(''); setToCoords(null); setRouteAlts([]); setSelectedAltIdx(0); setCalloutOpen(false); setWaypoints([]) }}
                className="shrink-0 w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 active:bg-gray-200 transition-colors text-base font-light"
              >×</button>
            ) : (
              <MagnifyingGlass size={14} className="text-gray-300 shrink-0" />
            )}
          </button>

        </div>
      </div>


      {/* Fare callout — bottom sheet, map stays visible */}
      {calloutOpen && result && (
        <FareCallout
          result={result}
          routeAlts={routeAlts}
          selectedAltIdx={selectedAltIdx}
          onSelectAlt={setSelectedAltIdx}
          activeBanner={activeBanner}
          onClose={() => setCalloutOpen(false)}
          onAddStop={() => openSearch('stop')}
          onRemoveStop={removeStop}
        />
      )}

      {/* Search overlay — mounts on top of everything */}
      {searchMode && (
        <SearchOverlay
          fromLabel={fromLabel}
          toLabel={destination}
          mode={searchMode}
          onClose={closeSearch}
          onUseGPS={() => { setSearchMode(null); handleLocate() }}
          onPickOnMap={() => openPinMode(searchMode === 'from' ? 'from' : 'to')}
        />
      )}

    </div>
  )
}
