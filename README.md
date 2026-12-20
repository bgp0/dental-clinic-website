# BrightSmile Dental Clinic

A responsive dental clinic website with treatment catalogue, doctor profiles, a transparent price list, an interactive smile-cost estimator with 0% installment planning, and online appointment booking saved in the browser. Built with HTML, CSS and vanilla JavaScript — zero dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![Live Demo](https://img.shields.io/badge/Live-Demo-0fbfae)](https://bgp0.github.io/dental-clinic-website/)

![BrightSmile Dental Clinic homepage](screenshot.png)

## Overview

BrightSmile is a front-end website for a fictional dental clinic. It answers the three questions every dental patient asks before booking — *what treatments do you offer, what will it cost, and when can I come in?* — without a single phone call.

Patients can browse eight treatments (implants, orthodontics and clear aligners, whitening, root canal, porcelain veneers, check-ups and cleaning, children's dentistry, crowns and bridges), meet four fictional dentists, filter a 16-item price list by category, build a personal treatment plan in the cost estimator and spread it over 3–24 monthly payments, then book an appointment with a chosen service, doctor, date and time slot.

The whole experience runs client-side. Bookings are stored in `localStorage`, so a patient can return later, review their appointments and cancel them — no account, no backend, no data ever leaves the browser.

## Features

- **Services catalogue** — 8 treatments with custom inline-SVG icons, starting prices and typical durations; every card pre-fills the booking form with that treatment.
- **Doctor profiles** — 4 fictional dentists with role, bio, specialty tags and ratings; "Book with Dr. …" pre-selects both the doctor and their specialty treatment.
- **Filterable price list** — 16 treatments across General, Cosmetic, Orthodontics and Surgery, switched with accessible category tabs (`role="tablist"`), each row with a direct "Book" shortcut.
- **Smile cost estimator** — tick treatments, adjust quantities (e.g. number of veneers or implants, with per-item caps), and see a live itemised total plus a monthly payment from a 3–24 month, 0%-interest slider. One click carries the estimate into the booking form notes for a free consultation.
- **Appointment booking** — name, phone, service, optional doctor, date (today to +60 days) and generated time slots that respect opening hours (Mon–Fri 8:00–20:00, Sat 9:00–17:00, Sunday closed). Past slots, deterministically "already booked" slots and the patient's own existing bookings are disabled.
- **Validation with inline errors** — full name, phone format, required service, past dates, Sunday closure and missing time slot each produce a specific message next to the field, not a generic alert.
- **Booking confirmation** — a confirmation panel with a generated booking reference (e.g. `BS-8K2QX`), plus a toast notification.
- **My appointments** — every confirmed booking is listed with service, doctor, date, time and reference, persists across reloads via `localStorage`, and can be cancelled in one click, which immediately frees the slot again.
- **Live "next opening" indicator** — the hero chip computes the first genuinely free slot over the next 14 days from opening hours, existing bookings and the simulated calendar.
- **Patient stories & FAQ** — testimonial cards and a smooth, single-open FAQ accordion with `aria-expanded` state.
- **Animated clinic stats** — count-up numbers triggered on scroll via `IntersectionObserver`.
- **Fully responsive** — sticky blurred header, animated mobile hamburger menu, and layouts that collapse cleanly from desktop to phone; the price table scrolls horizontally on small screens.
- **Zero external dependencies** — no frameworks, fonts, CDNs or hotlinked images; all artwork (tooth illustration, icons, street map) is hand-written inline SVG.

## Demo

Live site: **https://bgp0.github.io/dental-clinic-website/**

Try it: pick "Porcelain Veneers" in the estimator, raise the quantity to 8, slide the payment term to 24 months, then click **Book a free consultation** — the estimate is copied into the booking notes. Book any slot, reload the page, and your appointment is still there under **My appointments**.

## Tech Stack & How It Was Built

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 (`header`, `main`, `section`, `table`, `form`, `dl`) |
| Styling | Hand-written CSS3 — custom properties, Grid/Flexbox, keyframe animations, one stylesheet |
| Behaviour | Vanilla JavaScript (ES6+), no build step, no libraries |
| Persistence | `localStorage` (bookings only) |
| Hosting | GitHub Pages (static, `main` branch root) |

### Architecture

The page is a static shell (`index.html`) whose dynamic sections — services, doctors, price rows, estimator items, testimonials, FAQs, time slots and appointments — are rendered by `js/main.js` from small in-file data arrays (`SERVICES`, `DOCTORS`, `PRICES`, `ESTIMATOR_ITEMS`, `TESTIMONIALS`, `FAQS`). Keeping content as data means adding a treatment or a dentist is a one-object change that automatically flows into the catalogue, the price shortcuts, the booking dropdowns and the estimator.

Rendering uses template literals with an `esc()` HTML-escaping helper for every interpolated value, and a single delegated click listener handles all dynamically created "Book" buttons (`data-book-service` / `data-book-doctor`), so re-rendering never loses event bindings.

### Booking & slot engine

- `hoursFor(date)` encodes the clinic's opening hours; `slotTimes(date)` generates half-hour slots inside them.
- `slotState(date, time, appointments)` classifies each slot as `past`, `booked` or `free`. A deterministic hash of date + time marks a stable subset of slots as already booked, so the demo calendar looks realistic and behaves identically on every reload, while the patient's own bookings block their slot for real.
- `nextOpening()` scans up to 14 days ahead for the first free slot to power the hero indicator.
- Validation runs field-by-field and writes specific messages into dedicated error elements, toggling an `.invalid` style on the offending input.

### localStorage schema

One key, `brightsmile.appointments.v1`, holding a JSON array:

```json
[
  {
    "id": "a1734720000000x7k2",
    "ref": "BS-8K2QX",
    "name": "Alex Morgan",
    "phone": "+1 555 010 2233",
    "serviceId": "implants",
    "serviceName": "Dental Implants",
    "doctorId": "sarah-mitchell",
    "doctorName": "Dr. Sarah Mitchell",
    "date": "2026-12-22",
    "time": "10:30",
    "notes": "Sensitivity on the left side",
    "createdAt": "2026-12-20T16:52:38.000Z"
  }
]
```

Reads and writes are wrapped in `try/catch`, so the site still works where storage is unavailable (private mode, disabled cookies) — bookings simply won't persist.

### Estimator

Estimator state is a plain object keyed by item id (`{ selected, qty }`). Any checkbox or quantity change re-renders the list and recomputes the itemised summary, total and `total / months` monthly payment in `updateEstimateSummary()`. Quantities are clamped per item (e.g. max 12 veneers, 1 aligner course).

### Responsive & accessibility

- CSS custom properties drive a single teal/navy design system; breakpoints at 960px and 760px collapse the hero, estimator, booking and contact grids to one column and swap the nav for an animated hamburger menu.
- Interactive elements are real `<button>`, `<input>`, `<select>` and `<a>` elements with visible focus states; tabs, accordion, slot picker and nav expose `aria-selected` / `aria-expanded` / `aria-pressed`; toasts and the estimator summary use `aria-live` regions.
- Decorative SVG is `aria-hidden`; ratings carry text labels for screen readers.

### Design decisions

- **No stock photos.** A friendly illustrated tooth, gradient initial avatars and a drawn street map keep the page fast, self-contained and licence-free — and make the fictional nature of the clinic obvious.
- **Prices up front.** Real patients distrust "call for pricing", so starting prices appear on service cards, in the price table, in the booking dropdown and in the estimator — always labelled as starting/demo prices confirmed after examination.
- **One-page flow.** Services → doctors → prices → estimator → booking mirrors how a patient actually decides, and every section can jump straight into a pre-filled booking form.

## Project Structure

```
dental-clinic-website/
├── index.html        # Page structure and static content
├── css/
│   └── style.css     # Design system, layout, responsive rules
├── js/
│   └── main.js       # Data, rendering, estimator, booking engine
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md
```

## Getting Started

No build step or dependencies. Clone and open:

```bash
git clone https://github.com/bgp0/dental-clinic-website.git
cd dental-clinic-website
# then either open index.html directly, or serve it:
python3 -m http.server 8000
# visit http://localhost:8000
```

Serving over HTTP is recommended so `localStorage` behaves exactly as it does on GitHub Pages.

## Usage

1. **Browse** services or doctors and click **Book this treatment** / **Book with Dr. …** — or use the **Book appointment** button in the header.
2. **Check prices** with the category tabs in the price list.
3. **Estimate your plan**: tick treatments, set quantities, choose a payment term, then **Book a free consultation** to carry the estimate into the form.
4. **Book**: enter your name and phone, confirm the service and doctor, pick a date and a free time slot, add optional notes, and submit. You'll get a confirmation with a booking reference.
5. **Manage**: your bookings appear under **My appointments** (saved on this device) and can be cancelled there at any time; cancelling frees the slot immediately.

## Roadmap

- Per-doctor calendars so two patients can book different dentists at the same time
- Email/SMS confirmation and reminders via a real backend
- Insurance coverage checker and per-plan price display
- Before/after smile gallery with a comparison slider
- Multi-language support (English / Arabic) with RTL layout
- Admin view for the clinic to manage services, prices and appointments

## License

MIT — free to use, modify and share.

> **Disclaimer:** BrightSmile Dental Clinic is a fictional demo built for portfolio purposes. The clinic, doctors, prices, reviews and availability are invented; bookings are stored only in your browser and no real appointment is made. Nothing on this site is medical advice — please consult a qualified dentist for diagnosis and treatment.
