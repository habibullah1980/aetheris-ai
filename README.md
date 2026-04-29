# Aetheris AI

A full-stack SaaS web application: an AI-powered project management platform.

## Features
- **AI Task Generation:** Turn notes into tasks automatically.
- **Smart Scheduling:** AI-assisted timeline optimization.
- **Auto Summaries:** Daily/weekly project progress reports.
- **Real-time Analytics:** Predict velocity and project health.

## Tech Stack
- Frontend: Next.js (React + TypeScript)
- Styling: Tailwind CSS
- Backend: Next.js API Routes (Server Actions)
- Database: PostgreSQL with Prisma ORM
- Auth: NextAuth.js (Ready for integration)
- Icons: Lucide React

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Update the `DATABASE_URL` to point to your PostgreSQL instance, and configure `NEXTAUTH_SECRET`.

### 3. Database Migration
Run the following command to push the schema to your database:
```bash
npx prisma db push
# or if you want to create a migration
npx prisma migrate dev --name init
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure
- `/src/app/page.tsx` - Landing page
- `/src/app/login/page.tsx` - Login/Auth page
- `/src/app/dashboard/layout.tsx` - Dashboard Sidebar & Topbar
- `/src/app/dashboard/page.tsx` - Dashboard Main UI (Tasks, AI Assistant)
- `/src/components/landing/*` - Landing page modular components
- `/prisma/schema.prisma` - Database schema

## UI Design Guidelines
Built to match a premium, futuristic SaaS feel:
- Soft gradient backgrounds (light purple/blue tones)
- Clean white cards with subtle shadows
- Rounded corners (large radius)
- Modern typography (Inter font)
- Primary color: deep blue / indigo
