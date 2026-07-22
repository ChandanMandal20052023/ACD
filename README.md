# Accredian Enterprise — Partial Clone

A production-grade, enterprise Next.js (App Router) recreation and architectural enhancement of the [Accredian Enterprise](https://enterprise.accredian.com/) corporate learning landing page. Built for the **Full Stack Developer Intern Assignment**.

---

## 📌 Table of Contents
1. [Live Links](#-live-links)
2. [Tech Stack](#-tech-stack)
3. [Step-by-Step Setup Instructions](#-step-by-step-setup-instructions)
4. [Deployment Guide (Vercel)](#-deployment-guide-vercel)
5. [Approach & Architecture](#-approach--architecture)
6. [Folder Structure](#-folder-structure)
7. [AI Usage Explanation](#-ai-usage-explanation)
8. [Features Implemented](#-features-implemented)
9. [Improvements With More Time](#-improvements-with-more-time)

---

## 🚀 Live Links

- **Live Deployed Application**: https://acd-gules.vercel.app/
- **GitHub Repository**:https://github.com/ChandanMandal20052023/ACD

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, Server & Client Components)
- **Language**: TypeScript (Strict mode enabled)
- **Styling**: Tailwind CSS (Custom design tokens, glassmorphism, responsive grid breakpoints)
- **Icons**: Lucide React (`lucide-react`)
- **API Handler**: Next.js Route Handlers (`POST /api/leads` and `GET /api/leads`)
- **Deployment**: Vercel

---

## ⚙️ Step-by-Step Setup Instructions

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js**: `v18.17.0` or higher
- **npm**: `v9.0.0` or higher (or `yarn` / `pnpm`)
- **Git**

---

### Step 1: Clone the Repository
Open your terminal and run:
```bash
git clone https://github.com/ChandanMandal20052023/ACD
cd ACD
```

---

### Step 2: Install Dependencies
Install all required project dependencies:
```bash
npm install
```

---

### Step 3: Run the Development Server
Start the local Next.js development server:
```bash
npm run dev
```
Open your browser and navigate to **`http://localhost:3000`**.

---

### Step 4: Verify Type Check & Linting
Ensure there are zero TypeScript compile errors or ESLint warnings:
```bash
# Run TypeScript compilation check
npx tsc --noEmit

# Run ESLint check
npm run lint
```

---

### Step 5: Test Production Build
To test the optimized production build locally:
```bash
# Build production bundle
npm run build

# Start production server
npm start
```

---

## 🌐 Deployment Guide (Vercel)

### Step-by-Step Vercel Deployment:

1. **Commit and Push Code to GitHub**:
   ```bash
   git add .
   git commit -m "feat: complete Accredian Enterprise landing page refactoring"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/new).
   - Select **Import Project** and authorize your GitHub repository.

3. **Configure Project Settings**:
   - **Framework Preset**: Next.js (Auto-detected)
   - **Build Command**: `next build` (Auto-detected)
   - **Output Directory**: `.next` (Auto-detected)
   - **Environment Variables**: None required (uses Next.js Route Handlers).

4. **Deploy**:
   - Click **Deploy**. Vercel will compile the Next.js static pages and route handlers in under 1 minute.

---

## 💡 Approach & Architecture

1. **Modular UI Primitives**: 
   Abstracted repetitive elements into reusable components located under `@/components/ui` (`Button.tsx`, `SectionHeading.tsx`), promoting Single Responsibility Principle and UI consistency.

2. **Data-Driven Section Rendering**:
   Separated content copy and structural layout. All text, features, statistics, FAQs, and testimonials live in [`lib/site-data.ts`](file:///c:/Users/chand/OneDrive/Desktop/ACD/lib/site-data.ts) with strict TypeScript types imported from [`types/index.ts`](file:///c:/Users/chand/OneDrive/Desktop/ACD/types/index.ts).

3. **Decoupled API & Server Validation**:
   The lead submission route handler (`app/api/leads/route.ts`) delegates input sanitization and email validation to a standalone module ([`lib/validations/lead.ts`](file:///c:/Users/chand/OneDrive/Desktop/ACD/lib/validations/lead.ts)).

4. **Performance Optimization**:
   Migrated raw images to Next.js `<Image />` with `fill`, custom `sizes` attributes, priority LCP loading, and layout shift (CLS) prevention.

5. **Accessibility (WCAG 2.1 Compliance)**:
   Added `<SkipToContent />` for keyboard navigation, ARIA accordion controls (`aria-expanded`, `aria-controls`, `role="tablist"`), and form field error announcements (`aria-invalid`, `aria-describedby`).

---

## 📂 Folder Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.ts        # Lead submission API Route Handler
│   ├── globals.css             # Tailwind layer directives & custom utilities
│   ├── layout.tsx              # Root layout, metadata & viewport settings
│   ├── not-found.tsx           # Custom 404 page
│   └── page.tsx                # Main landing page entry point
├── components/
│   ├── ui/
│   │   ├── Button.tsx          # Reusable polymorphic Button & Link component
│   │   └── SectionHeading.tsx  # Centralized section title & eyebrow
│   ├── AccredianEdge.tsx       # Accredian Edge features grid
│   ├── CATFramework.tsx        # CAT framework step process
│   ├── CourseSegmentation.tsx  # Course cards with Next.js Image optimization
│   ├── CTABanner.tsx           # Enterprise call-to-action banner
│   ├── DomainExpertise.tsx     # Domain specialization hub
│   ├── FAQ.tsx                 # Categorized FAQ accordion with tabs
│   ├── Footer.tsx              # Footer navigation links & copyright
│   ├── Hero.tsx                # Hero section with priority image
│   ├── HowWeDeliver.tsx        # Delivery methodology steps
│   ├── LeadForm.tsx            # Lead form with client-side validation
│   ├── Navbar.tsx              # Sticky header with mobile drawer
│   ├── Partners.tsx            # Partner logo showcase grid
│   ├── SkipToContent.tsx       # Accessibility keyboard skip link
│   ├── SkillEnhancement.tsx    # Audience program target card
│   ├── Testimonials.tsx        # Testimonial showcase cards
│   └── TrackRecord.tsx         # Track record metric counters
├── lib/
│   ├── icon-map.tsx            # Dynamic Lucide icon mapper
│   ├── site-data.ts            # Strongly-typed content store
│   └── validations/
│       └── lead.ts             # Input sanitization & regex validation
├── types/
│   └── index.ts                # Centralized TypeScript interfaces
├── .eslintrc.json              # Next.js ESLint configuration
├── .gitignore                  # Git ignore patterns
├── next.config.js              # Next.js configuration & image domains
├── tailwind.config.ts          # Tailwind theme extensions & box shadows
└── tsconfig.json               # TypeScript compiler config
```

---

## 🤖 AI Usage Explanation

### Where AI (Antigravity AI) Helped:
- **Scaffolding & Architecture Audit**: AI assisted in breaking down visual sections from reference layouts into Next.js App Router components and identifying missing configurations (`.eslintrc.json`, centralized types in `@/types`).
- **Accessibility & Validation Enhancements**: AI suggested WCAG ARIA standards (`aria-expanded`, `aria-controls`, `aria-describedby`) and decoupled validation helper logic for the Next.js API route.
- **Image Optimization**: Assisted in replacing standard `<img>` tags with Next.js `<Image />` components and priority attributes.

### What Was Manually Modified & Enhanced:
- **Design System & Styling**: Tuned Tailwind design tokens, gradients, backdrop glassmorphism, responsive grid breakpoints (`sm:`, `md:`, `lg:`), and hover states.
- **Form State & Field Validation**: Customized real-time field error messaging, status indicators, and button loading spinners in `LeadForm.tsx`.
- **Quality Assurance**: Verified TypeScript compilation (`npx tsc --noEmit`), ESLint checks (`npm run lint`), and production build generation (`npm run build`).

---

## ⭐ Features Implemented

- [x] **Hero Section**: Priority LCP image, gradient headline, key highlights, and primary CTAs.
- [x] **Track Record**: Key metrics and student training counters.
- [x] **Partner Logos**: Enterprise client showcase.
- [x] **Accredian Edge**: Strategic corporate learning feature grid.
- [x] **Domain Expertise**: Specialization hub cards with hover elevation.
- [x] **Course Segmentation**: Customized program categories using Next.js `Image`.
- [x] **Strategic Skill Enhancement**: Program audience segment cards.
- [x] **CAT Framework**: Interactive step process visualization.
- [x] **How We Deliver Results**: 3-step structured delivery methodology.
- [x] **Categorized FAQs**: Accordion with tabbed category switching and ARIA controls.
- [x] **Client Testimonials**: Partner testimonial cards.
- [x] **CTA Banner**: Enterprise lead conversion banner.
- [x] **Navigation & Footer**: Sticky navigation header with mobile drawer toggle.
- [x] **⭐ Bonus Lead Capture Form**: Form submitting to `/api/leads` route handler with validation and status feedback.

---

## 🔮 Improvements With More Time

- **Backend Integration:** Connect the lead submission API to a PostgreSQL database using Prisma or Supabase to persist form submissions instead of using a mock endpoint.

- **Admin Dashboard:** Build a simple dashboard to view, search, and manage submitted leads with pagination and filtering.

- **Enhanced User Experience:** Add smooth scroll-based animations and page transitions using Framer Motion while maintaining good performance and accessibility.

- **Comprehensive Testing:** Introduce unit tests for reusable components and end-to-end testing with Playwright to verify navigation, form submission, and FAQ interactions.

- **Performance & SEO:** Further optimize Lighthouse scores through image optimization, code splitting, metadata enhancements, sitemap generation, and structured data for better search visibility.

- **Scalability:** Integrate a production-ready backend (such as Django REST Framework or Next.js with PostgreSQL) to support authentication, lead management, and future enterprise features.
