# PersistPro - AI Social Collaboration Platform

An invite-only, AI-driven social collaboration platform designed for a global audience.

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🧠 Core Features (Phase 1 MVP)

- **Invite-Only Access**: Secure entry point via `(auth)/login`.
- **AI-Driven Feed**: Smart curation of projects and discussions (Mocked in Phase 1).
- **Collaboration Spaces**: Project rooms and workspace management.
- **Premium UI**: Built with Tailwind CSS v4 and Framer Motion compatible styles.

## 🏗 System Architecture

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4, CSS Variables (Dark/Light mode)
- **Icons**: Lucide React
- **Type Safety**: TypeScript

### Planned Backend Services
- **Auth**: NextAuth.js / Supabase Auth
- **Database**: PostgreSQL (Prisma)
- **AI Layer**: Python Microservice (FastAPI + LangChain) or Vercel AI SDK
  - *Function*: Scoring, Feed Ranking, Summarization

## 🗺 Product Roadmap

### MVP (Current)
- [x] Project Structure & Design System
- [x] Authentication UI
- [x] Dashboard Shell
- [x] Basic AI Feed Layout

### Phase 2: Interactivity
- [ ] Connect Real Authentication
- [ ] User Profiles & Settings
- [ ] Project Creation Flow
- [ ] Real-time Chat (Socket.io / Pusher)

### Phase 3: AI Integration
- [ ] Smart Matching Algorithm
- [ ] Content Summarization
- [ ] Automated Moderation

## 🎨 Design Philosophy
- **Minimal & Premium**: Interface logic kept clean with high contrast and subtle gradients.
- **Accessibility**: Semantic HTML and high-visibility contrast ratios.
