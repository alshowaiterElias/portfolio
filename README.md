# Elias Al-Showaiter — Portfolio

A premium, modern portfolio website built with **Next.js 16**, **TypeScript**, and **Tailwind CSS 4**. Features a dark/light theme, full Arabic/English bilingual support, smooth animations, and a responsive design.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-purple?logo=framer)

---

## ✨ Features

- **Bilingual (EN/AR)** — Full right-to-left Arabic support with seamless language switching
- **Dark & Light Themes** — Elegant gold-accent color scheme in both modes
- **Smooth Animations** — Powered by Framer Motion with scroll-triggered reveals, typewriter hero text, and micro-interactions
- **Image Lightbox** — Click any project image to view it in a full-screen modal with zoom
- **Glassmorphism UI** — Frosted-glass cards, glow-on-hover effects, and animated gradient blobs
- **Responsive** — Mobile-first design that looks great on all screen sizes
- **SEO Optimized** — Proper meta tags, Open Graph, Twitter cards, semantic HTML
- **Contact Form** — Integrated with Formspree for zero-backend email delivery
- **Custom 404 Page** — Branded not-found page with navigation back home

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Animations | Framer Motion 12 |
| Icons | Lucide React |
| Fonts | Inter, JetBrains Mono, Cairo (Google Fonts via `next/font`) |
| Deployment | Vercel (recommended) |

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router pages & layout
│   ├── layout.tsx    # Root layout with fonts, metadata, providers
│   ├── page.tsx      # Home page assembling all sections
│   ├── not-found.tsx # Custom 404 page
│   └── globals.css   # Design system & global styles
├── components/
│   ├── effects/      # ScrollProgress, GradientBlobs
│   ├── layout/       # Navbar, Footer
│   ├── providers/    # ThemeProvider, LanguageProvider
│   ├── sections/     # Hero, About, Projects, Skills, Experience, Contact
│   └── ui/           # ProjectCard, TimelineItem, SectionHeading, ImageLightbox
├── data/             # Static content (personal info, projects, skills, experience)
├── i18n/             # Translations (en.ts, ar.ts)
└── lib/              # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/alshowaiterElias/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## ⚙️ Configuration

All personal data is centralized in `src/data/`:

| File | Purpose |
|------|---------|
| `personal.ts` | Name, email, social links, Formspree endpoint, stats |
| `projects.ts` | Project titles, descriptions, images, tech stacks, URLs |
| `experience.ts` | Work history, roles, companies, technologies |
| `skills.ts` | Categorized skills (frontend, backend, mobile, etc.) |

Translations live in `src/i18n/en.ts` and `src/i18n/ar.ts`.

## 🖼 Adding Content

### Profile Photo
Place your photo at `public/images/profile.webp`.

### Project Images
Add project screenshots to `public/images/projects/` matching the filenames in `projects.ts`.

### Resume
Add your resume PDF at `public/resume.pdf`.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Elias Al-Showaiter](https://github.com/alshowaiterElias)
