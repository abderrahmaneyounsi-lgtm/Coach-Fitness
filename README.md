# IRON FORGE Fitness Landing Page

A high-energy, fully responsive fitness/gym landing page built with Next.js 14+, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Tech Stack**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Bold Design**: Near-black background (#0D0D0D) with electric lime green (#C6FF3D) and neon orange (#FF5A1F) accents
- **Typography**: Archivo Black for headings, Inter for body text
- **Animations**: Scroll-reveal effects, animated number counters, hover scale/glow effects
- **Fully Responsive**: Mobile-first design tested at 375px / 768px / 1440px
- **Interactive Elements**: Sticky navbar with scroll-based style change, smooth-scroll navigation, contact form with loading states

## Sections

1. **Hero** - Bold headline with background image and dual CTAs
2. **Programs** - Grid of class types (HIIT, Strength, Yoga, Boxing, etc.) with icons
3. **Stats** - Animated counters (500+ members, 45 classes/week, etc.)
4. **Trainers** - Card grid with trainer photos and specialties
5. **Pricing** - 3-tier membership plans with feature lists
6. **Contact** - Working form with loading/success/error states
7. **Footer** - Location, hours, and social links

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── Programs.tsx
    ├── Stats.tsx
    ├── Trainers.tsx
    ├── Pricing.tsx
    ├── Contact.tsx
    └── Footer.tsx
```

## Technologies Used

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **next/font** - Optimized font loading (Archivo Black, Inter)
- **next/image** - Optimized image loading
