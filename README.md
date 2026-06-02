# tanmayee-bachinappa-portfolio

Personal portfolio website for Tanmayee Bachinappa — Backend Software Engineer specializing in distributed systems, Java, Spring Boot, Apache Kafka, and AWS.

## Overview

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom CSS variables
- **Design**: Dark terminal aesthetic — IBM Plex Mono + Fraunces + DM Sans
- **Features**: Animated particle canvas, typewriter hero, scroll reveals, interactive experience tabs, animated skill bars, mobile-responsive

## Sections

1. **Hero** — Tagline, tech stack pills, stats bar, particle network animation
2. **About** — Bio, core competencies, education
3. **Experience** — Interactive tabbed timeline (Community Dreams, Fidus IT, CodeChef)
4. **Projects** — 3 featured system projects with metrics and architecture breakdowns
5. **Skills** — Grouped skill bars + certifications + competency tags
6. **Contact** — Links, availability card, language proficiency

## Local Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/tanmayee-bachinappa-portfolio.git
cd tanmayee-bachinappa-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css        # Design system, CSS variables, animations
│   ├── layout.tsx         # Root layout + metadata
│   └── page.tsx           # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx         # Sticky nav with scroll detection + mobile menu
│   ├── Hero.tsx           # Particle canvas + typewriter + stats
│   ├── About.tsx          # Bio + competency cards
│   ├── Experience.tsx     # Tabbed experience timeline
│   ├── Projects.tsx       # Featured project cards with metrics
│   ├── Skills.tsx         # Animated skill bars + certifications
│   ├── Contact.tsx        # Contact links + availability card
│   └── Footer.tsx         # Minimal footer
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## No Environment Variables Required

This project runs entirely without `.env` configuration.
