# Xgo Robot Fleet Planner — v1000.0

© 2026 Joel Garland / Xgo — All Rights Reserved.

Plan a robot fleet on paper first: list your robots, tasks and zones,
assign tasks, check a schedule for clashes, and estimate simulated battery
drain — before any real robot moves.

> **Local preview before live.** This package is built and tested locally
> first. It is not published until moelzy approves going live.

## Honest limits
- **Planning / simulation only.** No real robot control: this app does not
  connect to robots, send commands, or dispatch anything.
- No GPS tracking, no live telemetry, no maps or geofences — zones are
  labels for areas in your plan only.
- Battery drain, runtime and charging are **simulated estimates only**,
  based on the %/hour figure you enter. Real battery life depends on the
  real robot, load, terrain, temperature and battery health — check the
  manufacturer's figures and your own testing.
- Auto-assign is a simple planning helper (best simulated battery, same
  zone preferred). It does not dispatch real robots.
- A finished plan does not make a fleet safe or ready. Real deployment
  needs the robot maker's guidance, a risk assessment and supervision.

## Features
- Add robots (name, type: delivery / cleaning / warehouse / inspection /
  garden / other, home zone, simulated starting battery %, drain %/hour,
  planned status: idle / working / charging / offline)
- Add tasks (title, zone, planned start HH:MM, duration minutes, priority:
  low / medium / high / critical) and assign them to robots, or
  auto-assign unassigned tasks by simulated battery
- Add zones with notes; see robot/task counts per zone
- Battery simulation: drain per task, battery after all assigned tasks,
  estimated runtime, low/critical warnings, simulate +1 hour (working
  robots drain, charging robots +25%/hour capped at 100%), simulate full
  charge
- Schedule sorted by start time with same-robot overlap (clash) detection
- Overview stats: robots, tasks, zones, unassigned, average simulated
  battery, low-battery count, total task minutes, clashes
- Example fleet to start from, clear/reset, copyable plan summary, print,
  export/import JSON
- Dark terminal, left-hand scrolling icon rail, phone-first, all buttons work
- Local/offline-first: no external scripts, links or network; your plan is
  saved only in your browser's localStorage on this device

## Run
Open `index.html` in any browser. No build, no dependencies.

## Test
`node test.js` — 185 checks (needs jsdom: `npm install jsdom`, or
`NODE_PATH` pointing at a jsdom install).

## Contributing
Ask first — see `CONTRIBUTING.md`. Pull request only, at least one approval
from Joel (@xgo-dotcom), Joel (moelzy) merges. See `CODEOWNERS`.

Subscription: A$20/month.

## New specifications v1000.0

Built to the Xgo new specifications (28 Dec 2026): v1000.0 label visible
in-app, left-hand scrolling icon rail with every button working (active
section marked for assistive tech), phone-first layout with everything in
line and no horizontal overflow, dark terminal design, honest limits in-app
and above, and local/offline-first privacy — no network calls, your data
stays on this device.

### How to use

1. Open `index.html` in any browser (phone-first; use the left-hand scrolling icon rail to move between sections).
2. Add your zones, then robots with simulated battery and drain rates.
3. Add tasks with start times and durations, and assign a robot (or auto-assign).
4. Check Battery simulation and Schedule for low batteries and clashes, then export JSON or copy the summary.

### Honest limits

Planning/simulation only — no real robot control, no connection to robots,
no GPS tracking or live telemetry. Battery figures are simulated estimates
only.

### Guide and promo

In the GitHub package, see the step-by-step guide picture
`guide.png` and the short promo video `promo.mp4` — they show what
this package does before you open it.

### Permission rules and licence

Ask first: open an issue and get permission before coding on this
project. Pull request only — no direct pushes — with at least one
approval, and moelzy merges. All Rights Reserved © 2026 Joel
Garland / Xgo — do not copy, redistribute or use commercially
without permission (see `LICENSE`).

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Add robots → Assign tasks → Check schedule → Watch battery.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Robot Fleet Planner uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Honest limits - Planning / simulation only.
