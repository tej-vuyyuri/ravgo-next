# RavGo Next.js + Firebase (v15) — Deploy-ready

This repository is a ready-to-deploy Next.js app integrated with Firebase (Firestore + Storage).
It includes admin panel, dynamic fleet, offers, reviews, and an uploaded RavGo logo and favicon.

## Quick start (local)

1. Copy `.env.local.example` to `.env.local` and fill Firebase config values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000

## Deploy to Vercel
1. Push repository to GitHub.
2. Create a new project on Vercel and link the repo.
3. Add environment variables (same as `.env.local`) in Vercel Project Settings.
4. Deploy — Vercel will build and publish the site.

## Admin
- URL: `/admin`
- Login: `admin` / `ravgo123`
- Admin allows adding cars (image upload to Firebase Storage) and deleting cars from Firestore.

## Security note
- Currently Firestore rules are in `firebase.rules` (provided), but you should configure proper authentication and secure rules for production.
