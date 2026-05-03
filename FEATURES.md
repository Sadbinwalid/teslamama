# TeslaMama — Feature Spec & Component Information Design

---

## 1. Complete Feature List

### 1.1 Search & Location
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| S1 | Destination search | Text input with autocomplete for destination | Must |
| S2 | Current location auto-fill | Auto-populates "From" field with GPS location | Must |
| S3 | GPS re-center button | Taps device GPS, recenters map, updates "From" | Must |
| S4 | Recent searches | Shows last 5 searched routes when input is focused | Must |
| S5 | Saved places | User saves Home / Work for one-tap access | Should |
| S6 | Landmark-based search | Curated Dhaka landmarks ("Mirpur 10 roundabout", "Bashundhara City gate 2") | Should |
| S7 | Drag-to-pin location | User drags a pin on the map to set an exact location not found by search | Should |
| S8 | Multi-stop fare | Add a stop between From and To — estimates total fare across legs | Could |
| S9 | Bengali voice search | Speak destination in Bengali — converts to text | Could |
| S10 | Photo-to-location | Photograph a street sign or building — app recognizes location | Future |

### 1.2 Map Interaction
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| M1 | Live location dot | Pulsing dot on map showing user's real GPS position | Must |
| M2 | Route preview line | Draws a line between From and To on the map after both are entered | Should |
| M3 | Draggable destination pin | Drop a pin anywhere on the map as destination | Should |
| M4 | Fare zone coloring | Subtle color overlay on map zones (green = cheaper, amber = moderate, red = expensive) | Could |
| M5 | Overcharge alert zones | Community-reported overcharge hotspots marked on map with warning icon | Could |
| M6 | Zoom-to-route | Map auto-zooms and pans to fit the From–To route after fare lookup | Should |
| M7 | Map style toggle | Switch between standard map / satellite / minimal tile for different visibility | Could |

### 1.3 Fare Display & Intelligence
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| F1 | Fare range | Min–max range from community submissions | Must |
| F2 | Average fare | Trimmed mean of all submissions | Must |
| F3 | Fare confidence badge | High / Moderate / Estimated based on report count | Must |
| F4 | Time-of-day hint | Contextual label — "Fares tend to be higher 5–8 PM" | Should |
| F5 | Weather-aware hint | Detects rain via weather API — "Expect ৳10–20 higher during rain" | Should |
| F6 | Fare trend sparkline | 30-day trend line per route — rising / falling / stable | Should |
| F7 | Peak season alert | Eid, Puja, public holidays — "Fares typically 2x this week" | Could |
| F8 | Multi-mode comparison | Show rickshaw vs. CNG vs. Pathao/Shohoz for the same route | Could |
| F9 | Distance & ETA | Estimated distance in km and travel time for the route | Should |

### 1.4 Negotiation Assist
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| N1 | Negotiation script | Bengali phrase suggestions for opening offer and counter-offer | Must |
| N2 | Show Driver Mode | Full-screen display with large Bengali numerals — user flips toward driver | Must |
| N3 | Opening offer suggestion | "Start at ৳25, expect ৳30–40, don't pay above ৳45" | Should |
| N4 | Bargaining tips | Local context tips per route or area | Could |

### 1.5 Community & Safety
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| C1 | Fare submission | User submits actual fare paid after a trip | Must |
| C2 | Overcharge report | User flags if quoted far above the range | Should |
| C3 | Trip share | Generates a WhatsApp/SMS link — "Sadbin is traveling Mirpur 10 → Farmgate, fair fare ৳30–45" | Should |
| C4 | Arrival confirmation | User confirms arrival — if missed, contact is notified | Could |
| C5 | Community tips | Area-specific tips submitted by locals ("Negotiate from the south side at Gulshan 2") | Could |
| C6 | Report count badge | "112 people submitted this route" — builds trust | Must |

### 1.6 Personalization & History
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| P1 | Recent searches | Stored locally, shown in search dropdown | Must |
| P2 | Saved routes | Bookmark a route for one-tap fare check | Should |
| P3 | Travel expense log | Trip history with fares paid — exportable as CSV | Should |
| P4 | Monthly spend summary | Total spent on rickshaws this month | Could |
| P5 | Overpaid alerts | "You paid ৳8 above average on this route" | Could |

### 1.7 Accessibility
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| A1 | Bengali UI | Full Bengali language toggle | Must |
| A2 | Bengali fare readout | Speaks the fare aloud in Bengali — "ত্রিশ থেকে পঁয়তাল্লিশ টাকা" | Should |
| A3 | High contrast mode | For outdoor sunlight readability and visual impairment | Should |
| A4 | Large text mode | Enlarged UI for elderly users | Should |
| A5 | Screen reader support | Proper ARIA labels on all interactive elements | Should |

### 1.8 Offline
| # | Feature | Description | Priority |
|---|---------|-------------|----------|
| O1 | Offline fare lookup | Cached recent route fares available without internet | Should |
| O2 | Offline indicator | Clear label "Showing saved fare — last updated 2 days ago" | Should |

---

## 2. Map Area — Location Search UX

### 2.1 Search Flow (Step by Step)

```
User taps "To" field
  → Recent searches appear (last 5 routes)
  → Saved places appear (Home, Work) if set
  → Popular spots chips appear

User types characters
  → Live autocomplete from:
     1. Curated Dhaka landmark database
     2. OSM / Google Places API
  → Results ranked by proximity to current location

User selects result OR can't find it
  → If result found: pin drops on map, route line draws
  → If not found: "Can't find it? Drop a pin on the map" prompt appears

User drags map to pin exact location
  → Crosshair in center of map
  → Address reverse-geocoded and shown below crosshair
  → "Confirm Location" button locks it in
```

### 2.2 Search Dropdown — Content Structure

```
┌─────────────────────────────────────────┐
│ 📍 Use exact map location               │  ← always first
├─────────────────────────────────────────┤
│ 🕐 RECENT                               │
│    Mirpur 10 → Farmgate     2h ago      │
│    Dhanmondi → Shahbagh     Yesterday   │
├─────────────────────────────────────────┤
│ ⭐ SAVED PLACES                          │
│    🏠 Home   Mirpur 10, Road 5          │
│    💼 Work   Tejgaon, Gulshan Link Rd   │
├─────────────────────────────────────────┤
│ 🔥 POPULAR SPOTS                        │
│    Farmgate   Shahbagh   Gulshan 2      │
│    Banani     Motijheel  Dhanmondi      │
├─────────────────────────────────────────┤
│ SEARCH RESULTS (while typing)           │
│    📌 Farmgate Flyover, Tejgaon         │
│    📌 Farmgate Bus Stand                │
└─────────────────────────────────────────┘
```

### 2.3 Map Interaction States

| State | Map Behavior |
|-------|-------------|
| App opens | Map centered on user GPS location. Pulsing green dot shown. |
| From set | Green dot confirmed as origin marker. |
| To set | Destination red pin drops. Route line animates between the two. Map zooms to fit both. |
| Drag mode | Crosshair appears in center. Map scrolls under it. Address updates in real time. |
| Fare result | Fare zone overlay subtly highlights the route corridor. |
| Overcharge area | Amber warning ring appears around flagged zones. |

---

## 3. Component Information Design

### 3.1 Fare Result Card

Appears below the search card after tapping "Find Fare".

```
┌────────────────────────────────────────────┐
│ SUGGESTED FAIR FARE · Mirpur 10 → Farmgate │  ← route label (small, gray)
│                                            │
│  ৳ 30 – 45                                │  ← hero fare (big, bold)
│                                            │
│  Avg ৳36  ·  112 reports  ·  ~18 min      │  ← meta row
│                                            │
│  ██████████░░░░  High confidence           │  ← confidence bar + label
│                                            │
│  🌧 It's raining — expect ৳10–15 higher   │  ← contextual hint (conditional)
│  ⏰ Evening surge — fares higher 5–8 PM   │  ← time hint (conditional)
│                                            │
├────────────────────────────────────────────┤
│  Negotiation guide                    ›    │  ← expandable
│  "ত্রিশ টাকায় যাবেন?"                      │
│  Start at ৳30 · Don't pay above ৳48      │
├────────────────────────────────────────────┤
│  [  Show Driver  ]   [ Submit Your Fare ]  │  ← action buttons
└────────────────────────────────────────────┘
```

**Fields inside:**
- Route label (From → To)
- Fare range — min to max (hero, largest text on card)
- Average fare
- Report count
- Estimated travel time
- Confidence bar (visual progress bar 0–100%)
- Confidence label — High / Moderate / Estimated
- Contextual hint (weather, time-of-day) — conditional, only shown when relevant
- Negotiation guide (collapsible) — Bengali phrase + opening offer + ceiling
- Show Driver Mode button
- Submit Fare CTA

---

### 3.2 Popular Route Card (Horizontal Scroll)

```
┌───────────────────────────┐
│  🛺         ~18 min 🕐    │  ← icon + ETA badge
│                           │
│  Mirpur 10                │  ← from (muted)
│  │                        │  ← connector dot line
│  Farmgate                 │  ← to (bold)
│                           │
│  ──────────────────────   │  ← divider
│  Fare range               │  ← label (tiny, uppercase)
│  ৳ 30–45                  │  ← fare (large, bold, hero)
│                           │
│  ↑ +৳3 this week  · 112  │  ← trend + report count
└───────────────────────────┘
```

**Fields inside:**
- Transport icon (rickshaw)
- Estimated travel time
- From location (muted text)
- Visual connector (dot → line → dot)
- To location (bold text)
- Fare range — hero number
- Fare trend (↑ rising / ↓ falling / → stable + amount)
- Report count

---

### 3.3 Map Pin / Location Marker

**User location pin:**
- Pulsing green dot (animated)
- Small label "You" below
- On tap: shows address + "Set as From" option

**Destination pin:**
- Bold red/dark teardrop pin (draggable)
- On tap: shows address + fare estimate preview
- Drag handle visible at bottom of pin

**Route line:**
- Dashed line connecting From to To
- Color: primary green
- Animated draw-on effect when first rendered

**Overcharge zone marker:**
- Amber semi-transparent circle over flagged area
- Small ⚠️ icon in center
- On tap: "12 overcharge reports here · mostly after 8 PM"

**Fare zone overlay:**
- Very subtle tint on neighborhood polygons
- Green tint = below average fares
- Amber tint = average fares
- Red tint = above average fares
- Opacity low (15–20%) so map stays readable

---

### 3.4 Show Driver Mode Card

Full-screen takeover — user flips phone toward driver.

```
┌──────────────────────────────────┐
│                                  │
│      ন্যায্য ভাড়া               │
│    (Fair Fare)                   │
│                                  │
│         ৳ ৩০ – ৪৫               │  ← Bengali numerals, max font size
│                                  │
│   মিরপুর ১০ → ফার্মগেট          │  ← route in Bengali
│                                  │
│   ১১২ জন যাত্রীর তথ্য অনুযায়ী  │  ← "Based on 112 passenger reports"
│                                  │
│        [ Dismiss ]               │
└──────────────────────────────────┘
```

---

### 3.5 Negotiation Guide (Expandable inside Fare Card)

```
┌──────────────────────────────────────────┐
│ 💬 Negotiation Guide                     │
│                                          │
│ OPEN WITH                                │
│ "ত্রিশ টাকায় যাবেন?"                    │
│  (Will you go for 30 taka?)              │
│                                          │
│ IF THEY SAY MORE, COUNTER WITH           │
│ "পঁয়ত্রিশের বেশি দেব না"               │
│  (I won't pay more than 35)              │
│                                          │
│ WALK AWAY POINT                          │
│  Above ৳48 — try another rickshaw       │
│                                          │
│ 💡 Tip: Rickshaws near this route        │
│    often start high. Be patient.         │
└──────────────────────────────────────────┘
```

---

### 3.6 Offline Fare Card

Shown when network is unavailable but cached data exists.

```
┌────────────────────────────────────────────┐
│ 📵 Offline · Saved 2 days ago             │
│                                            │
│  ৳ 30 – 45                                │
│  Avg ৳36 · 112 reports                    │
│                                            │
│  Data may not reflect current fares.      │
└────────────────────────────────────────────┘
```

---

### 3.7 Trip Share Card (Pre-ride)

```
┌──────────────────────────────────────────┐
│ Share this trip before you go            │
│                                          │
│ Sadbin is traveling                      │
│ Mirpur 10 → Farmgate                     │
│ Fair fare: ৳30–45                        │
│ Started: 6:42 PM                         │
│                                          │
│ [ Share via WhatsApp ]  [ Copy Link ]    │
└──────────────────────────────────────────┘
```

---

## 4. Summary of What Lives on the Homepage

| Zone | What's There |
|------|-------------|
| Top overlay | Title, compact search card (From / To / CTA), fare result card |
| Map middle | Full map, live location dot, route line, pins, zone overlays |
| Bottom strip | "Popular Routes" label, horizontal scroll fare cards, Submit card |
| Modals / overlays | Show Driver Mode, Negotiation Guide, Trip Share, Drag-to-pin |
| Contextual | Weather hint, time-of-day hint, overcharge zone alerts, offline banner |
