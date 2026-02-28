# BioGrid Networks

**Subdomain:** biogrid.umanahsystems.com  
**Program:** BioGrid Networks — A Program of Umanah Systems Group  
**Purpose:** Distributed biological sensing infrastructure for remote industrial and defense environments.

---

## Project Goals

BioGrid Networks is a static informational website for the BioGrid program. It presents the program's infrastructure concept, system architecture (Edge Node + OS + Data Fabric), development status, deployment targets, and pilot engagement pathway.

The visual language is: **Industrial. Structured. Measured. Controlled. Government-ready.**

---

## Completed Features

- [x] Full single-page website (`index.html`) with all specified sections
- [x] Design system: `#F5F5F2` background, `#0B1F2D` navy, `#3E5C76` steel, `#8A4F2A` copper
- [x] IBM Plex Sans + Inter typography via Google Fonts
- [x] Font Awesome icons (centered, minimal)
- [x] Constrained 1100px container — never full-width
- [x] All sections fully center-aligned and symmetrical
- [x] Sticky navigation bar with scroll-spy active state
- [x] Mobile hamburger navigation
- [x] Smooth scroll with nav offset compensation
- [x] Fade-in observer with staggered siblings
- [x] Hero section with primary CTA ("Request Pilot Discussion")
- [x] The Problem section — three-column issue grid + callout block
- [x] What BioGrid Is — three-card system overview + scope exclusion block
- [x] How It Works — three-step connected block layout (Edge Node → OS → Data Fabric)
- [x] Development Stage — TRL 2–3 badge + four-item focus grid
- [x] Validation Targets — four-metric display grid
- [x] Deployment Focus — five-sector icon grid
- [x] Pilot Engagement — dark navy CTA section with secondary button ("Schedule Introductory Call")
- [x] Footer — navy background, Umanah Systems Group link (opens new tab), Privacy Policy link
- [x] Privacy Policy page (`privacy.html`) — nine structured sections, professional tone
- [x] Fully responsive — mobile layout mirrors desktop symmetry
- [x] All metadata, Open Graph tags, keywords populated
- [x] No gradients, no flashy animations, no full-width blocks

---

## File Structure

```
index.html              — Main program page
privacy.html            — Privacy Policy page
css/
  style.css             — Full design system + all component styles
  privacy.css           — Privacy page-specific styles
js/
  main.js               — Nav toggle, fade-in observer, scroll spy, year
```

---

## URI Summary

| Path             | Description                          |
|------------------|--------------------------------------|
| `/`              | Main BioGrid Networks page           |
| `/privacy.html`  | Privacy Policy page                  |
| `/#problem`      | The Problem section anchor           |
| `/#what-is`      | What BioGrid Is section anchor       |
| `/#how-it-works` | How It Works section anchor          |
| `/#development`  | Development Stage section anchor     |
| `/#validation`   | Validation Targets section anchor    |
| `/#deployment`   | Deployment Focus section anchor      |
| `/#pilot`        | Pilot Engagement CTA section anchor  |

---

## Design Tokens

| Token           | Value     | Usage                                   |
|-----------------|-----------|-----------------------------------------|
| `--color-bg`    | `#F5F5F2` | Page background                         |
| `--color-bg-alt`| `#F2F1EC` | Alternate section background            |
| `--color-navy`  | `#0B1F2D` | Nav, headers, footer, CTA buttons       |
| `--color-steel` | `#3E5C76` | Subheadings, icon color, highlights     |
| `--color-copper`| `#8A4F2A` | Section number labels, small dividers   |
| Container max   | `1100px`  | Constrained layout width                |
| Section padding | `96px`    | Top/bottom per section                  |

---

## Features Not Yet Implemented

- Contact / inquiry form with form submission endpoint
- Server-side email delivery for pilot inquiries
- CMS-driven content management
- Analytics integration (e.g., Google Analytics, Plausible)
- Multi-language support

---

## Recommended Next Steps

1. **Connect pilot inquiry CTA** — wire "Request Pilot Discussion" and "Schedule Introductory Call" buttons to a form or Calendly/Typeform embed
2. **Add analytics** — integrate privacy-respecting analytics (Plausible, Fathom) appropriate for a government-adjacent audience
3. **Add favicon** — create and reference a minimal `favicon.ico` / SVG favicon
4. **Update Privacy Policy contact details** — replace placeholder email with verified organizational contact
5. **SEO sitemap** — add `sitemap.xml` and `robots.txt` for search indexing

---

## Parent Organization

**Umanah Systems Group**  
https://umanahsystems.com
