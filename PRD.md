# Teslamama — Product Requirements Document

## 1. Problem Statement

Rickshaw (Rishka) fares in Bangladesh are entirely negotiated, with no standardized pricing. This creates information asymmetry — passengers lack a reference point, leading to over-payment or prolonged bargaining. Battery-powered Rishkas have largely equalized operational costs, making **distance the primary fair variable**.

---

## 2. Objectives

- Build a crowd-sourced fare database for Rishka routes across Bangladesh
- Calculate and surface a statistically fair fare for any given origin-destination pair
- Predict fares for routes with insufficient data using distance-based modeling
- Empower passengers with a data-backed reference during fare negotiation

---

## 3. Core User Journey

```
User opens app
→ Enters origin + destination
→ App returns "suggested fair fare" (e.g., ৳25–৳35)
→ User negotiates with driver using this as reference
→ After the ride, user optionally submits the actual fare paid
→ Submission enriches the database
```

---

## 4. Functional Requirements

| # | Feature | Priority |
|---|---------|----------|
| F1 | Route fare lookup (origin → destination) | Must |
| F2 | User fare submission for a completed route | Must |
| F3 | Fare averaging for known routes | Must |
| F4 | Fare prediction for unknown/sparse routes | Must |
| F5 | Map-based location picker | Must |
| F6 | Fare history / personal logs | Should |
| F7 | Outlier detection / data quality filtering | Must |
| F8 | Driver-facing view | Could |

---

## 5. Data Model (Initial)

```
FareSubmission
  - origin        (lat/lng + label)
  - destination   (lat/lng + label)
  - fare_paid     (BDT ৳)
  - timestamp
  - user_id       (anonymous or registered)

Route (derived aggregate)
  - origin_cluster
  - destination_cluster
  - avg_fare
  - min_fare / max_fare
  - sample_count
  - distance_km
```

---

## 6. Fare Calculation Logic

- **Sparse routes (< N submissions):** Distance-based regression trained on existing data → per-km rate → projected fare
- **Data-rich routes (≥ N submissions):** Trimmed mean (remove top/bottom 10%) to filter outliers

---

## 7. Out of Scope (v1)

- Real-time driver tracking / GPS navigation
- In-app payment processing
- Driver registration or ratings
- Surge/dynamic pricing

---

## 8. Open Clarifying Questions

1. **Geographic scope** — One city (Dhaka) or all of Bangladesh at launch?
2. **Platform** — Android-first? iOS? PWA?
3. **Location input** — Map pin, typed address, or landmark-based (e.g., "Mirpur 10 roundabout")?
4. **Language** — Bengali (বাংলা) UI required? Bilingual?
5. **Authentication** — Accounts required, or anonymous submissions?
6. **Submission timing** — Pre-ride ("what should I pay?") or post-ride ("what did I pay?")?
7. **Data trust** — How to prevent fare manipulation by bad actors?
8. **Time-of-day variation** — Account for peak-hour pricing?
9. **Monetization** — Ads, freemium, civic/govt partnership, or purely utility?
10. **Driver inclusion** — Is the Rishka driver also a user of the app?

---

## 9. Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | React (Vite) |
| Styling | UnoCSS (custom design tokens) |
| Routing | React Router DOM |
| Backend | TBD |
| Database | TBD |
| Maps | TBD (Google Maps / Mapbox / OpenStreetMap) |

---

## 10. Success Metrics (v1)

- Number of fare submissions
- Route coverage (unique origin-destination pairs)
- Prediction accuracy (user-reported feedback)
- DAU/WAU ratio (stickiness)
