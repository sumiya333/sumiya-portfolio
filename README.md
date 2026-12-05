# Sumiya Aktar — Personal Portfolio

A minimalist, editorial personal portfolio website built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- Pure white (`#FFFFFF`) & soft grey (`#F8F9FA`) editorial palette with muted navy (`#1E3A5F`) accents
- Sticky responsive navigation with `SA` monogram, mobile drawer, and scroll progress indicator
- Reduced-motion accessibility (`prefers-reduced-motion` & Framer Motion `useReducedMotion`)
- Centralized editable configuration in `src/data/portfolio.ts`
- Fictional sample financial report demonstration modal (Income Statement & Bank Reconciliation)
- SEO metadata and custom `SA` SVG favicon

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Customize

All personal details, links, experience, skills, education, and languages live in **`src/data/portfolio.ts`**:

1. **Profile Photograph:** Save your photo to `public/images/profile.jpg` and set `profileImage: "/images/profile.jpg"` in `src/data/portfolio.ts`.
2. **Contact Links:** Update `links.email`, `links.linkedin`, or `links.github` in `src/data/portfolio.ts`.
3. **Employer & Dates:** Replace `[Employer Name — Editable Placeholder]` and `[Start Date] – [End Date / Present]` in `experiences`.
4. **Skills & Software:** Add or edit items in `skillCategories` and `softwareTools`.

## Deploy to GitHub & Vercel

1. Create a repository named `sumiya-portfolio` on GitHub (`https://github.com/sumiya333`).
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/sumiya333/sumiya-portfolio.git
   git push -u origin main
   ```
3. Go to [https://vercel.com/sumiya333](https://vercel.com/sumiya333), click **Add New → Project**, import `sumiya-portfolio`, and click **Deploy**. Future pushes to `main` will automatically deploy.
