# Hypnocis Media – project rules

- Stack: Next.js (App Router) + TypeScript + Tailwind CSS. Animations: Framer Motion. Smooth scroll: Lenis. No other UI libraries unless asked.
- Source of truth for look and layout: `design/homepage-reference.html` (open it in the browser agent and compare) and the screenshots in `design/`.
- Font: Plus Jakarta Sans (next/font/google), weights 400/500/700/800.
- Colors (put in tailwind config / CSS variables):
  bg #F5F9FF, ink (text) #0F2342, muted #51607A, blue #2563EB, blue-dark #1D4ED8, teal #14B8A6, teal-dark text #0F766E, border #E3ECF8, card #FFFFFF.
  Brand gradient: 135deg #2563EB to #14B8A6. Dark band gradient: 135deg #0F2342 to #1E3A8A.
- Style: clean, classy, calm, lots of white space, 24px rounded cards, soft shadows, no neon, no dark mode.
- Logo: use `/public/icons/logo-mark.svg` next to the text wordmark "Hypnocis" (800 weight, tight tracking, teal dot over the i) and "MEDIA" (tiny, wide letter-spacing) below. Never redraw or alter the mark.
- Favicons: wire all files in `/public/icons/` in the layout metadata.
- Copy: keep the placeholder text in [BRACKETS] exactly until the owner supplies real content. Never invent statistics, clients, testimonials or blog posts.
- Accessibility: real buttons and links, labels on inputs, 4.5:1 text contrast, visible focus states.
- Responsive from 360px up. Page sections in this order: hero, client logo strip, results (animated counters), services grid, why choose us, process, featured case studies, industries, free audit band, AI-era marketing, testimonials, free tools (calculators), latest 3 blogs, FAQs, final CTA, footer.
- Build one section per component in `components/sections/`. Content in `content/*.ts` so it is easy to edit.
