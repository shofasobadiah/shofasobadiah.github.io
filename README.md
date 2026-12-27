# Shofas Faith Obadiah: Data Analyst Portfolio

A static portfolio with four case studies, live Power BI reports, PDF reports and a resume.

## Technology
HTML, CSS and vanilla JavaScript. No build step, frameworks or libraries. Live reports are hosted by Microsoft Power BI Service.

## Structure
    index.html      Home page, contact links, icons, floating buttons
    css/styles.css  Base layout and case-study components
    css/theme.css   Dark and light themes, hero spacing, buttons
    js/data.js      Project content and links
    js/app.js       Cards, case-study routing, hero chart, lightbox, theme
    assets/         Resume, report PDFs, WebP screenshots, icons

## Run locally
Run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Deploy with GitHub Pages
Upload the contents of this folder to your repository root (for `shofasobadiah.github.io`, use a repository with that name). In Settings, Pages, deploy from the `main` branch, root folder. When updating an existing repository, delete the old `js/*-demo.js` and `js/*-data.js` files (not `js/data.js`).

## Projects
Each entry in `window.PROJECTS` in `js/data.js` has `id`, `title`, `tag`, `problem`, `objective`, `contribution`, `tools`, `img`, `case`, `shots`, `links`, `github` and optionally `powerbi`. Cards and `#/case/<id>` pages are generated from it.

- **Power BI URL:** edit `powerbi`. Without it, no live button is shown. Check new links in a private window.
- **Screenshots:** add compressed WebP files to `assets/`, then list them in `shots` as `{src, alt, cap}`.
- **PDF report:** add the file to `assets/` and list it in `links` as `{t, h}`.
- **GitHub:** edit `github`. An empty value shows an inactive button.

The hero chart's figures are typed into `SETS` and `F` in `js/app.js`; update them separately.

## Profile photo
The About section uses `assets/shofas-profile.jpg`. Replace the file to change it, and update `width` and `height` in `index.html` if the proportions differ.

## Themes
The header button switches light and dark. The choice is saved in localStorage; with no saved choice, the system setting applies.

## Contact and social links
Edit these in `index.html`: email shofasfaith@gmail.com, phone and WhatsApp +234 816 707 9659, LinkedIn (obadiah-shofas-6b3953249), GitHub (shofasobadiah), X (SF_Obadiah).
