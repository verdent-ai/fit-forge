<div align="center">

# ⚡ FitForge

### Smart Fitness Studio Management Platform

A full-featured fitness studio management system built with **one prompt** using [Verdent](https://www.verdent.ai).

[**Try it live**](https://verdent-ai.github.io/fit-forge) · [Report Issue](https://github.com/verdent-ai/fit-forge/issues)

</div>

---

## Overview

FitForge is a complete management platform for fitness studios, yoga studios, and gyms — featuring a stunning landing page, coach dashboard with analytics, class scheduling, member management, check-in system, and attendance tracking.

This project demonstrates how a single AI prompt can produce a production-quality web application. It's open-sourced as a **learning reference** for anyone looking to build their own niche SaaS.

## Features

| Module | Description |
|---|---|
| **Landing Page** | Animated hero, feature showcase, how-it-works flow, testimonials, CTA |
| **Dashboard** | Revenue charts, attendance trends, daily schedule overview, live check-ins |
| **Schedule** | Weekly class timetable with day selector, capacity bars, color-coded class types |
| **Members** | Member profiles with photos, membership tracking, attendance history, status filters |
| **Check-in** | Quick check-in interface, daily activity feed, weekly attendance overview |
| **Settings** | Studio profile, notification preferences, theme customization |

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Routing:** React Router 7

## Getting Started

```bash
git clone https://github.com/verdent-ai/fit-forge.git
cd fit-forge
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it.

## Project Structure

```
src/
├── components/
│   ├── landing/       # Landing page sections (Hero, Features, etc.)
│   ├── layout/        # App shell (Sidebar, Header, Footer)
│   └── ui/            # Reusable components (Button, Card, Badge, Input)
├── pages/             # Route pages (Dashboard, Schedule, Members, Check-in, Settings)
├── data/              # Mock data and type definitions
└── utils/             # Utility functions
```

## License

MIT

---

<div align="center">

Built with [Verdent](https://www.verdent.ai) — an AI coding agent that handled the full workflow in a single conversation.

</div>
