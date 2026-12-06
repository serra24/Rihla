# Rihla (رحلة) — Modern Bilingual Booking Portal

A modern architectural stays & curated experiences booking portal built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, featuring full **EN (LTR)** and **AR (RTL)** support.

## Features

- **Full Bilingual RTL / LTR Architecture**: Instant switching between English (`dir="ltr"`) and Arabic (`dir="rtl"`) with Tailwind CSS logical properties (`ps-`, `pe-`, `start-`, `end-`), mirrored directional icons, and localized typography (`Plus Jakarta Sans` / `Cormorant Garamond` for EN, `Cairo` for AR).
- **Modern Views**:
  - **Explore Stays**: Editorial hero, floating pill search bar, category filters, quick toggles (Instant Book, Superhost, Saved), and interactive image carousel cards.
  - **Split Map View**: Split-screen layout pairing scrollable listings with an interactive topographic map and clickable price-pin markers.
  - **Experiences**: Curated local rituals and workshops with 1-click reservation.
  - **My Trips & Wishlist**: Digital reservation passes with booking codes, status management, and saved sanctuaries.
- **Interactive Booking Flow**: Multi-photo detail modal with live booking calculator, guest & date selectors, optional experience add-ons, and multi-currency conversion (`USD`, `SAR`, `EUR`).
- **Light & Dark Themes**: Warm editorial alabaster light mode and obsidian dark mode.

## Getting Started

### 1. Frontend (React + Vite)

```bash
npm install
npm run dev
```

### 2. Backend (Python + FastAPI + SQLite)

```bash
python -m venv backend/.venv
backend/.venv/Scripts/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

Swagger API docs are available at `http://127.0.0.1:8000/docs`.
Demo accounts seeded automatically:
- **Guest**: `layla@rihla.travel` / `demo1234`
- **Host**: `host@rihla.travel` / `demo1234`

## Build

```bash
npm run build
```
