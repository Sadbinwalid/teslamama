# TeslaMama — Product Requirements Document

> Crowd-sourced rickshaw fare calculator for Dhaka, Bangladesh.  
> Branch: `Sadbin/Map` · Last updated: May 2026

---

## 1. Problem Statement

Rickshaw (rishka) fares in Dhaka are fully negotiated — no meter, no standard rate. Passengers have no reference point, leading to overpaying or awkward bargaining, especially for newcomers and daily commuters. TeslaMama solves this with a community-powered fare database that tells you what others paid for the same route.

---

## 2. Core User Journey

```
Open app
→ App detects your location (GPS or manual pin)
→ You tap "Heading to" and pick a destination
→ App shows a suggested fare range (e.g., ৳30–৳45)
→ You negotiate with the driver using this as your reference
→ After the ride, optionally submit the fare you actually paid
→ Your data helps the next person
```

---

## 3. Features Built (Sadbin/Map)

### 3.1 Homepage — Map View
- **Interactive Leaflet map** (CartoDB Positron style — clean, no API key required) as the full-screen base layer
- **Tap-to-pin** on the map: drops a custom green SVG pin and reverse-geocodes to the nearest named area (18 Dhaka zones covered)
- **GPS fly-to**: tapping the locate button animates the map to your actual position
- **White gradient overlay** at the top for legibility of the search section over the map
- **Zoom controls** positioned bottom-right, away from the UI

### 3.2 Personalized Greeting
- Time-aware greeting: *Good morning / Good afternoon / Good evening / Good night, Sadbin*
- Sits above the location inputs as a light, welcoming header

### 3.3 Editorial Location Input
- No input card — two large, bold tappable text rows replace the traditional form
- **"Currently at"** row: shows GPS-resolved area name at 34px extrabold; GPS button on the right
- **"Heading to"** row: placeholder *"Tap to add"* at 34px extrabold; tapping opens the search overlay
- Each row separated by a thin underline — feels like a statement, not a form

### 3.4 Full-Screen Search Overlay
- Tapping "Heading to" opens a full-screen overlay (z-50, white background)
- Shows the current "from" location as a static reference at the top
- Auto-focused search input filters 16 popular Dhaka spots in real time
- Selecting a spot sets the destination and shows a fare result card
- Back arrow dismisses without changing the destination

### 3.5 Fare Result Card
- Appears below the input rows after a destination is selected
- Shows: fare range (৳min–max), average fare, report count, last report time
- "Submit yours" shortcut links directly to the Submit page

### 3.6 Bottom Sheet — Popular Routes
- Swipeable bottom sheet (82vh, `cubic-bezier` spring animation)
- Collapsed peek height: 96px — shows the header and a hint of routes
- Expand/collapse via tap or swipe gesture (50px threshold)
- Dark scrim behind the sheet when expanded
- **Time/condition filter chips** live inside the sheet: Now, Morning Rush, Evening Rush, Late Night, Rainy Day — black when active, gray when inactive
- **Surge banner** appears when a non-standard condition is selected (e.g., *"Morning rush · Expect fares 20–30% higher"*)
- 6 popular routes shown with: fare range, estimated time, report count, last report age
- "Submit a Fare" row at the bottom of the expanded list

### 3.7 Pin Mode
- Tapping the GPS button on the "Currently at" row enters pin mode for the from-location
- Bottom sheet collapses to expose the full map
- Dark instruction bar at the bottom: *"Tap the map to pin / Setting your pickup location"*
- Map tap drops the pin and resolves to the nearest area — exits pin mode automatically
- Cancel button dismisses without changes

### 3.8 Quick Add Fare
- **"+ Add fare" pill** in the top-right of the header row, always visible
- One tap routes to the Submit Fare page — fastest path to contributing data

### 3.9 Submit Fare Page
- Simple form: From, To, Fare (৳)
- Inline validation with error messages
- Success state with a summary card and "Submit another" option

### 3.10 Design System
| Token | Value |
|-------|-------|
| Font | Plus Jakarta Sans (Google Fonts) |
| Icon library | Phosphor Icons (`@phosphor-icons/react`) |
| Map tiles | CartoDB Positron (free, no key) |
| Primary color | Emerald (`#059669`) |
| Border radius | 4px base, up to `rounded-3xl` for cards |
| Shadows | `shadow-float` (32px spread), `shadow-card` |

---

## 4. Functional Requirements

| ID | Feature | Status |
|----|---------|--------|
| F1 | Route fare lookup (origin → destination) | Done (mock data) |
| F2 | Fare submission form | Done |
| F3 | GPS location detection | Done |
| F4 | Manual map pin for location | Done |
| F5 | Popular routes list | Done (mock data) |
| F6 | Time-of-day fare context | Done (UI layer) |
| F7 | Real fare data backend | Pending |
| F8 | Fare averaging / outlier filtering | Pending |
| F9 | Fare prediction for sparse routes | Pending |
| F10 | User accounts / submission history | Pending |

---

## 5. Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router DOM |
| Maps | Leaflet.js + CartoDB Positron tiles |
| Icons | Phosphor Icons |
| Font | Plus Jakarta Sans |
| Backend | TBD |
| Database | TBD |

---

## 6. Test Plan

### 6.1 Location & Map
| # | Test | Expected |
|---|------|----------|
| T1 | Tap GPS button | Map flies to current position; "Currently at" updates to nearest area |
| T2 | Tap map while NOT in pin mode | Nothing changes (pin mode must be explicitly entered) |
| T3 | GPS permission denied | Spinner stops; label unchanged; no crash |
| T4 | GPS timeout (8s) | Graceful fail; spinner stops |
| T5 | Tap on map in a mapped area | Nearest area name appears in "Currently at" |
| T6 | Tap on map edge / outside Dhaka | Snaps to closest known area — no empty label |

### 6.2 Search & Destination
| # | Test | Expected |
|---|------|----------|
| T7 | Tap "Heading to" row | Search overlay opens; input auto-focused |
| T8 | Type partial area name | Results filter in real time |
| T9 | Type unmatched string | "No spots found" empty state |
| T10 | Select a destination | Overlay closes; destination set; fare result card appears |
| T11 | Tap back/cancel in overlay | Overlay closes; destination unchanged |
| T12 | Tap × on filled destination | Destination clears; fare result card disappears |

### 6.3 Bottom Sheet
| # | Test | Expected |
|---|------|----------|
| T13 | Swipe up on sheet | Sheet expands to full height |
| T14 | Swipe down on sheet | Sheet collapses to peek |
| T15 | Tap the sheet handle | Toggles expand/collapse |
| T16 | Tap scrim while expanded | Sheet collapses |
| T17 | Tap a route in expanded sheet | Destination set; sheet collapses; fare result appears |
| T18 | Tap filter chip (e.g., Morning Rush) | Chip turns black; surge banner appears |
| T19 | Tap active chip again | Chip goes back to inactive gray; banner disappears |

### 6.4 Submit Fare
| # | Test | Expected |
|---|------|----------|
| T20 | Submit empty form | All three fields show error messages |
| T21 | Submit fare = 0 | Fare field shows "must be greater than ৳0" |
| T22 | Submit valid form | Success card shown with submitted values |
| T23 | Tap "Submit another" | Form resets to empty state |
| T24 | "Add fare" button on homepage | Navigates to Submit Fare page |

### 6.5 Visual / UX
| # | Test | Expected |
|---|------|----------|
| T25 | Open at 8am | Greeting reads "Good morning, Sadbin" |
| T26 | Open at 3pm | Greeting reads "Good afternoon, Sadbin" |
| T27 | Open at 8pm | Greeting reads "Good evening, Sadbin" |
| T28 | Open at midnight | Greeting reads "Good night, Sadbin" |
| T29 | Map gradient legibility | "Currently at" and "Heading to" text readable over any map tile |
| T30 | Bottom nav tabs | Home, Submit, Profile pages all navigate correctly |

---

## 7. Out of Scope (v1)

- Real-time driver tracking or navigation turn-by-turn
- In-app payment or booking
- Driver-side registration or ratings
- Push notifications
- Bengali (বাংলা) language UI
- Surge/dynamic pricing engine

---

## 8. Success Metrics

| Metric | Target (30 days post-launch) |
|--------|------------------------------|
| Fare submissions | 500+ |
| Unique routes covered | 50+ origin-destination pairs |
| DAU/MAU ratio | > 20% |
| Crash-free sessions | > 99% |
| GPS locate success rate | > 90% |
