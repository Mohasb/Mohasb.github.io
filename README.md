# Muhammad Hicho Haidor · Portfolio

**English** · [Español](README.es.md)

[![Muhammad Hicho Haidor, software developer, with his projects MHCars and Modelia](og-image.jpg)](https://mohasb.github.io)

**Website:** [mohasb.github.io](https://mohasb.github.io)

Professional portfolio of Muhammad Hicho Haidor, software developer. It brings together my experience on enterprise projects for Iberdrola and Orange (NTT DATA), my education, and my two final projects, **MHCars** (web development degree) and **Modelia** (multiplatform development degree). Both projects can be tried live from the page itself, with nothing to install. Below them, recent personal projects such as **[Be Water](https://github.com/Mohasb/BeWater)** (water sports) and **[Pocopescas](https://github.com/Mohasb/PocoPescas)** (fishing log), built with Angular 22 and Supabase.

![Portfolio header: role, name, introduction and the showcase with MHCars and Modelia](docs/cabecera.jpg)

## What's inside

- **Built-in live demos.** Each project opens in a browser window inside the portfolio, in desktop or mobile view. The demos work without a server: a simulated backend answers in the same format as the real API.
  - [MHCars](https://mohasb.github.io/MHCars-React/): React and ASP.NET Core. Car rental and sales with a 3D showroom.
  - [Modelia](https://mohasb.github.io/modeliaWeb/): Flutter and Spring Boot. Cross-platform shop with a 3D viewer and augmented reality.
- **Header showcase:** both projects on video, MHCars in a browser window and Modelia in another window and on a phone.
- **Animated architecture diagrams** showing how requests travel between the frontend, the backend and the database of each project.
- **Preview videos** with chapters, recorded automatically from the real demos.
- **Bilingual (Spanish and English).** The language is picked automatically from the browser.
- **Light and dark mode**, plus an optional colour palette that changes on every visit, with WCAG contrast checked.
- **Accessible and lightweight.** Semantic HTML, keyboard navigation, `prefers-reduced-motion` support and a layout that adapts from 360 px.

## Technology

A static website with no frameworks and no build step. It is published as-is with GitHub Pages.

| Area | Technology |
|---|---|
| Web | HTML, CSS (design tokens and themes) and dependency-free JavaScript |
| Animations | Canvas 2D (hero background), SVG (diagrams) and video (project showcase) |
| Translations | JS dictionary loaded only when needed |
| Tooling | Node.js with Playwright and ffmpeg (videos and icons), Python (colour palettes) |

## Structure

```
index.html               The whole site: structure, styles and code
assets/i18n/en.js        English texts (Spanish lives in index.html)
img/                     Preview videos, still images and icons
site.webmanifest         Site name and icons on mobile
og-image.jpg             Image shown when the link is shared (LinkedIn, WhatsApp…)
tools/preview/           Video recording and icon generation
tools/paletas/           Colour palette generator
docs/guia.md             Maintenance guide (in Spanish)
docs/cabecera.jpg        Header screenshot for this README
```

## Running locally

Nothing to install. Open the folder in VS Code and use the **Live Server** extension, or any static server:

```bash
npx serve .
```

To maintain or extend the site, see the [maintenance guide](docs/guia.md) (in Spanish).

## Contact

[LinkedIn](https://www.linkedin.com/in/mhichohaidor) · [GitHub](https://github.com/Mohasb) · mhichoha@gmail.com
