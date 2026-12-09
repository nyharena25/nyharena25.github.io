<div align="center">

# Ny Harena RAVELOMANANTSOA

**Systems, Full-Stack & Local AI Engineer** · B.Tech CSE student · Malagasy, based in India

### [nyharena25.github.io](https://nyharena25.github.io/)

</div>

---

## About this site

This is the source of my personal portfolio. It shows the projects I have shipped across Linux desktops,
full-stack and mobile apps, DevOps pipelines, and local AI, with the real stack, screenshots, and links for each.

I grew up in Madagascar and moved to India for my Computer Science degree. I work in Malagasy, French,
and English, and I like opening systems up, breaking them on purpose, and putting them back together cleaner.

## What's inside

| Section | What it shows |
|---|---|
| **Hero** | Name, role, and a quick intro, with two pixel cats that run away from your cursor |
| **About** | My story, languages, hobbies, and what I enjoy building most |
| **Projects** | 8 shipped projects as Linux-style windows: problem, stack, highlights, screenshots, and repo links |
| **Skills** | A "tooling audit" of 48 tools in 6 areas, each linked to the projects that use it |
| **Contact** | A message form, social links, and an interactive 3D cat you can pet |

### Featured projects

| Project | Area |
|---|---|
| **0xTsoa**: reproducible registry of 173+ Linux desktop setups, with a safe install CLI/TUI | Systems & OS |
| **ZeroOS / ZeroAI**: AI-native personal Linux OS (Fedora bootc) with a local Rust agent runtime | Systems & OS |
| **Ny-Flow**: Ubuntu desktop redesign for GNOME Shell 46/50, with a GTK4 app suite | Systems & OS |
| **Ek-Ambulance**: emergency medical dispatch platform, with the rules enforced in PostgreSQL + PostGIS | Full-Stack & Mobile |
| **SewaSync**: on-demand emergency home-services platform (SIH 2026) | Full-Stack & Mobile |
| **Happy Monitor**: local-LLM observability with an end-to-end gated CI/CD pipeline | DevOps & Cloud |
| **AI Carbon Footprint Manager**: agent-based platform for corporate carbon (GHG Protocol) reporting | AI & Tools |
| **Merge Auditor**: `git merge --dry-run` for software architecture: checks two repos before merging | AI & Tools |

## Built with

- **React 19** and **TypeScript** (strict mode)
- **Vite** for development and builds
- **Tailwind CSS v4** with a custom palette taken from my "I'm ok!" cat illustration
- **GSAP** with ScrollTrigger for scroll animations
- **Three.js** for the 3D background and the interactive cat
- **Phosphor Icons**
- **FormSubmit** to deliver contact messages, with a mail-app fallback

## Design and quality notes

- **Respects reduced motion:** every animation turns off for visitors who ask their system for less motion.
- **Mobile first:** the project stack becomes a normal scrolling list on phones and tablets.
- **Light on the network:** images are WebP (about 0.9 MB in total) and screenshots load only when needed.
- **Light on the device:** animation loops pause off-screen, and scrolling doesn't re-render the page.
- **Accessible:** labelled form fields, an error summary, visible focus rings, and alt text on images.

## Project layout

```
src/
  App.tsx            page layout and section animations
  components/        one file per section or interactive piece
  data/portfolio.ts  all content: profile, projects, skills, contacts
  styles/index.css   theme colours, fonts, and shared styles
public/assets/       images served by the site (WebP)
assets-src/          original full-size images
.github/workflows/   automatic deploy to GitHub Pages
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages with GitHub Actions.

## Contact

- **Email:** rnyharena25@gmail.com
- **GitHub:** [nyharena25](https://github.com/nyharena25)
- **GitLab:** [nyharena25](https://gitlab.com/nyharena25)
- **LinkedIn:** [rnyharena-dev](https://www.linkedin.com/in/rnyharena-dev)

## Copyright

© 2026 Ny Harena RAVELOMANANTSOA. **All rights reserved.**

This repository is public so the site can be hosted and the code can be viewed. It is **not** open source.
No license is granted to copy, modify, redistribute, or reuse the code, design, text, images, or
illustrations, in whole or in part, without my written permission. See [LICENSE](LICENSE).
