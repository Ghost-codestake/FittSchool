# FITT Global School — React + Tailwind Rebuild

A React + Vite + TailwindCSS rebuild of the FITT Global School website. All original
sections and animations are preserved; the **Hero is redesigned as an auto image
carousel**, and three sections use new layouts (see below).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into /dist
npm run preview
```

> Requires Node.js 18+.

## Tech

- **React 18** + **react-router-dom** (6 pages)
- **Vite** build tooling
- **TailwindCSS** (config in `tailwind.config.js`, brand tokens under `theme.extend`)

## Structure

```
src/
  main.jsx                App entry (Router)
  App.jsx                 Routes + layout
  index.css               Tailwind directives + base styles
  data.js                 Single source of content + image URLs
  hooks/
    useInView.js          Scroll-reveal observer
    useCountUp.js         Animated counters
  components/
    ui/                   Container, Button, Eyebrow, SectionHeading,
                          Reveal, Carousel, VerticalMarquee, Stat
    cards/                FeatureCard, WhyCard, VMGCard, EventRow,
                          TestimonialCard, PostCard, InfoCard
    layout/               Navbar, Footer, Brand, PageHero, ScrollToTop
    Faq.jsx  ContactForm.jsx
  sections/               Hero, Nurturing, History, Features, WhyUs,
                          WhatWeStandFor, Director, Events, Testimonials,
                          LatestBlogs, GalleryPreview, ContactSection,
                          FaqSection, AdmissionCTA
  pages/                  Home, About, Event, Gallery, Blog, Contact
```

## New / changed layouts

- **Hero** — auto-rotating crossfade image carousel (`heroSlides`), **no dots**.
  Component: `components/ui/Carousel.jsx`.
- **Nurturing section** — two images on the left and right with the wording centred
  between them (`sections/Nurturing.jsx`).
- **What We Stand For** — Vision / Mission / G-CERT cards aligned on the left, with a
  vertical image **marquee scrolling bottom-to-top** on the right
  (`components/ui/VerticalMarquee.jsx`, animation `marquee-up` in the Tailwind config).
- **School Events** — content aligned left with an **auto-changing image carousel** on
  the right (`sections/Events.jsx`).

## Reusable components

`Carousel` and `VerticalMarquee` are generic — pass any image array. `Button`,
`SectionHeading`, `Reveal`, `Stat` and all card components are used across multiple pages.

## Swap before going live

1. **Images** — random `picsum.photos` placeholders. Replace URLs in `src/data.js`
   (carousels: `heroSlides`, `eventSlides`; marquee: `marqueeImages`; two-image section:
   `nurturingImages`). Tip: put real files in `public/` and reference as `/photo.jpg`.
2. **Font** — set to **Poppins** (closest match to the live site). Change the Google
   Fonts `<link>` in `index.html` and `fontFamily.sans` in `tailwind.config.js`.
3. **Brand colors** — under `theme.extend.colors` in `tailwind.config.js`.
4. **Contact form / newsletter** — front-end only; wire `submit()` / `subscribe()` to
   your email service or backend.
5. **Carousel/marquee speed** — `interval` prop on `Carousel`, `duration` prop on
   `VerticalMarquee` (or the `marquee-up` animation timing in the config).

## Accessibility / motion

`prefers-reduced-motion` is respected — carousels stop auto-advancing, the marquee
pauses, and scroll reveals show immediately.
