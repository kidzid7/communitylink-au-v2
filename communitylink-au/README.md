# CommunityLink AU

An **offline-first Progressive Web App (PWA)** that helps Aboriginal and Torres Strait Islander adults in regional and remote South Australia find trusted services and **get there using landmark directions – with no signal or mobile data**.

> ATW306 Advanced Technology: Work-Integrated Learning – Torrens University Australia
> Team: Siddida Shrestha (Business Analyst) · Md Zidan (Tech Lead) · Abdullah Al Nayeem (Project Manager)

⚠️ **Prototype data.** Town and community centres are approximately real. Landmarks (except Adelaide city centre), services, phone numbers, visit dates and road notes are **made-up examples**. Emergency and support numbers (000, 112, 13YARN, Lifeline, Indigenous Call Centre) are real.

---

## Features

**Find services**
- 173 example services across 32 towns, suburbs and communities in SA (Adelaide to the APY Lands)
- Search, 6 categories, open/closed status from the phone's clock, "Visiting soon" fly-in services
- Cultural safety tags (e.g. *Aboriginal community controlled*, *Female staff available*)
- Tap-to-call on every number (`tel:` links), copy number, share by SMS

**Offline navigation**
- 3-step location: **town → suburb/area → closest landmark** (or optional GPS – no data used, nothing tracked)
- Landmark directions ("At the post office, turn right…"), worked out on the phone with the **Haversine formula** and compass bearings
- Community-written directions override the automatic ones (Supabase `directions` table)
- **Step-by-step mode** with Next/Back, landmark pictures, **I'm lost** (restart from a landmark you can see) and **Take me back**
- **Trip planner** – several stops in the best order, with arrival times and "will it be open?"
- Long drives: road notes, fuel stops (towns and real roadhouses), safety reminder
- "Mud map" of services and landmarks around you (no map tiles needed)

**Access and trust**
- Read aloud (phone's built-in voice), Easy read, High contrast, language setting (community translations to come)
- Report a change – queued offline and sent when there's signal; no personal data collected
- No logins, no tracking

## Tech stack

| Part | Tool |
|---|---|
| UI | React 18 + Vite 5 |
| Offline | vite-plugin-pwa (Workbox): precached app shell, **NetworkFirst** for Supabase API, **StaleWhileRevalidate** for map tiles and fonts |
| Data | Supabase (PostgreSQL + REST API) with Row Level Security |
| Phone storage | localStorage copy of the directory, saved places, trip, settings, report queue |
| Hosting | Vercel (auto-deploys from `main`) |
| Keep-alive | GitHub Action pings Supabase daily so the free tier doesn't pause |

## How it works

```
 Phone (browser / installed PWA)
 ┌────────────────────────────────────────────┐
 │ React UI ──request──► Service Worker ──────┼──online──► Supabase (PostgreSQL + REST, RLS: public read-only)
 │   ▲   Haversine +       │   ▲              │
 │   │   directions        ▼   │ offline       │
 │   └──── response ─── Cache Storage ◄───────┼──first visit── Vercel (app files, CDN)
 └────────────────────────────────────────────┘
```

Data loading order: **Supabase (when online)** → **copy saved on the phone** → **built-in example data** (so the app always works, even before Supabase is set up).

---

## Run it on your computer

Requires **Node.js 18+**.

```bash
git clone https://github.com/<your-org>/communitylink-au.git
cd communitylink-au
npm install
cp .env.example .env      # then fill in the two Supabase values (or leave empty to use example data)
npm run dev               # http://localhost:5173
```

To test offline behaviour you need a production build (the service worker is off in dev):

```bash
npm run build
npm run preview           # http://localhost:4173 → DevTools → Network → Offline → reload
```

## Set up Supabase

1. Create a project at [supabase.com](https://supabase.com) (free tier).
2. **SQL Editor → New query** → paste `supabase/schema.sql` → **Run**.
3. New query → paste `supabase/seed.sql` → **Run** (loads the example directory).
4. **Project Settings → API** → copy the **Project URL** and **anon public** key into `.env`:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
   🔒 Never commit `.env`, and **never use the `service_role` key** in the app – it bypasses Row Level Security.

Change the example data in `src/data/seed.js`, then run `npm run seed` to regenerate `supabase/seed.sql`.

### Security (Row Level Security)
| Table | Public (anon key) |
|---|---|
| areas, landmarks, services, visits, directions | read only |
| reports | insert only (cannot read others' reports) |

Data managers edit the directory in the Supabase dashboard.

## Deploy to Vercel

1. [vercel.com](https://vercel.com) → **Add New → Project** → import this GitHub repo (Vite is detected automatically).
2. **Settings → Environment Variables** → add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` → redeploy.
3. Every push to `main` deploys the live app; every pull request gets a preview link.

## Keep Supabase awake (GitHub Action)

Repo **Settings → Secrets and variables → Actions** → add `SUPABASE_URL` and `SUPABASE_ANON_KEY`. The workflow in `.github/workflows/keep-supabase-awake.yml` runs daily (or run it by hand from the **Actions** tab).

## Team workflow

```bash
git checkout main && git pull
git checkout -b feature/short-name     # one branch per feature
# …make changes…
git add . && git commit -m "Add: what you did"
git push -u origin feature/short-name  # then open a Pull Request on GitHub
```
- Never push straight to `main`. Another team member reviews each pull request.
- Test the Vercel preview link (including offline) before merging.

## Project structure

```
src/
  App.jsx               app state, header, tabs, sheets
  views/                Home, Find, MapView, Trip, Saved, Help
  sheets/               Location (town → area → landmark), Service, Share, Report, Settings
  nav/NavMode.jsx       step-by-step directions, I'm lost, Take me back
  components/           icons, cards, call/speak buttons, landmark pictures
  lib/
    geo.js              Haversine distance, bearings, walking/driving times
    directions.js       landmark directions engine, fuel stops, trip ordering
    hours.js            open/closed, "if you leave now" arrival check
    data.js             Supabase → phone copy → example data
    speech.js           read aloud
  data/
    seed.js             example directory generator
    constants.js        categories, hotlines, what to bring, road notes, roadhouses
supabase/
  schema.sql            tables + Row Level Security
  seed.sql              example data (generated)
```

## Testing checklist

- [ ] Airplane mode: app opens, search, directions, trip and saved places all work
- [ ] Report a change while offline → reconnect → report sends
- [ ] Tap-to-call opens the phone app (Android + iPhone)
- [ ] Add to home screen works (Chrome: menu → *Install app*; Safari: Share → *Add to Home Screen*)
- [ ] Lighthouse (Chrome DevTools) PWA, Accessibility and Performance scores
- [ ] Easy read / High contrast / Read aloud on a real phone
- [ ] Older Android phone with a slow 3G connection (DevTools throttling)

## Future work (beyond this project)

- Partner with Aboriginal community controlled organisations to supply and check all data
- Directions and landmark photos written and approved by local community members
- Translations (Pitjantjatjara, Yankunytjatjara, Kriol…) checked by language speakers
- A data governance agreement so communities own and control their data (Indigenous Data Sovereignty)
- An admin app for community data managers; road-network routing (e.g. OpenStreetMap) for long drives

## Acknowledgement

We acknowledge the Traditional Owners of the lands across South Australia and pay our respects to Elders past and present.
