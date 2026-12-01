# RC Strain Diagram Calculator

A small tool for solving and drawing the reinforced-concrete strain
diagram used when estimating crack length / beam performance.

**Live web version:** _[RC-Strain-Diagram-Calculator](https://asaiko.work/rcsd-calculator/)_

The Quick access menu is shared with the portfolio homepage and FBD Solver and
requires an internet connection. It loads from
`/assets/` on asaiko.work; update
`assets/quick-access.html` in the homepage project to change the menu for all
three pages.

## What it does

- Enter any 2 of εc, εd, Lcr (plus d, H, εfr) — the third is solved for you.
- Use the “+ Add strain point” button to add any number of optional εs1, εs2,
  … depth readouts measured from the top; these readouts do not affect the solution.
- Live diagram preview in the browser.
- Download button generates a  script that draws the
  same diagram straight into a running AutoCAD.

## Files

| File                     | What it's for                                                               |
| ------------------------ | --------------------------------------------------------------------------- |
| `index.html`           | Web calculator interface and live preview                                   |
| `RCSD-calculator.css`  | Calculator-specific styling; shared design tokens load from the main site   |
| `RCSD-calculator.js`   | Calculator logic and AutoLISP export                                        |
| `strain_input_form.py` | Desktop version (tkinter GUI), same math, can also send to AutoCAD directly |
| `requirements-desktop.txt`| Python packages needed for the desktop version                              |

## Running the desktop version

```
pip install -r requirements-desktop.txt
python strain_input_form.py
```

AutoCAD must already be open for the "Send to AutoCAD" button to work.

## Background / citation

The strain-diagram / crack-length relationship this tool is based on comes from:

R. Djamaluddin, R. U. Latief, Fakhruddin, K. Yamaguchi, and A. Setiawan,
"Development of Performance Parameters for the Assessment of Reinforced
Concrete Bridge Girder Beams," *Engineering, Technology & Applied Science
Research*, vol. 16, no. 1, pp. 32074–32080, Feb. 2026.
DOI: [10.48084/etasr.15826](https://doi.org/10.48084/etasr.15826)

(Licensed under CC BY 4.0 — used here for reference, not reproduced.)

## Acknowledgment

This project was built with the help of Claude and GitHub Copilot in VS Code.

## License

MIT — see [LICENSE](LICENSE).

## Deploy (Cloudflare Workers)

Live at https://asaiko.work/rcsd-calculator/. Cloudflare Workers Builds runs `npx wrangler deploy` on every push to `main`.
`wrangler.jsonc` runs `node scripts/build-cloudflare.mjs`, which copies the site into `dist/rcsd-calculator/`, and sets the route `asaiko.work/rcsd-calculator*`. Old `asaiko.org` addresses are redirected by a Cloudflare Redirect Rule.
When you add a new file the site needs, add it to the list in `scripts/build-cloudflare.mjs`.
