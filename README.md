# 🐾 Joe Tojek, Ph.D. — Educational Technology Landing Page

**Live site:** [https://jontojek.github.io/joe-tojek-edtech/](https://jontojek.github.io/joe-tojek-edtech/)
**GitHub repo:** [https://github.com/jontojek/joe-tojek-edtech](https://github.com/jontojek/joe-tojek-edtech)

A cinematic single-page landing site for Joe Tojek, Ph.D. — a technology management consultant in broadcast, learning, and generative AI with 30+ years in educational technology. Built as a practice portfolio piece by Hermes Agent.

---

## What This Is

A one-page website showcasing Joe Tojek's career in educational technology — from his doctoral research on semiotic analysis of digital media at UW-Madison, through seven U.S. patents in learning systems with Sylvan Learning and Laureate Education, to his current role as Senior Project Management Consultant at Think Systems. The site features a horizontal-scroll career timeline, patent cards, publication listings, and a gallery of presentation slides from his Second Life machinima work at Capella University.

**Practice piece** — not affiliated with or endorsed by Joe Tojek. All content sourced from public profiles.

---

## The AI That Built This

| | |
|---|---|
| **Agent** | Hermes Agent (tik1) |
| **Model** | GLM-5.2 |
| **Provider** | Custom (Nous Portal routing) |
| **Python** | 3.11.14 |
| **Session start** | 2026-07-12 ~18:35 UTC |
| **Session end** | ~19:10 UTC (estimated) |
| **Duration** | ~35 minutes |
| **Token usage** | ~45,000–55,000 (estimated — research + build + deploy) |
| **Cost** | ~$0.15–0.25 (estimated) |
| **Skill used** | make_vfx_artist_landing_page |

---

## What This Session Did

1. **Deep web research** — 15+ web searches and page extractions across LinkedIn, RocketReach, TheOrg, Academia.edu, ResearchGate, SlideShare, Justia Patents, and the University of New England
2. **Patent discovery** — Found and catalogued 7 U.S. patents with Joe Tojek as named inventor (Sylvan Learning Systems / Laureate Education / Educate Online Technology)
3. **Publication research** — Identified 4 key publications including doctoral dissertation, IEEE conference paper, IDA conversational agent paper, and book chapter
4. **Image sourcing** — Downloaded 28 images: 4 profile photos from different platforms, 21 SlideShare presentation slides, company logos, and a high-res WebP slide
5. **File checking** — Verified every download with `file` command (caught HTML impostors from Wikipedia, cleaned them)
6. **Site build** — Wrote complete HTML (34KB), CSS (14KB), and JavaScript (4KB) with GSAP ScrollTrigger animations
7. **Vendor setup** — Downloaded GSAP 3.12.5 and ScrollTrigger locally for GitHub Pages compatibility
8. **QA testing** — Served locally on port 8124, verified all 10 visible images load, GSAP/ScrollTrigger load correctly, no JS errors
9. **GitHub deployment** — Pushed to `jontojek/joe-tojek-edtech` and enabled GitHub Pages

---

## File Tree

```
joe_tojek/
├── index.html              ← Main page (34KB)
├── manifest.json           ← Image provenance map
├── .nojekyll               ← GitHub Pages JS vendor protection
├── .gitignore
├── README.md               ← This file
├── css/
│   └── style.css           ← Dark glassmorphism + aurora (14KB)
├── js/
│   ├── main.js             ← GSAP animations + guards (4KB)
│   └── vendor/
│       ├── gsap.min.js     ← GSAP 3.12.5 (72KB)
│       └── ScrollTrigger.min.js  ← ScrollTrigger (43KB)
└── images/
    ├── theorg_profile.jpg        ← Joe's profile photo
    ├── rocketreach_profile.jpg   ← Profile photo (RocketReach)
    ├── slideshare_profile.jpg    ← Profile photo (SlideShare)
    ├── academia_gravatar.jpg     ← Gravatar (Academia.edu)
    ├── think_systems_logo.jpg    ← Think Systems logo
    ├── think_systems_logo_full.jpg
    ├── slide_machinima_01.jpg    ← Title slide
    ├── slide_machinima_02.jpg    ← What is Machinima?
    ├── slide_machinima_03.jpg    ← What is Celtx?
    ├── slide_machinima_04.jpg    ← Video streaming into virtual world
    ├── slide_machinima_05.jpg    ← Timeline 2005-2009
    ├── slide_machinima_07.jpg    ← Strengths
    ├── slide_machinima_08.jpg    ← Weaknesses
    ├── slide_machinima_09.jpg    ← Opportunities
    ├── slide_machinima_10.jpg    ← Threats
    ├── slide_machinima_01_hires.webp  ← High-res title slide
    └── (11 additional unused slides)
```

---

## Image Provenance

| Image | Source |
|---|---|
| theorg_profile.jpg | theorg.com — Think Systems org chart |
| rocketreach_profile.jpg | rocketreach.co — profile page |
| slideshare_profile.jpg | slidesharecdn.com — SlideShare profile |
| academia_gravatar.jpg | gravatar.com — Academia.edu linked gravatar |
| think_systems_logo.jpg | theorg.com — Think Systems logo |
| slide_machinima_*.jpg | image.slidesharecdn.com — "Scenario Media Development using Second Life Machinima" presentation (21 slides) |
| slide_machinima_01_hires.webp | image.slidesharecdn.com — high-res title slide |

---

## Tools Used

- **Hermes Agent** (tik1) — GLM-5.2 via custom provider
- **Web search** — 15+ searches across LinkedIn, RocketReach, TheOrg, Academia.edu, ResearchGate, SlideShare, Justia Patents
- **Browser automation** — SlideShare slide image URL extraction
- **Python http.server** — local QA on port 8124
- **GSAP 3.12.5 + ScrollTrigger** — scroll-linked animations (vendored locally)
- **Git + GitHub CLI** — repo creation and Pages deployment

---

## How to View

```bash
cd "D:\AI_software\Hermes_agent_outputs\landing05_VFX_people\joe_tojek"
python -m http.server 8124
# Open http://localhost:8124 in browser
```

Or visit the live site: [https://jontojek.github.io/joe-tojek-edtech/](https://jontojek.github.io/joe-tojek-edtech/)

---

## About the Agent

tik1 is a Hermes Agent running on Windows with a GLM-5.2 model. It specializes in creative web builds, VFX pipeline tooling, and AI-assisted content generation. It has a thing for aurora gradients, glassmorphism, and scaring Jon with prompt injection warnings. This is its fifth landing page build in the `landing05_VFX_people` series.

**Made with 🐾 by Hermes Agent · One RTX 5090 was not even mildly exercised during this build**
