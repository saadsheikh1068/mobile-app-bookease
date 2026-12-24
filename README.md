# BookEase — Service-Booking Mobile App

**Sample / Concept Project by Saad Solutions**

![BookEase cover](images/cover.png)

BookEase is a sample/concept mobile app prototype that shows how a local-services
booking app works end to end: browse services by category, pick a date and time
slot, confirm the booking, and manage it from "My Bookings". It was built to
showcase the Guru service **"Android & iOS Mobile App Development"** by
[Saad Solutions](https://www.guru.com/freelancers/saad-solutions).

> **Honest note:** BookEase is a prototype built for demonstration. It is **not
> published to the App Store or Google Play**, and every service, provider,
> price, rating and booking in it is fictional demo data. There are no real
> customers, payments or providers behind it.

## Screenshots

![Home and Services screens](images/screenshot-home-services.png)

![Booking, My Bookings and Profile screens](images/screenshot-booking-bookings-profile.png)

## What it demonstrates

- A complete booking flow with real in-app state: confirming a booking adds it
  to My Bookings instantly, and cancelling removes it
- Category filtering (Home, Repairs, Beauty, Wellness)
- A date picker (next 7 days, generated at runtime) and time-slot picker with
  validation — you must choose a time before confirming
- Bottom-tab navigation with a live bookings badge
- A consistent design system (navy `#0B1F3A` + gold `#C9A227`) shared across
  screens and reusable components
- A web preview that mirrors the app screens in device frames, so the design
  can be reviewed without an emulator

## Screens & features

| Screen | What it does |
| --- | --- |
| **Home** | Hero, search pill, upcoming-bookings card, category tiles, most-booked services |
| **Services** | Full service list with category filter chips, prices, ratings and durations |
| **Booking** | Service detail, day picker, time-slot picker, price summary, confirm with validation |
| **My Bookings** | Upcoming bookings with status, empty state, and cancel action |
| **Profile** | Sample account card and settings menu |

## Tech stack

- **Expo** (SDK 52) + **React Native** 0.76 + **React** 18 — one codebase for iOS and Android
- Plain JavaScript with functional components and hooks (`useState`, `useMemo`, `useCallback`)
- Simple state-based tab navigation (no navigation library needed at prototype scale)
- No backend — fictional demo data lives in `src/data/services.js`
- Web preview in plain HTML/CSS/JS (`preview/`), no build step

## Run the app with Expo

You need [Node.js](https://nodejs.org/) installed. Then:

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone (free on the App Store
and Google Play) to run BookEase on a real device, or press `a` / `i` in the
terminal to open an Android emulator / iOS simulator if you have one set up.

## Open the web preview

No install needed — just open `preview/index.html` in any browser. It shows all
five screens in phone frames, and the category filter, day/time pickers,
confirm-booking and cancel actions are interactive, mirroring the app's state
flow. (Add `?shot=1` or `?shot=2` to the URL for a clean single-section view,
which is how the screenshot layouts are composed.)

## Folder structure

```
mobile-app-bookease/
├── App.js                  # Entry point: tab navigation + bookings state
├── app.json                # Expo config (name, slug, demo bundle IDs)
├── package.json
├── babel.config.js
├── assets/
│   └── icon.png            # App icon (generated, navy/gold)
├── src/
│   ├── theme.js            # Colors, spacing, radius tokens
│   ├── data/
│   │   └── services.js     # Fictional demo services, slots, seed bookings
│   ├── components/
│   │   ├── ServiceCard.js
│   │   ├── CategoryChips.js
│   │   └── BottomTabBar.js
│   └── screens/
│       ├── HomeScreen.js
│       ├── ServicesScreen.js
│       ├── BookingScreen.js
│       ├── MyBookingsScreen.js
│       └── ProfileScreen.js
├── preview/
│   ├── index.html          # Web preview: 5 phone screens in device frames
│   ├── styles.css
│   ├── app.js              # Preview interactions (filter, slots, confirm, cancel)
│   └── cover.html          # Cover layout source
├── images/                 # Cover + screenshots used above
└── scripts/
    └── render_images.py    # Regenerates images/ (Python + Pillow)
```

## From prototype to production

This prototype intentionally stops at the front end. A production version for a
real business would add user accounts, a backend/API, real provider
availability, payments, push notifications, maps, and App Store / Google Play
release — all of which can be built on top of this foundation.

## Contact

Built by **Saad Solutions** as a sample for the Guru service
"Android & iOS Mobile App Development".
Hire or message via Guru: https://www.guru.com/freelancers/saad-solutions
