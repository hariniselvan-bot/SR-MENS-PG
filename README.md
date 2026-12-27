# SR GENTS PG Frontend

Responsive HTML5, CSS3 and vanilla JavaScript website for SR GENTS PG under the SR GROUPS4U brand in Chennai. The visual identity retains burgundy, wine, sage green, champagne gold, warm ivory and charcoal, with the original SR GROUPS4U logo.

## Run locally

Serve this directory with any static web server:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/index.html`. No framework, package installation or build step is required.

## Four actual branches

The site presents exactly four independent branch destinations on the homepage:

1. Sri Krishna Nagar — Perumbakkam
2. Sekaran Nagar — Perumbakkam
3. Siruseri Nagar — Siruseri / Egattur
4. Keelpattur / Pattur

The two Perumbakkam branches have separate exterior photographs and separate galleries. The desktop dropdown and mobile accordion link directly to their respective homepage sections. No standalone branch-overview page is used.

## Pages

The website contains twelve pages:

- `index.html` — exterior-only editorial hero, company introduction, four branch cards, icon-only facilities preview, reasons and enquiry CTA
- `about.html` — company introduction, PG overview, four branch locations and commitment
- `facilities.html` — verified general facilities presented only with icons and text
- `gallery.html` — four separate five-image collections, twenty photographs total, with original-file lightboxes
- `tariff.html` — unchanged official PDF, Open/Download links and three exact page-preview fallbacks
- `contact.html` — two direct contacts and a minimal three-field enquiry flow
- `booking.html` — separate detailed PG enquiry integration shell with four branch choices
- `login.html`, `register.html` — clearly labelled authentication integration shells
- `dashboard.html`, `admin-dashboard.html` — integration shells without fabricated operational records
- `404.html` — branded error navigation

Removed page files and obsolete navigation links are not present.

## Navigation and visual system

Navigation order is Home, About Us, Facilities, Our Branches, Gallery, Tariff, Contact. The larger sticky header includes a 74-pixel desktop logo, readable navigation and separate Ramesh and Office telephone buttons.

The shared dropdown supports deterministic desktop click toggling, outside-click and Escape closure, arrow rotation, ArrowUp/ArrowDown, Home/End, focus restoration and a mobile tap accordion. It is implemented once in `js/navigation.js` and shared by every page.

The final presentation layer is `css/four-branch.css`. It includes the exterior-only landing composition, asymmetric four-card branch grid, icon-only facilities, separate editorial gallery grids, responsive PDF viewer, minimal contact layout and reduced-motion treatment.

## Image contract and source-resolution limitation

The verified upload sequence is recorded in `assets/images/branches/manifest.json`, including original filenames, dimensions, SHA-256 hashes and responsive variants.

Each branch directory contains:

```text
assets/images/branches/{branch}/{branch}-exterior.webp
assets/images/branches/{branch}/{branch}-01.webp … {branch}-05.webp
assets/images/branches/{branch}/originals/
```

- Four supplied exterior PNGs are used only for their assigned branches.
- Twenty supplied gallery JPEGs remain in their exact branch allocation and upload order.
- Original files are copied byte-for-byte and used as lightbox `data-full` targets.
- Full-size WebP display derivatives were created once at quality 94; smaller variants are generated only where the source is wider than the target.
- No source is upscaled, repeatedly recompressed, stretched, AI-replaced or substituted with stock imagery.
- Responsive `srcset`, `sizes`, native width/height attributes and below-the-fold lazy loading are enabled.
- Lightbox previous/next controls remain inside the selected five-image branch group.

All newly supplied photographs are between 720 and 1280 pixels wide. They are not genuine 4K sources and are not described as 4K. Higher-resolution originals are required if true 4K output remains a requirement.

## Official tariff document

The official document is stored at:

```text
assets/tariff/SR-GENTS-PG-Tariff-Dec-2026.pdf
```

SHA-256:

```text
05d4b969e3c86a3a320e41eb524d422fe7dc96f8f7d089e07f0714c8166b5ee7
```

The served PDF matches the uploaded file byte-for-byte. Its wording, figures, tables and formatting have not been edited. The three fallback previews under `assets/tariff/previews/` are direct page renders of that same PDF, not rewritten tariff content.

## Contacts and enquiry behavior

`js/config.js` centrally configures:

- Ramesh: `+91 98401 08472`, `tel:+919840108472`, `https://wa.me/919840108472`
- Office: `+91 93846 76700`, `tel:+919384676700`, `https://wa.me/919384676700`
- Email: `Srguesthouse2025@gmail.com`

`js/whatsapp.js` supplies the shared two-recipient dialog. Every general or branch enquiry offers Ramesh and Office WhatsApp. Messages open for customer review and are never sent automatically. Accommodation is never reserved automatically.

The Contact page form contains exactly Your Name, Email Address, Your Enquiry and one Send Now button. Valid submission reveals Send Through Gmail and Send Through WhatsApp. Gmail uses an encoded compose URL containing the customer's name, email and enquiry. WhatsApp opens the two-recipient selector with the same details. Opening a draft is not represented as successful delivery.

## Backend integration status

The detailed booking form keeps its separate `sr:email-submit` backend action. The minimal contact form exposes an optional `sr:backend-email-submit` hook. No request occurs while typing or during ordinary Gmail/WhatsApp preparation.

Configured endpoints are:

```text
POST /api/pg/enquiry
POST /api/pg/contact
POST /api/pg/booking-enquiry
```

A success acknowledgement is shown only after a successful server response. Real email delivery is not operational or claimed until a backend is connected and tested. Backend responsibilities include validation, notification delivery, spam/rate protection, appropriate origin/CSRF controls and secure secret management. Frontend JavaScript contains no SMTP passwords, API keys or email credentials.

## Authentication and dashboards

Login, registration and dashboard pages remain integration shells. They do not transmit credentials, create accounts, store passwords in localStorage or display fabricated customer, reservation, revenue or administrative data. Secure backend authentication and data services are still required.

## Verification completed

- 60 rendered page/viewport combinations passed across twelve pages at 1440, 1280, 768, 390 and 360 pixels.
- 164 interaction checks passed with zero console, page or HTTP errors.
- Every desktop and mobile branch destination, dropdown closure method, keyboard movement and focus restoration was tested.
- All twenty lightboxes opened their retained original files at verified native dimensions; every next/previous path stayed within its branch.
- Desktop and mobile lightbox captions, navigation controls, close button, backdrop and Escape behavior were verified.
- Gmail composition and both WhatsApp recipient URLs were opened against intercepted review pages; no automatic API requests or message delivery occurred.
- The official PDF hash, Open/Download links and all three fallback page previews were verified.
- 1,209 static checks passed for local references, fragments, IDs, navigation, branch isolation, original hashes, responsive dimensions, removed pages and forbidden active references.
- All 24 original property assets—four exteriors and twenty gallery photographs—match the uploaded bytes.
- Cold-load measurements were recorded for the homepage, gallery, tariff and contact pages at desktop and mobile widths. Responsive variants reduced gallery transfer from approximately 3.13 MB at 1440 pixels to 2.11 MB at 390 pixels in the full-scroll audit.

Backend email delivery, authentication and live dashboard services remain external production dependencies. Higher-resolution source photographs are required for genuine 4K presentation.
