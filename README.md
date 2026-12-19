# Petnexa

Pet vaccination tracker with a vaccine calendar, emergency collar QR (dynamic link), pet store, AI emotion analyzer and community.
React + TypeScript + Vite + Tailwind on the front, Node + Express + MongoDB Atlas on the back.

## Run on your computer

1. **MongoDB**: in MongoDB Atlas create a free cluster, a database user (username + password) and allow your IP under Network Access.
2. **Fill `server/.env`** (3 lines): `MONGO_USERNAME`, `MONGO_PASSWORD`, `MONGO_HOST` (for example `cluster0.ab1cd.mongodb.net`).
3. Install and start the API:
   ```
   cd server
   npm install
   npm start
   ```
   You should see `MongoDB connected` and `Petnexa API running on http://localhost:4000`.
4. In a second terminal, start the website from the project root:
   ```
   npm install
   npm run dev
   ```

## What is saved in MongoDB
users, pets (with emergency tag details and the QR id), vaccines, community posts (likes + comments) and newborn litter alerts.
The cart still lives in the browser.

## Collar QR
The QR holds a link like `https://your-site/PetNexa/#/pet/a1b2c3d4e5f6`. The link never changes. Anyone who scans it sees the latest
details saved from the Emergency QR page, without logging in. Generate the QR from the deployed site, not from localhost.

## Go live
- API: deploy the `server/` folder (for example on Render). Set `MONGO_USERNAME`, `MONGO_PASSWORD`, `MONGO_HOST`
  and, optionally, `FRONTEND_ORIGIN=https://yourname.github.io`. In Atlas > Network Access allow `0.0.0.0/0`.
- Website: put the API address in `.env.production` (see `.env.example`), run `npm run build`, publish `dist/`.

## Structure
```
server/                     Express API: index.js, db.js, models.js, routes/ (auth, pets, vaccines, posts, alerts, public)
src/
  lib/api.ts                fetch helper (adds the login token)
  context/                  Auth, Pet (pets + vaccines), Cart, Toast
  components/VaccineCalendar.tsx   curved calendar with syringes on upcoming dates
  pages/                    Auth, Home, Vaccination, EmergencyQR, PublicPet, Community, Store, AIAnalyzer, Profile
```
