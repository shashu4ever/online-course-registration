# LearnNicely — Online Course Registration Portal

A responsive, role-based **Online Course Registration Portal** built with HTML, CSS, JavaScript, and a Vercel serverless **Gemini AI** advisor.

## Features
* **Role-Based Auth:** Separate **Student** (Sign In / Sign Up) and **Admin** portals with persistent sessions.
* **AI Course Advisor:** Recommends courses via `/api/recommend` (Gemini API) with an automatic offline fallback.
* **Catalog & Registration:** Live seat tracking, search/category filters, syllabus modal, regex form validation, duplicate prevention, and promo codes (`STUDENT20`, `EARLY10`, `SAVE500`).
* **Receipts & Admin Dashboard:** Printable PDF admission receipts, live KPI metrics, searchable student roster, CSV export, and Dark/Light mode.

## Tech Stack
HTML5 • CSS3 • Vanilla JavaScript • Vercel Serverless Functions • Google Gemini API

## Demo Login
* **Student:** `student@learnnicely.in` / `student123`
* **Admin:** `admin@learnnicely.in` / `admin123`

## Quick Start & Deploy
1. Open `index.html` locally in your browser.
2. Deploy on **Vercel** and add `GEMINI_API_KEY` in **Settings → Environment Variables** for live Gemini AI recommendations.

## Author
**Shashankgowda G K** — [GitHub](https://github.com/shashu4ever) | [LinkedIn](https://www.linkedin.com/in/shashankgowda-g-k-77084329a)
