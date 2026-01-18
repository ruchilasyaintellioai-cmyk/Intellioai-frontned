# Intellio AI - Product Website

A modern, premium SaaS product website for Intellio AI, showcasing a suite of AI-powered software solutions.

![Intellio AI](https://img.shields.io/badge/Intellio-AI-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🚀 Overview

This project is a complete redesign of the Intellio AI Frontend, transforming it from a documentation-style site into a modern, product-first experience. The website presents Intellio AI as a suite of independent, premium software products.

### Featured Products

- **Docx Tool** - Document automation and template-to-document generation
- **Analytics Pro** - Data visualization and analytics dashboards
- **Automation** - Workflow automation with smart triggers
- **Workflows** - Visual process management and builder

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI Framework |
| **TypeScript** | Type Safety |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS** | Utility-First Styling |
| **shadcn/ui patterns** | Premium UI Components |
| **Framer Motion** | Animations & Transitions |
| **React Router** | Client-side Routing |
| **Recharts** | Data Visualization |
| **Lucide Icons** | Icon System |

## 📦 Project Setup

### Prerequisites

- Node.js 18+ 
- npm 9+ or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/IntellioAI/Frontend-Docs.git
cd Frontend-Docs

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🏗️ Architecture Overview

```
src/
├── components/
│   ├── ui/              # Base UI components (Button, Card)
│   ├── layout/          # Layout components (Header, Footer, Layout)
│   ├── home/            # Home page section components
│   ├── products/        # Shared product page components
│   ├── shared/          # Reusable animation components
│   └── theme/           # Theme provider and toggle
├── pages/               # Page components
│   ├── Home.tsx
│   ├── DocxTool.tsx
│   ├── AnalyticsPro.tsx
│   ├── Automation.tsx
│   └── Workflows.tsx
├── lib/                 # Utility functions
├── styles/              # Global CSS and Tailwind config
├── App.tsx              # Main app with routing
└── main.tsx             # Entry point
```

### Component Architecture

- **Atomic Design**: Components are organized from smallest (ui/) to largest (pages/)
- **Composition**: Reusable components like `ProductHero`, `BenefitsGrid`, `ProductCTA` for consistency
- **Animation System**: `AnimatedSection` and `StaggerContainer` for scroll-triggered animations
- **Theme System**: CSS variables for dark/light mode with localStorage persistence

## 🎨 Design System

### Color Palette

The design uses HSL CSS variables for easy theming:

- **Primary**: Vibrant blue (`hsl(217, 91%, 60%)`)
- **Secondary**: Purple accent (`hsl(280, 65%, 60%)`)
- **Accent**: Teal (`hsl(172, 66%, 50%)`)

### Visual Effects

- **Glassmorphism**: `bg-white/5 backdrop-blur-xl border border-white/10`
- **Gradient Text**: Multi-color gradients for headings
- **Glow Effects**: Subtle box shadows with color
- **Micro-interactions**: Hover lift, scale, and color transitions

### Animations

- Page transitions (fade + slide)
- Scroll-triggered reveals (staggered)
- Interactive element hover states
- Background gradient orb animations

## 🌗 Dark & Light Mode

The site supports both dark and light modes:

- Dark mode is the default (premium feel)
- Toggle button in the header
- System preference detection
- Persistent via localStorage

## 📱 Responsive Design

- Mobile-first approach
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Optimized typography scaling

## 📄 License

MIT License - see LICENSE file for details.

---

Built with ❤️ by the Intellio AI Team
