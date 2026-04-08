# Interactive Wall Calendar

A modern, highly polished React/Next.js interactive calendar component inspired by a physical wall calendar.

## Features

- **Wall Calendar Aesthetic:** Rich visual design with a large hero image that sets the month's theme.
- **Date Range Selection:** Intuitive two-click start/end date selection highlighting.
- **Notes System:** Per-day notes safely persisted using local browser storage.
- **Progress Indicators:** Animated Framer Motion bars for month and year progress.
- **Focus Mode:** Dims distractions and highlights today, keeping you centered on the present.
- **Micro-Animations:** Smooth month transitions, hover states, and dynamic elements.
- **Responsive:** Intelligent wrapping desktop and mobile views.

## Tech Stack

- **Next.js (App Router)** - Core framework
- **TypeScript** - Strongly typed architecture
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Fluid animations and transitions
- **date-fns** - Reliable date manipulation utilities
- **lucide-react** - Minimalist icon set
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites

Ensure you have Node.js 18+ installed on your machine.

### Installation

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy a scenic image to `public/hero.png` or allow the initial one to load.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Design Decisions

- **Modularity:** Split out `HeroSection`, `ProgressIndicators`, `CalendarGrid`, and `CalendarDay` to keep the codebase highly maintainable.
- **Custom Hooks:** Used separate hooks `useCalendar`, `useDateRange`, and `useNotes` to untangle complex state logic from the UI layout component (`page.tsx`).
- **Tailwind `cn` Utility:** Using `clsx` and `tailwind-merge` helps effortlessly combine conditional class names without style collisions.
- **No Backend Strategy:** Utilized `localStorage` via a declarative sync wrapper to enforce a 100% serverless client-only application. 
