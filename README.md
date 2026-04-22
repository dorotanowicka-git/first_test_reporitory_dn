# Meeting Cost App

A minimal, mobile-first web application that calculates the real-time cost of a meeting. Runs entirely in the browser — no backend required.

## Overview

Open the app, select how many people are in each role, tap Start, and watch the live meeting cost tick up in real time.

**Hosted on:** GitHub Pages  
**Primary target:** Safari on iPhone  
**Secondary target:** Desktop browsers

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML |
| Styling | CSS (mobile-first) |
| Logic | Vanilla JavaScript |
| Persistence | localStorage |
| Hosting | GitHub Pages |

No frameworks. No backend. No build step.

---

## How It Works

### UX Flow

1. **Open** — land directly on the main screen
2. **Configure** — select the number of people per role using +/- tiles
3. **Start** — tap the sticky Start button
4. **Watch** — see the live cost, elapsed time, participants, and hourly rate
5. **Control** — pause, resume, or reset at any time

### Role Tiles (Step 2)

```
[ Manager   -  2  + ]
[ Senior    -  3  + ]
[ Mid       -  5  + ]
[ Junior    -  1  + ]
```

---

## Data Model

Roles are defined as counts, not individuals:

```js
roles = [
  { name: "Manager", rate: 120, count: 2 },
  { name: "Senior",  rate: 100, count: 3 },
  { name: "Mid",     rate: 70,  count: 5 },
  { name: "Junior",  rate: 50,  count: 1 }
]
```

Derived values:

```
totalParticipants = sum(count)
totalHourlyRate   = sum(rate × count)
```

---

## Cost Calculation

```
meetingCost = totalHourlyRate × elapsedTimeInHours

elapsedTimeInHours = (Date.now() - startTime - totalPausedMs) / 3_600_000
```

Time is always based on `Date.now()` timestamps, never incremental counters.

---

## Timer State

| Field | Type | Description |
|---|---|---|
| `startTime` | timestamp | When the meeting started |
| `pausedAt` | timestamp \| null | When the current pause began |
| `totalPausedMs` | number | Accumulated pause duration |
| `isRunning` | boolean | Whether the timer is active |

The render loop updates every ~250–500 ms and recalculates cost from timestamps on each tick.

---

## Views

### View 1 — Main (default)
- Role tiles with increment/decrement controls
- Total hourly cost preview
- Sticky Start button

### View 2 — Active Meeting
- Large live cost display (primary focus)
- Elapsed time
- Participant count and hourly rate
- Pause / Reset controls

### View 3 — Settings *(optional)*
- Edit role names and hourly rates
- Select currency

---

## Storage

Data is persisted to `localStorage` under these keys:

| Key | Contents |
|---|---|
| `meetingCost:roles` | Role definitions (name, rate) and last-used counts |
| `meetingCost:settings` | Selected currency and other preferences |

No sync, no server, no accounts.

---

## Currency

Formatting uses the browser's `Intl.NumberFormat` API:

```js
new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })
```

Supported currencies: **PLN**, **EUR**, **USD**

---

## Mobile Design

- Large, thumb-friendly buttons
- Single-column layout
- No hover interactions
- Minimum 16px font size (prevents iOS auto-zoom)
- Sticky Start button at the bottom
- High-contrast UI

---

## MVP Scope

| Feature | Status |
|---|---|
| Role-based counting (no individuals) | Must have |
| Hourly rate per role | Must have |
| Start / Pause / Reset | Must have |
| Live cost calculation | Must have |
| localStorage persistence | Must have |
| Mobile-friendly UI | Must have |

---

## Future Extensions

- Presets (e.g. "Weekly Standup")
- Cost-per-minute view
- Dark mode
- PWA / Add to Home Screen
- Threshold alerts (e.g. cost exceeds $100)

---

## Performance

- No framework overhead — instant load
- UI updates ~4× per second
- No heavy animations
