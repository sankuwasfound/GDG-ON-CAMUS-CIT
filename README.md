# GDGoC CIT Website

A static, front-end website for Google Developer Groups on Campus — Cambridge Institute of Technology.

## Run locally

1. Extract the ZIP.
2. Open the extracted project folder in PowerShell or VS Code.
3. Run:

```powershell
npm run dev
```

4. Open the local URL shown in the terminal (normally `http://localhost:4173`).

No `npm install` step is required; the project uses Node.js built-ins only. Make sure the terminal is in the same folder as `package.json` before running the command.

## Production build

```bash
npm run build
```

The static output is generated in `dist/`. Deploy the contents of that folder to any static hosting provider.

## Current design details

- Original supplied GDG CIT logo, wordmark and favicon assets.
- Patterned GDG CIT wordmark loader based on the supplied reference; the full wordmark is enlarged, the loader slides up from the bottom, holds for about 2.2 seconds, then slides away to reveal the homepage. Includes a first-paint cover, reduced-motion support and a four-second failsafe.
- Main hero preview uses the requested #f8d8d8 background and has no decorative symbol overlay. The same low-opacity coding-symbol artwork remains on the team and footer backgrounds.
- DevFest poster cube artwork featured in the home hero, with gentle floating motion and pointer-responsive tilt.
- Five colour-coded horizontal team panels with complete, readable leadership cards.
- Distinct section colours from the hero through the footer.
- Full team and event detail views, people directory, leadership, event archive, partner links, FAQ and email-based contact form.
- Responsive mobile layout and swipeable team panels.

All site content and interactions are client-side. There is no backend or database.


The startup screen uses a black background, a larger transparent GDG CIT wordmark, eighteen individually placed coding symbols from the supplied elements sheet, arranged around the perimeter with the centre kept clear, and a solid-white progress bar. It holds for about 2.3 seconds, then splits open from the centre to reveal the homepage (about 3 seconds overall).
