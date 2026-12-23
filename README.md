# SR GENTS PG Frontend

A separate, responsive HTML5, CSS3 and vanilla JavaScript website for SR GENTS PG, operating under the SR GROUPS4U brand in Chennai. Its distinctive editorial identity uses deep burgundy, rich wine, sage, champagne, warm ivory and charcoal. The authentic transparent SR GROUPS4U logo retains its original blue lettering, green arrow, ascending bars, proportions and transparency.

## Run locally

Serve this directory with any static web server:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080/index.html`. No framework, package installation or build step is required.

## Pages

The website contains eighteen pages:

- `index.html` — full-bleed editorial hero, layered welcome story, image-led accommodation cards, three numbered branch showcases, facilities, photographic living story, burgundy/sage feature cards and enquiry CTA
- `about.html` — PG introduction, accommodation philosophy, comfort, facilities and commitment
- `facilities.html` — stated general PG facilities with branch-confirmation guidance
- `branches.html` — Perumbakkam, Siruseri and Kazhipattur overviews
- `perumbakkam.html` — six-image Perumbakkam gallery and branch-specific enquiry
- `siruseri.html` — four-image Siruseri gallery and branch-specific enquiry
- `kazhipattur.html` — four-image Kazhipattur gallery and branch-specific enquiry
- `rooms.html` — branch-labelled bedroom arrangements without invented occupancy specifications
- `tariff.html` — configurable pricing layout marked as awaiting client confirmation
- `menu.html` — food information, dining photographs and configurable meal details
- `gallery.html` — all fourteen assigned photographs with category filters and keyboard-operable lightbox
- `booking.html` — validated PG enquiry with branch, requirement, move-in and occupant fields
- `contact.html` — separate Ramesh/Office contacts and detailed contact form
- `login.html`, `register.html` — clearly labelled authentication integration shells
- `dashboard.html`, `admin-dashboard.html` — integration shells without fabricated operational records
- `404.html` — branded error navigation and contact support

Every core page has at least four meaningful content sections. Every branch detail page has at least five meaningful sections. Shared headers and footers are not counted.

## Visual identity and navigation

The palette is defined in `css/redesign.css`: burgundy `#542536`, wine `#71364A`, sage `#879B83`, deep sage `#647A67`, champagne `#D8BB83`, warm ivory `#F7F4ED`, white `#FFFFFF` and charcoal `#29282A`. Full-bleed photography, oversized Playfair Display typography, asymmetric grids, numbered showcases and section-specific burgundy/sage surfaces distinguish this PG website without altering the parent logo.

The sticky header contains Home, About Us, Facilities, Our Branches, Rooms, Tariff, Gallery and Contact, plus Contact Ramesh, Office Number and WhatsApp Enquiry controls. Our Branches contains exactly Perumbakkam, Siruseri and Kazhipattur. Desktop supports hover preview, click-pinned open state, ArrowUp/ArrowDown navigation, Home/End, Escape focus restoration, outside-click closure and visible active states. Mobile uses an expandable three-branch accordion. The header enquiry on a branch page retains that branch's message context.

GSAP and ScrollTrigger provide restrained hero entrances, layered-photo movement and photographic parallax. AOS supplies editorial section reveals and Lenis supplies smooth scrolling. Reduced-motion preferences disable these enhancements.

## Branch image contract

The fourteen mapped uploads are stored locally under:

```text
assets/images/branches/perumbakkam/perumbakkam-01.webp … perumbakkam-06.webp
assets/images/branches/siruseri/siruseri-01.webp … siruseri-04.webp
assets/images/branches/kazhipattur/kazhipattur-01.webp … kazhipattur-04.webp
```

The assigned originals are uploads 14–19 for Perumbakkam, 20–23 for Siruseri and 24–27 for Kazhipattur. Full WebP files were rebuilt directly from those original PNGs at quality 90, without AI edits, stock replacements, colour treatments or property alterations. Larger originals have 640-pixel and 960-pixel responsive variants; the native 640×480 Siruseri and Kazhipattur files are never artificially enlarged. Responsive `srcset` and `sizes` attributes select appropriate sources, native dimensions prevent layout distortion, and lazy loading remains below the fold. Lightboxes open the best original-resolution derivative and constrain display to its native width.

Branch pages use only their assigned directory:

- Perumbakkam: exactly six assigned gallery photographs
- Siruseri: exactly four assigned gallery photographs
- Kazhipattur: exactly four assigned gallery photographs

The additional upload beyond those fourteen mapped photographs is not assigned to a branch and is not used.

## Verified-information policy

The original PG website could not be reached during development. Content therefore uses only the supplied client instructions and photographs.

Only the three supplied active branch names are presented. Branch addresses are marked as awaiting client confirmation. No branch-specific telephone numbers are invented.

Current PG prices, additional charges, payment details, meal items, meal timings and food prices are marked as awaiting confirmation where appropriate. No unrelated accommodation rates or photographs are used.

General PG facilities stated in the client material are Wi-Fi Internet, housekeeping, a safe and secure environment, power backup, air-conditioned rooms, LCD TV with dish and in-house cooking. The interface asks visitors to confirm branch-specific and room-specific availability rather than assuming universal inclusion.

## Contacts and WhatsApp

`js/config.js` centrally configures:

- Ramesh: `+91 98401 08472`, `tel:+919840108472`, `https://wa.me/919840108472`
- Office: `+91 93846 76700`, `tel:+919384676700`, `https://wa.me/919384676700`
- Email: `ramesh_royal79@yahoo.com`

`js/whatsapp.js` supplies the shared two-recipient dialog and floating control on every page. Every enquiry CTA offers **Continue with Ramesh** and **Continue with Office**. Branch CTAs prepare branch-specific messages. Validated forms include all supplied fields, source page and enquiry context.

WhatsApp opens in a new tab for customer review. The website never sends a WhatsApp message automatically and never reserves accommodation automatically.

The floating control hides while mobile navigation is open and temporarily yields if it would overlap a visible link, button or form control.

## Backend email contracts

The WhatsApp and backend-email paths are separate. Choosing WhatsApp does not call an API. Within a validated form dialog, **Submit by Email Instead** dispatches `sr:email-submit` to the originating form.

PG accommodation enquiry:

```text
POST /api/pg/booking-enquiry
```

Contact enquiry:

```text
POST /api/pg/contact
```

A general PG endpoint is also configurable:

```text
POST /api/pg/enquiry
```

Payloads include applicable fields from:

```text
fullName, mobile, email, preferredBranch, enquiryType,
accommodationRequirement, expectedMoveIn, occupants,
requirements, message, sourcePage, submittedAt
```

Successful acknowledgements appear only after a successful HTTP response. Network failures and timeouts explicitly state that details were not sent. Real backend delivery is not claimed until the endpoints are connected and tested.

Backend responsibilities include server-side validation, email notification, duplicate/spam protection, rate limiting, suitable origin/CSRF protections and secure secret management. No SMTP credentials or API secrets belong in frontend JavaScript.

## Authentication and dashboards

Login, registration and dashboard pages are integration shells. They do not transmit credentials, create accounts, store passwords in localStorage or display fabricated customer, booking, revenue or administrative data. Secure authentication and authenticated data services must be connected before production use.

## Organisation

- `css/style.css` — foundational typography, layout and component rules
- `css/components.css` — cards, forms, WhatsApp dialog, lightboxes and editorial branch galleries
- `css/responsive.css` — foundational desktop, tablet and mobile adaptations
- `css/redesign.css` — final burgundy/sage design system, editorial homepage, accessible navigation and responsive presentation
- `css/animations.css` — motion and reduced-motion treatment
- `js/config.js` — contacts, branches and backend endpoints
- `js/navigation.js` — sticky header, deterministic click-toggle desktop dropdown, keyboard navigation and mobile branch accordion; shared by all eighteen pages with a versioned asset URL to prevent stale cached handlers
- `js/validation.js` — shared PG enquiry validation
- `js/whatsapp.js` — two-recipient selector, contextual messages and collision handling
- `js/booking.js` — PG enquiry handoff and separate email submission
- `js/enquiry.js` — contact handoff and separate email submission
- `js/main.js` — gallery, filters, lightbox, branch preselection and authentication-shell notices
- `js/dashboard.js` — explicit inactive dashboard-shell behavior
- `js/animations.js` — guarded GSAP/ScrollTrigger, AOS and Lenis behavior
- `assets/` — original logo, mapped PG photographs, local fonts and local libraries

## Verification completed

- Eighteen pages tested at 1440, 1280, 768, 390 and 360 pixels: ninety rendered page/viewport combinations passed
- Zero page-level overflow failures, broken images, empty unlabelled buttons, console errors, console warnings or HTTP errors in the final rendered sweep
- Ninety full-page screenshots generated and visually reviewed across the five widths
- All three branch galleries passed exact image-count and directory-isolation checks; the general gallery contains fourteen unique assigned photographs
- One hundred sixty-four interaction checks passed in a clean browser session, including shared dropdown layering on every page, label and arrow clicks, second-click closure, arrow rotation, pointer transition into the menu, outside-click and Escape closure, keyboard focus restoration and movement, every desktop and mobile branch link, both WhatsApp recipients, branch-specific messages, gallery filtering, every original-resolution lightbox, form validation, complete payloads and separately mocked email success responses
- One hundred eight floating-control samples at 390/360 pixels produced zero overlaps with visible page controls
- Desktop and mobile WhatsApp selector, native-resolution lightbox, dropdown and mobile-accordion states were visually reviewed; source-limited heroes, natural-ratio galleries and mixed portrait/landscape layouts were also inspected
- JavaScript syntax, 1,317 local references, links, fragments, IDs, exact branch allocations, shared button semantics and forbidden legacy/cross-business references checked statically with zero errors
- All 640-pixel originals passed the rendered native-width audit; no source-limited photograph is displayed above its intrinsic width

Backend email delivery, authentication and live dashboard services remain external production dependencies. Mocked responses verify only frontend request and acknowledgement behavior; they do not establish real email delivery.
