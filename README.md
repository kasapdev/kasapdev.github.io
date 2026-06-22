# kasapdev — Developer Portfolio

> A premium, dependency-free personal portfolio for kasapdev, a front-end developer who builds fast, beautiful web tools with vanilla HTML, CSS & JavaScript.

## Overview

This is the source for **https://kasapdev.github.io** — a single-page developer portfolio built to Linear/Vercel/Raycast quality. It showcases who kasapdev is, the principles behind the work (zero frameworks, zero dependencies, maximum quality), and twelve shipped web tools. The page runs equally well by opening `index.html` directly from disk (`file://`) or hosted on GitHub Pages — no build step, no bundler, no external network calls.

## What it showcases

- A self-taught front-end developer who builds lightweight, accessible, high-performance web tools.
- 12 featured projects, each linking to a live demo and its source repository.
- The tech stack and engineering principles (performance, accessibility, clean code, zero dependencies).
- A clean, glassmorphic dark/light interface powered by a shared design system.

## Features

- **Sticky glass navbar** with smooth-scroll links and a scrolled-state blur after ~60px.
- **Animated hero** with a gradient headline, floating code-snippet card, dot-grid backdrop, and a bouncing scroll indicator.
- **About** section with four glass stat cards.
- **Featured Projects** auto-fit card grid (12 projects) with distinct inline SVG icons, tag chips, and Live Demo + Code links.
- **Tech Stack** pills plus a "What I focus on" panel.
- **Contact** card with GitHub and email actions.
- **Mobile hamburger drawer**, scroll-reveal animations, active-nav highlighting, and a back-to-top button.
- **Dark + light themes** persisted in `localStorage`, plus keyboard shortcuts and a help modal.

## Installation

No dependencies and no build step.

```bash
git clone https://github.com/kasapdev/kasapdev.github.io.git
cd kasapdev.github.io
# Open directly in your browser:
open index.html        # macOS
# or just double-click index.html
```

Live site: **https://kasapdev.github.io**

## Usage

Open the page and scroll. Use the navbar (or the mobile drawer on small screens) to jump between sections, toggle dark/light with the theme button, and open any project's Live Demo or Code link. Press <kbd>?</kbd> at any time for the keyboard shortcuts.

## Keyboard Shortcuts

| Shortcut | Action |
| -------- | ------ |
| <kbd>T</kbd> | Toggle dark / light theme |
| <kbd>P</kbd> | Jump to Projects |
| <kbd>C</kbd> | Jump to Contact |
| <kbd>G</kbd> | Back to top |
| <kbd>?</kbd> | Show keyboard shortcuts |
| <kbd>Esc</kbd> | Close dialogs / drawer |

## Screenshots

![screenshot](docs/screenshot-1.png)
![screenshot](docs/screenshot-2.png)

_Screenshots coming soon._

## Roadmap

- [ ] Add a project filter / search bar
- [ ] Per-project detail pages with screenshots
- [ ] A short "now" / changelog section
- [ ] Optional reduced-data mode for the animated backdrop

## License

MIT © kasapdev
