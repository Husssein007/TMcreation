# TM Creation - Haute Couture Tunisienne

A modern website showcasing TM Creation's luxury Tunisian haute couture collections with Supabase database integration.

## About

TM Creation is a Tunisian haute couture brand specializing in handcrafted, bespoke fashion pieces that blend traditional Tunisian craftsmanship with contemporary elegance.

## Technologies

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn-ui components
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Image Hosting**: ImgBB CDN
- **Admin Dashboard**: Full content management system

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (free tier available)
- ImgBB account (free tier available)

### Setup

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd tm_creation

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Add your credentials to .env.local:
# - VITE_SUPABASE_URL
# - VITE_SUPABASE_ANON_KEY
# - VITE_IMGBB_API_KEY

# Run SQL schema in Supabase
# (Copy contents of supabase-schema.sql to Supabase SQL Editor)

# Start development server
npm run dev
```

### Quick Setup Guide

For detailed setup instructions, see `md/QUICK-START.md`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

- `/src/pages` - Page components (public and admin)
- `/src/components` - Reusable components
- `/src/context` - React context providers (Store, Language, Auth)
- `/src/data` - Static data (fallback collections)
- `/src/assets` - Images and static assets
- `/src/lib` - Utility functions (Supabase, image upload)
- `/public` - Static files (favicon, robots.txt)
- `/md` - Documentation (gitignored)

## Features

### Public Website
- ✅ Dynamic collections loaded from database
- ✅ Bilingual support (French/English)
- ✅ Responsive design
- ✅ Smooth animations with Framer Motion
- ✅ Collection detail pages
- ✅ Featured products showcase
- ✅ About page

### Admin Dashboard
- ✅ Collection management (CRUD)
- ✅ Image upload to ImgBB CDN
- ✅ Hero section configuration
- ✅ Featured products management
- ✅ Collection ordering and featured status
- ✅ Bilingual content editing

### Database Integration
- ✅ Supabase PostgreSQL database
- ✅ Row Level Security (RLS)
- ✅ Real-time data updates
- ✅ Automatic fallback to static data

## Documentation

All documentation is in the `/md` folder:
- `md/QUICK-START.md` - 5-minute setup guide
- `md/admin-dashboard-guide.md` - Admin user guide
- `md/CONNECTION-TEST-RESULTS.md` - Database test results
- `md/ARCHITECTURE.md` - System architecture
- `DATABASE-MIGRATION-README.md` - Migration summary
