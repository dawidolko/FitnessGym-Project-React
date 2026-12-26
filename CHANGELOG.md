# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## 2.0.3 (2026-12-26)

Price boxes that fit a narrow phone, and new pictures for shared links.

- The price boxes fit a narrow phone, so the page no longer scrolls sideways.
- Shared links have a new picture: the page itself above a band with the logo, the name and the address.

## 2.0.2 (2026-12-25)

The old look, tidied.

- The site is set in its own typefaces, the gaps between sections are smaller and unfinished texts are finished.

## 2.0.1 (2026-12-24)

This release describes FitnessGym as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- Home, about, shop, cart, blog, FAQ and contact pages
- A shop with 18 products and category filters; the cart is kept in the browser
- A blog with six articles and forms validated with Formik and Yup
- React 18, React Router 6, Sass and Framer Motion 10

### Links

- Live site: https://fitnessgym.dawidolko.pl
- Documentation: https://github.com/dawidolko/FitnessGym-Project-React/wiki

## 2.0.0 (2026-12-24)

### Added

- Home page with a running set: athlete, loaded barbell, repetition count and a board with sets, phase and rest.
- Workout builder with ten animated exercises, ready plans, totals, plans saved on the device, a link and a printed sheet.
- Full-screen timer that sets the pace, counts repetitions, runs the rest and notes finished trainings.
- One-rep max calculator with three named formulas, training weights and plates in kg and lb.
- Calorie calculator with the Mifflin-St Jeor equation written out step by step.
- Timetable of 22 classes with filters, a personal week, a warning about overlaps and a printable view.
- Light and dark theme, wide menus with pictures, a full-height menu on phones.
- Pictures for shared links for each area, structured data for questions, tools, articles and paths, `docs/seo.md`.
- Unit tests for all rules and checks over every page, run before each deployment.

### Changed

- New look: painted hall floor, Archivo in its wide cut, one set of controls on all pages.
- All six blog texts rewritten with tables, sources and links to the tools.
- The contact page leads to the author instead of made-up phone numbers and an address.
- The shop shows the price per kilogram and says that nothing is for sale.

### Fixed

- A trainer was shown under a name that did not fit the photograph.
- A damaged stored cart stopped the whole site from loading. It is now checked before use.

### Removed

- Invented reviews and partner logos.
- Eighteen packages, among them the animation, form, slider and icon libraries, and images no page used.

## 5.1 (2026-12-07)

FitnessGym prerenders every route, becomes an installable app with support links and gets an accessibility panel.

### Highlights
- Every route prerendered, with real addresses on GitHub Pages.
- Installable PWA with support links and a navbar support menu.
- Accessibility panel, skip link, single page heading and structured data.
- robots.txt and a sitemap.

### Added
- Web app manifest, service worker, install button, support links and a navbar support menu.
- Accessibility panel; skip link, single heading, canonical URL and structured data.
- robots.txt and a sitemap; font licence text and CREDITS.md.

### Changed
- Every route prerendered; the site meets the shared quality standard.
- CI moved to Node 20.
- README rewritten in the shared format, with a demo.

### Fixed
- Router routes are real addresses on GitHub Pages.
- The skip link moves focus and scroll to the content below the hero.
- Lockfile refreshed with npm audit fixes and synced for `npm ci`.

**Live demo:** https://fitnessgym.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/FitnessGym-Project-React/compare/ver5.0...ver5.1

## 5.0 (2026-02-15)

Deployment release: GitHub Actions publishing and WebP images.

### Highlights
- GitHub Actions workflow publishes the site to GitHub Pages.
- Images converted to WebP.
- README improvements.

### Added
- GitHub Actions deployment.

### Changed
- Images converted to WebP.
- README improved and its title formatting fixed.

### Fixed
- GitHub Pages deployment workflow.

**Live demo:** https://fitnessgym.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/FitnessGym-Project-React/compare/v4.0...ver5.0

## 4.0 (2025-05-28)

version 4.0
