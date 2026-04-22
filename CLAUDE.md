# CLAUDE.md — Meeting Cost App

Agent guidelines for working on this codebase.

---

## Project Identity

This is a **frontend-only, no-build, no-framework** web app hosted on GitHub Pages.  
Primary user: iPhone / Safari. Secondary: desktop browsers.  
Stack: HTML + CSS + Vanilla JS + localStorage. Nothing else.

---

## Hard Rules

- **No frameworks.** Do not introduce React, Vue, Svelte, Alpine, or any JS framework.
- **No build step.** No Webpack, Vite, Rollup, Babel, npm scripts, or bundlers. Files are served as-is.
- **No backend.** No API calls, no server-side logic, no fetch to external services.
- **No dependencies.** Do not add `package.json`, `node_modules`, or any third-party library.
- **No TypeScript.** Plain `.js` files only.

---

## Architecture Constraints

### Data model
Roles are **role + count**, never individual participants.

```js
roles = [
  { name: "Manager", rate: 120, count: 2 },
  { name: "Senior",  rate: 100, count: 3 },
  { name: "Mid",     rate: 70,  count: 5 },
  { name: "Junior",  rate: 50,  count: 1 }
]
```

Do not add per-person names, IDs, or individual tracking.

### Cost calculation — canonical formula
```
meetingCost = totalHourlyRate × elapsedTimeInHours
elapsedTimeInHours = (Date.now() - startTime - totalPausedMs) / 3_600_000
```

- Always derive elapsed time from `Date.now()` timestamps.
- Never use `setInterval` counters or manual increments to track time.

### Timer state — canonical fields
```
startTime      — timestamp, set once on Start
pausedAt       — timestamp | null, set on Pause, cleared on Resume
totalPausedMs  — number, accumulated pause duration
isRunning      — boolean
```

Do not add extra state fields without a clear reason.

### Render loop
- Update UI every **250–500 ms** via `setInterval` or `requestAnimationFrame`.
- Each tick: recalculate cost from timestamps, update DOM.
- No heavy animations. No CSS transitions on the cost number itself.

---

## Storage

Use `localStorage` only. Keys are namespaced:

| Key | Contents |
|---|---|
| `meetingCost:roles` | Role definitions + last-used counts |
| `meetingCost:settings` | Currency and other preferences |

- Always parse with a fallback: `JSON.parse(...) ?? defaultValue`.
- Never store timestamps of an active meeting in localStorage (in-memory only).

---

## Currency

Use `Intl.NumberFormat` — no custom formatting logic.

```js
new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' })
```

Supported values: `PLN`, `EUR`, `USD`. Do not add others unless asked.

---

## UI / Mobile Rules

- **Minimum font size: 16px** everywhere — iOS will zoom in on smaller inputs.
- **No hover-only interactions.** Every action must be touch-accessible.
- **Single-column layout.** Do not introduce grids or sidebars.
- **Sticky Start button** pinned to the bottom of the viewport on the main view.
- **Large tap targets** — buttons minimum 44×44 px (Apple HIG).
- **High contrast** — text must be readable in direct sunlight.

---

## Views

The app has exactly three views. Do not add more without explicit instruction.

| View | When shown | Primary element |
|---|---|---|
| Main | On load / after reset | Role tiles + Start button |
| Active Meeting | While timer runs | Large live cost display |
| Settings | User navigates there | Role names, rates, currency |

View switching is done by toggling CSS classes or `hidden` attributes — no routing library.

---

## MVP Scope

Only implement what is listed here. Do not add features speculatively.

- Role tiles with +/- controls
- Hourly rate per role (editable in Settings)
- Start / Pause / Resume / Reset
- Live cost display
- Elapsed time display
- localStorage persistence of roles and settings
- Currency selection (PLN / EUR / USD)
- Mobile-friendly UI

---

## Out of Scope (do not implement unless asked)

- Presets / saved meeting templates
- Cost-per-minute view
- Dark mode
- PWA manifest / service worker
- Threshold alerts
- Export / share functionality
- Any form of user accounts or sync

---

## Code Style

- **No comments** unless the reason is non-obvious (a workaround, a hidden constraint).
- **No docstrings.** Function names should be self-explanatory.
- Keep functions short and single-purpose.
- Use `const` by default; `let` only when reassignment is needed.
- Format numbers only through `Intl.NumberFormat` — never `toFixed` for currency display.

---

## File Structure

```
index.html       — single entry point
style.css        — all styles
app.js           — all logic
README.md        — human-facing docs
CLAUDE.md        — this file
```

Do not create additional files unless the task explicitly requires splitting logic.

---

## Testing

There is no test suite. Before marking a task done:

1. Open `index.html` directly in a browser (no server needed).
2. Verify the golden path: configure roles → Start → watch cost update → Pause → Resume → Reset.
3. Verify localStorage is written and restored on page reload.
4. Check on a narrow viewport (375 px) that layout is not broken.
