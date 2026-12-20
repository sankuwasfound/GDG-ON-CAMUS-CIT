# GDGoC CIT — Neo-Brutalist Website

A local development build of the Google Developer Groups on Campus website for Cambridge Institute of Technology, Bengaluru.

## Run locally

1. Extract this ZIP.
2. Open the extracted **GDG-ON-CAMUS-CIT** folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```powershell
npm run dev
```

5. Open **http://localhost:4173** in your browser.

Use Node.js 18 or later. No `npm install` is required; the project uses Node.js built-ins only.

## Build the static site

```powershell
npm run build
```

The static site is written to `dist/`. To preview the built output locally:

```powershell
npm run preview
```

## What's in this redesign

- **Neo-Brutalist Halftone design system:** light-first colour palette, dotted section backgrounds, bold Syne headings, thick ink borders and offset shadows; includes a Light/Dark toggle.
- **Animated intro:** keeps the supplied GDG CIT loading animation, logo, progress sequence and curtain reveal.
- **Banner #4:** two continuous marquee rows moving in opposite directions, with GDG-colour pills and outlined domain messages.
- **Five-domain Bento Grid:** asymmetrical 7·5 / 4·4·4 layout, Tall Left alternative, switchable Web sticker, expandable focus tags and links into each real team roster.
- **Four organizer ID badges:** Kushal Gowder K, Sankarshan V Sastry, Fawaz Hussain and Shreya Upadhyay; real profile photos and social links, staggered/2×2 layouts, 3D tilt, glare and flip backs.
- **Faculty Advisor VIP pass** and mini ID-style cards for the people directory.
- **Existing site content:** five team rosters, member filters/search, six event cards and detail views, partners, FAQs, contact-to-Gmail form, social links and footer.
- **Responsive layout:** desktop, tablet and mobile breakpoints.

The source data and public assets are included. The website is frontend-only; the contact form opens a pre-filled Gmail draft and does not store submissions.

## Local-only copy

This ZIP is for local testing. It contains no Git history or remote repository configuration. Running it locally does not publish or deploy the website.
