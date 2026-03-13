# 🔍 Findly — Lost & Found Platform

A modern, community-powered **Lost & Found** web application built with React, Vite, and Tailwind CSS. Findly helps people reconnect with their lost belongings by providing an easy-to-use reporting system with real-time contact modals.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Pages & Components](#pages--components)
- [Design System](#design-system)
- [How It Works](#how-it-works)
- [Screenshots Guide](#screenshots-guide)

---

## Overview

Findly solves a real community problem — when someone loses something, they have no central place to post about it or find matching "found" reports. Findly brings these two sides together with a clean, intuitive interface.

- 🔴 **Lost items** are displayed in red tones to create a sense of urgency
- 🟢 **Found items** are displayed in green tones to signal positivity and resolution
- 📬 **Contact modals** allow finders and owners to connect directly via email or phone

---

## Features

### 🗂️ Item Listings
- Grid layout displaying all lost and found items as modern cards
- Each card shows: item name, description, date, location, category badge, and reporter preview
- Urgency indicators: **Urgent**, **Active**, **Open**
- Reward badge for high-priority items

### 🔍 Search & Filter
- Real-time text search across item name, description, location, and reporter name
- Filter tabs: **All Items** / **Lost** / **Found** with live item counts
- Sort options: Newest First, Oldest First, By Urgency

### 📞 Contact Modals (Key Feature)
- **"I Found This!"** button on Lost item cards → opens modal showing the lost person's contact details
- **"This Is Mine!"** button on Found item cards → opens modal showing the finder's contact details
- Modal displays: Full Name, Email (clickable mailto link), Phone (clickable tel link, if provided)
- Pre-filled email button with context-aware subject line for quick outreach
- Accessible: focus-trapped, closes on Escape key or backdrop click

### 📝 Report Item Form
| Field | Type | Required |
|-------|------|----------|
| Item Name | Text | ✅ Yes |
| Description | Textarea | ✅ Yes |
| Date | Date picker | ✅ Yes |
| Location | Text | ❌ Optional |
| Your Full Name | Text | ✅ Yes |
| Email Address | Email | ✅ Yes |
| Phone Number | Tel | ❌ Optional |

- Lost / Found category toggle
- Client-side validation with inline error messages
- Loading spinner animation on submit
- Success banner after submission
- Newly reported items appear live in the listing grid instantly

### 📱 Responsive Design
- Mobile-first layout
- Hamburger navigation menu on small screens
- 1 → 2 → 3 → 4 column adaptive card grid
- Touch-friendly button targets (minimum 44px)
- Mobile-optimized contact modals

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI framework |
| Vite | 5.2.0 | Build tool & dev server |
| Tailwind CSS | 3.4.3 | Utility-first styling |
| Lucide React | 0.383.0 | Icon library |
| PostCSS | 8.4.38 | CSS processing |
| Autoprefixer | 10.4.19 | CSS vendor prefixes |

**Fonts used (Google Fonts):**
- `Fraunces` — Display / headline font (editorial serif)
- `Plus Jakarta Sans` — Body font (modern sans-serif)
- `IBM Plex Mono` — Tags, badges, labels (monospace)

---

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v8 or higher

### Installation & Run

```bash
# 1. Unzip the project
unzip lost-and-found-v3.zip
cd lf-v3

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

### Other Commands

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
lf-v3/
├── index.html                  # HTML entry point (Google Fonts loaded here)
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind theme, colors, animations
├── postcss.config.js           # PostCSS plugins
├── package.json                # Dependencies & scripts
│
└── src/
    ├── main.jsx                # React root entry point
    ├── App.jsx                 # Root component — state management & page routing
    ├── index.css               # Global styles, CSS variables, utility classes
    │
    ├── data/
    │   └── mockData.js         # 10 pre-seeded sample items with contact info
    │
    ├── pages/
    │   └── Home.jsx            # Home page — Hero + ItemList combined
    │
    └── components/
        ├── Navbar.jsx          # Sticky glass navigation bar
        ├── Hero.jsx            # Full-viewport hero section
        ├── ItemCard.jsx        # Individual item card with action buttons
        ├── ItemList.jsx        # Searchable, filterable card grid
        ├── ReportForm.jsx      # Full report form with contact fields
        ├── ContactModal.jsx    # Accessible contact detail popup modal
        └── Footer.jsx          # Site footer with navigation links
```

---

## Pages & Components

### Pages

| Page | Route (state) | Description |
|------|--------------|-------------|
| Home | `home` | Hero section + all items listing |
| Lost Items | `lost` | Filtered view — lost items only |
| Found Items | `found` | Filtered view — found items only |
| Report Item | `report` | Full report submission form |

> **Note:** This project uses React state-based routing (no React Router). The `activePage` state in `App.jsx` controls which page renders.

---

### Components

#### `Navbar.jsx`
- Fixed sticky header, becomes frosted glass on scroll
- Active page indicator (dot under current link)
- Mobile hamburger menu with smooth slide-down drawer
- "+ Report Item" CTA button

#### `Hero.jsx`
- Two-column layout: headline + copy on left, floating preview cards on right
- Animated floating stat cards showing live lost/found counts
- "Report Lost Item" and "Report Found Item" CTA buttons
- Animated background orbs and dot-grid texture
- Scroll hint indicator at the bottom

#### `ItemCard.jsx`
- Color-coded border: red for Lost, green for Found
- Gradient accent bar at the top of each card
- Category pill badge with pulsing dot for Lost items
- Urgency tag: Urgent / Active / Open
- Reward indicator badge (gold star icon)
- Reporter name preview strip
- **"I Found This!"** / **"This Is Mine!"** action buttons
- Triggers `ContactModal` on button click

#### `ItemList.jsx`
- Real-time search input
- Category filter tabs (All / Lost / Found) with counts
- Sort dropdown (Newest / Oldest / Urgency)
- Results count display
- Friendly empty state when no items match

#### `ReportForm.jsx`
- Lost / Found toggle (switches accent color theme)
- Item Details section: Name, Description, Date, Location
- Reporter Contact section: Full Name, Email, Phone
- Full client-side validation with error messages
- Loading spinner on submit
- Success confirmation banner
- Red theme for Lost, green theme for Found

#### `ContactModal.jsx`
- Blurred backdrop overlay
- Item emoji + category badge in header
- Context-aware heading ("Great news!" vs "Claim this item")
- Contact card: Name, Email (with mailto link), Phone (with tel link, if provided)
- "Send Email" button with pre-filled subject line
- Keyboard accessible (Escape to close, focus trapped)
- Closes on backdrop click

#### `Footer.jsx`
- Dark ink background
- Brand logo + tagline
- Navigation links (Platform section)
- "How it Works" numbered steps
- Social icon buttons
- Copyright bar

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `lost-500` | `#fa4040` | Lost item accents, CTAs, badges |
| `lost-50` | `#fff5f5` | Lost item card backgrounds |
| `found-500` | `#18b47d` | Found item accents, CTAs, badges |
| `found-50` | `#edfcf5` | Found item card backgrounds |
| `ink` | `#16161a` | Primary text, dark backgrounds |
| `mist` | `#f8f7f4` | Page background (warm off-white) |
| `fog` | `#94a1b2` | Secondary text, placeholders |
| `cloud` | `#efefef` | Borders, dividers |

### Typography Scale

| Font | Role | Weights |
|------|------|---------|
| Fraunces | Headlines, card titles | 300, 600, 700, 900 |
| Plus Jakarta Sans | Body, UI text | 400, 500, 600, 700 |
| IBM Plex Mono | Tags, badges, labels | 400, 500 |

### Animations

| Name | Duration | Used On |
|------|----------|---------|
| `fade-up` | 0.55s | Cards, form, headings |
| `slide-up` | 0.4s | Success banners, mobile menu |
| `float` | 7s loop | Hero floating cards |
| `modal-in` | 0.4s | Contact modal entrance |
| `pulse-dot` | 1.8s loop | Lost item live indicator |
| `scale-in` | 0.3s | Empty state |
| `shimmer` | 1.8s loop | Loading states |

---

## How It Works

```
User visits Findly
       │
       ├─► Sees Hero section with stats + CTA buttons
       │
       ├─► Browses item grid (All / Lost / Found tabs)
       │       │
       │       └─► Clicks "I Found This!" on a Lost card
       │               │
       │               └─► ContactModal opens with owner's
       │                   Name, Email, Phone
       │                   → User emails/calls the owner
       │
       └─► Clicks "Report Item" in Navbar
               │
               └─► Fills out ReportForm
                       Item Name, Description, Date, Location
                       + Their Name, Email, Phone
                       │
                       └─► Submits → Item appears in grid
                                    Others can now contact them
```

---

## Screenshots Guide

| Page | What to look for |
|------|-----------------|
| **Home / Hero** | Split layout, floating animated cards, CTA buttons |
| **Item Grid** | Red Lost cards vs Green Found cards, search + filter bar |
| **Contact Modal** | Blurred backdrop, contact details, mailto button |
| **Report Form** | Category toggle, item fields, reporter contact section |
| **Mobile View** | Hamburger nav, single-column grid, full-width modal |

---

## License

This project is built for educational and demonstration purposes.

---

*Made with ❤️ for everyone who has ever lost something.*
