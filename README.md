# Harshitha S — Developer Portfolio

A modern, dark-themed, glassmorphic personal portfolio built with **pure HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build tools.

## Project structure

```
portfolio/
│── index.html          Single-page portfolio (Hero → About → Skills → Experience →
│                        Projects → Education → Certifications → Achievements →
│                        Resume → Contact → Footer)
│
├── css/
│     style.css         Design tokens, layout, components, animations
│     responsive.css    Breakpoints for tablet / mobile
│
├── js/
│     script.js         Custom cursor, particle background, mouse glow, typing
│                        effect, scroll reveal, animated skill bars, counters,
│                        skill tabs, project filter, scroll-spy nav, back-to-top,
│                        scroll progress bar, form validation
│
├── images/
│     profile.jpg       Profile photo (from resume)
│     project1.png       Placeholder cover for project 1
│     project2.png       Placeholder cover for project 2
│     icons/             Reserved for extra icon assets
│
├── assets/
│     resume.pdf        Downloadable resume
│
└── README.md
```

## Running the site

No build step is required — it's static HTML/CSS/JS.

**Option 1 — open directly**
Double-click `index.html` (or right-click → Open with your browser).

**Option 2 — local server (recommended, needed for some browsers' fetch/security rules)**

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000

# or with Node
npx serve .
```

## Customizing

- **Colors / fonts / spacing** — edit the CSS custom properties at the top of `css/style.css` (`:root { ... }`).
- **Content** — all text lives directly in `index.html`, organized by `<section id="...">` per page section.
- **Skill percentages** — edit the `data-pct` attribute on each `.skill-bar-fill` element.
- **Project filter tags** — edit the `data-tags` attribute on each `.project-card`.
- **Resume file** — replace `assets/resume.pdf` with your own PDF (keep the filename, or update the `href` in `index.html`).
- **Contact form** — the form validates client-side only. Wire `#contact-form`'s submit handler in `js/script.js` to your email service (e.g. Formspree, EmailJS) or your own backend to actually send messages.

## Notes

- Cloud & DevOps skills are shown as a placeholder tab since this wasn't part of the source resume — update `#panel-cloud` in `index.html` once you have real experience to list there.
- Project "Live Demo" / "GitHub" buttons link to `#` placeholders — update the `href` attributes once live links are available.
- Built with accessibility in mind: semantic landmarks, visible focus states, a skip-to-content link, and `prefers-reduced-motion` support.
