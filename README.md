# Idea Guys Task 2 - Landing Page with Mascot

## Project Overview
Responsive landing page in Next.js 16 with mascot animation. Users submit their email, which is stored in Supabase. Mascot animation plays after submission.

## Features
- Tailwind CSS 3.3 responsive design
- Email input & validation
- Mascot animation (4 SVG frames) using Framer Motion
- Supabase backend for email persistence
- Polished UI/UX

## How to Run
1. Install dependencies: `npm install`
2. Set up `.env.local` with Supabase URL & anon key
3. Run dev server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Stack
- Next.js 16 (App Router)
- Tailwind CSS
- Framer Motion
- Supabase
- TypeScript
- Git for version control

## Animation Approach
- Loop through 4 SVG frames with fade + scale transitions
- Animate smoothly for Duolingo-like quality
- Responsive and mobile-friendly

## Backend
- Supabase table `emails` stores submitted emails
- API route `/api/submit-email` handles submissions

## Submission
- GitHub repository link
- Live deployment (Vercel)
- Screen recording showing:
  - Landing page
  - Email submission
  - Mascot animation
  - Backend email saved
