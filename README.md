# Wayfare — Travel & Tourism Booking Platform

A React + Vite + Tailwind CSS travel booking platform built for the Task 2 internship brief: destination search, package listings, hotel details, booking forms, user reviews, and image galleries.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Wayfare travel booking platform"
git branch -M main
git remote add origin https://github.com/Sanjyot-Deshmukh/wayfare.git
git push -u origin main
```

(Create the empty `wayfare` repo on GitHub first, under your account, with no README/gitignore so it doesn't conflict.)

## Deploy live (Vercel)

1. Go to vercel.com and sign in with your GitHub account.
2. Click **Add New → Project**, select the `wayfare` repo.
3. Framework preset: Vite (auto-detected). Build command: `npm run build`. Output directory: `dist`.
4. Click **Deploy**. You'll get a live URL like `wayfare-yourname.vercel.app`.

Every future `git push` to `main` will auto-redeploy.

## Tech stack

- React 18 + Vite
- React Router (multi-page navigation)
- Tailwind CSS (custom design tokens: ink navy, teal, ochre)
- lucide-react icons
- All data is mocked in `src/data/` — swap for a real API later.
