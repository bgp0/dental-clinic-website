/* BrightSmile Dental Clinic — fictional demo. Zero external dependencies.
   All data is invented for portfolio purposes; nothing here is medical advice.
   Bookings are stored only in this browser's localStorage. */
"use strict";

/* ---------------- Data (fictional) ---------------- */
const ICONS = {
  implant: '<path d="M9 3h6l-.7 4H9.7L9 3Zm.4 5.5h5.2l-.6 3H10l-.6-3Zm.7 4.5h3.8l-.5 2.8h-2.8L10.1 13Zm.8 4.3h2.2L12 21l-1.1-3.7Z" fill="currentColor"/>',
  aligner: '<path d="M4 9c2.5-2.4 5.2-3.6 8-3.6S17.5 6.6 20 9c-.8 4.8-3.8 8-8 8s-7.2-3.2-8-8Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 9.5v3M10.5 8.6v4M14 8.6v4M17 9.5v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  sparkle: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 10 .8 2.2L22 16l-2.2.8L19 19l-.8-2.2L16 16l2.2-.8L19 13ZM5 15l.7 1.8L7.5 17.5l-1.8.7L5 20l-.7-1.8L2.5 17.5l1.8-.7L5 15Z" fill="currentColor"/>',
  root: '<path d="M8 3h8c2 0 3.5 1.6 3.5 3.6 0 1.8-.8 3-1.4 5-.5 1.7-.8 4.6-1.3 6.6-.3 1.4-2.2 1.5-2.8.2-.5-1.2-.9-3.1-1.6-4.3-.3-.6-1.5-.6-1.8 0-.7 1.2-1.1 3.1-1.6 4.3-.6 1.3-2.5 1.2-2.8-.2-.5-2-.8-4.9-1.3-6.6-.6-2-1.4-3.2-1.4-5C4.5 4.6 6 3 8 3Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 6v7m0 0-1.6 4M12 13l1.6 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
  veneer: '<rect x="5" y="4" width="14" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 8.5c1.2 1 2.3 1.5 3.5 1.5s2.3-.5 3.5-1.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  check: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="m15.8 15.8 4.7 4.7" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="m8.4 11.2 1.9 1.9 3.4-3.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  child: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.15" fill="currentColor"/><circle cx="15" cy="10" r="1.15" fill="currentColor"/><path d="M8.2 14c1 1.5 2.3 2.2 3.8 2.2s2.8-.7 3.8-2.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  crown: '<path d="m4 18-1.2-9.5L8 12l4-6.5L16 12l5.2-3.5L20 18H4Zm0 2.5h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>'
};

const SERVICES = [
  { id: "implants", icon: "implant", name: "Dental Implants", category: "surgery", price: 890, duration: "2–3 visits", blurb: "Replace a missing tooth with a fixed, natural-feeling implant and crown — eat, speak and smile with confidence again." },
  { id: "orthodontics", icon: "aligner", name: "Orthodontics & Clear Aligners", category: "orthodontics", price: 1490, duration: "6–18 months", blurb: "Straighten teeth discreetly with clear aligners or modern braces, planned digitally before treatment even starts." },
  { id: "whitening", icon: "sparkle", name: "Teeth Whitening", category: "cosmetic", price: 249, duration: "60 minutes", blurb: "Professional in-chair whitening that lifts years of stains in a single visit, with enamel-safe gels." },
  { id: "root-canal", icon: "root", name: "Root Canal Treatment", category: "general", price: 320, duration: "1–2 visits", blurb: "Microscope-assisted, pain-free root canal therapy that saves your natural tooth instead of removing it." },
  { id: "veneers", icon: "veneer", name: "Porcelain Veneers", category: "cosmetic", price: 420, duration: "2 visits", blurb: "Ultra-thin porcelain shells that reshape, close gaps and brighten your smile in a natural-looking way." },
  { id: "checkup", icon: "check", name: "Check-up & Cleaning", category: "general", price: 59, duration: "45 minutes", blurb: "Full examination, digital X-rays when needed, scale and polish, and an honest plan with exact prices." },
  { id: "pediatric", icon: "child", name: "Children's Dentistry", category: "general", price: 45, duration: "30 minutes", blurb: "Friendly, fear-free visits for little patients — fluoride, sealants and gentle fillings in a calm setting." },
  { id: "crowns", icon: "crown", name: "Crowns & Bridges", category: "cosmetic", price: 380, duration: "2 visits", blurb: "Strong ceramic crowns and bridges that restore broken or missing teeth and blend with your natural smile." }
];

const DOCTORS = [
  { id: "sarah-mitchell", name: "Dr. Sarah Mitchell", role: "Implantologist & Clinic Director", initials: "SM", color: "linear-gradient(135deg,#0fbfae,#12a5c4)", rating: "4.9", reviews: 612, tags: ["Implants", "Bone grafting", "Full-arch"], serviceId: "implants", bio: "15 years placing implants with 3D-guided surgery, known for calm explanations and painless aftercare." },
  { id: "james-okafor", name: "Dr. James Okafor", role: "Orthodontist", initials: "JO", color: "linear-gradient(135deg,#073b4c,#0a7d8c)", rating: "4.9", reviews: 488, tags: ["Clear aligners", "Braces", "Teens"], serviceId: "orthodontics", bio: "Straightens smiles for teens and adults, with digital previews so you see the result before you start." },
  { id: "lena-fischer", name: "Dr. Lena Fischer", role: "Cosmetic Dentist", initials: "LF", color: "linear-gradient(135deg,#ef476f,#f78c6b)", rating: "5.0", reviews: 540, tags: ["Veneers", "Whitening", "Smile design"], serviceId: "veneers", bio: "Designs natural-looking smile makeovers — never too white, never too perfect, always unmistakably you." },
  { id: "omar-haddad", name: "Dr. Omar Haddad", role: "Endodontist & Children's Dentist", initials: "OH", color: "linear-gradient(135deg,#7b5ea7,#12a5c4)", rating: "4.8", reviews: 397, tags: ["Root canal", "Kids", "Anxious patients"], serviceId: "root-canal", bio: "Saves teeth others would extract, and makes nervous patients — big and small — feel completely at ease." }
];

const PRICES = [
  { name: "Consultation & examination (first visit free)", category: "general", duration: "30 min", price: 0, serviceId: "checkup" },
  { name: "Check-up, scale & polish", category: "general", duration: "45 min", price: 59, serviceId: "checkup" },
  { name: "Composite (white) filling", category: "general", duration: "45 min", price: 95, serviceId: "checkup" },
  { name: "Root canal treatment (molar)", category: "general", duration: "60–90 min", price: 320, serviceId: "root-canal" },
  { name: "Children's check-up & fluoride", category: "general", duration: "30 min", price: 45, serviceId: "pediatric" },
  { name: "Professional teeth whitening", category: "cosmetic", duration: "60 min", price: 249, serviceId: "whitening" },
  { name: "Porcelain veneer (per tooth)", category: "cosmetic", duration: "2 visits", price: 420, serviceId: "veneers" },
  { name: "Ceramic crown (per tooth)", category: "cosmetic", duration: "2 visits", price: 380, serviceId: "crowns" },
  { name: "Composite bonding (per tooth)", category: "cosmetic", duration: "60 min", price: 160, serviceId: "veneers" },
  { name: "Clear aligners (full course)", category: "orthodontics", duration: "6–18 months", price: 1490, serviceId: "orthodontics" },
  { name: "Metal braces (full course)", category: "orthodontics", duration: "12–24 months", price: 1190, serviceId: "orthodontics" },
  { name: "Retainers (pair, after treatment)", category: "orthodontics", duration: "2 visits", price: 180, serviceId: "orthodontics" },
  { name: "Dental implant incl. crown (per tooth)", category: "surgery", duration: "2–3 visits", price: 890, serviceId: "implants" },
  { name: "Wisdom tooth extraction", category: "surgery", duration: "45 min", price: 210, serviceId: "implants" },
  { name: "Simple tooth extraction", category: "surgery", duration: "30 min", price: 90, serviceId: "checkup" },
  { name: "Bone grafting (per site)", category: "surgery", duration: "60 min", price: 350, serviceId: "implants" }
];

const ESTIMATOR_ITEMS = [
  { id: "est-implant", label: "Dental implant + crown", note: "per missing tooth", unit: 890, max: 8 },
  { id: "est-veneer", label: "Porcelain veneers", note: "per tooth — most smiles use 6–8", unit: 420, max: 12 },
  { id: "est-aligners", label: "Clear aligners course", note: "full treatment, retainers included", unit: 1490, max: 1 },
  { id: "est-whitening", label: "Professional whitening", note: "single in-chair session", unit: 249, max: 2 },
  { id: "est-crown", label: "Ceramic crowns", note: "per tooth", unit: 380, max: 8 },
  { id: "est-root", label: "Root canal treatment", note: "per tooth", unit: 320, max: 6 },
  { id: "est-cleaning", label: "Check-up & cleaning", note: "per visit", unit: 59, max: 4 }
];

const TESTIMONIALS = [
  { quote: "I avoided dentists for ten years out of fear. Dr. Mitchell placed two implants and I genuinely felt nothing — I wish I had done it years ago.", name: "Maya R.", treatment: "Dental implants", initials: "MR", color: "linear-gradient(135deg,#0fbfae,#12a5c4)" },
  { quote: "The aligner preview showed my future smile before I paid anything. Nine months later my teeth look exactly like the simulation.", name: "Daniel K.", treatment: "Clear aligners", initials: "DK", color: "linear-gradient(135deg,#073b4c,#0a7d8c)" },
  { quote: "Clear price before treatment, gentle hands, and my six-year-old now asks when her next dentist visit is. That says everything.", name: "Priya S.", treatment: "Family dentistry", initials: "PS", color: "linear-gradient(135deg,#ef476f,#f78c6b)" }
];

const FAQS = [
  { q: "Does treatment hurt?", a: "Modern anaesthesia and gentle techniques mean most treatments are completely painless. We check you are fully numb before starting, and you can raise a hand at any moment to pause. Mild soreness for a day or two after surgery is normal and manageable with over-the-counter painkillers — your dentist will explain exactly what to expect." },
  { q: "How much will my treatment cost in total?", a: "Your first consultation and examination are free. After that you receive a written plan with an exact fixed price before any treatment begins — the price list on this page shows starting prices, and the estimator above helps you plan. There are no surprise additions mid-treatment." },
  { q: "Can I pay in monthly installments?", a: "Yes. Treatments over $300 can be spread over 3–24 months at 0% interest in this demo plan. Use the slider in the cost estimator to see the monthly amount for your plan." },
  { q: "Do you accept dental insurance?", a: "We work with most major dental plans and handle the paperwork for you. Bring your insurance card to your first visit and we will confirm your coverage before treatment starts." },
  { q: "How often should I visit the dentist?", a: "For most people, a check-up and cleaning every six months keeps small problems small. Your dentist may suggest a different interval depending on your gum health, fillings or orthodontic treatment." },
  { q: "What should I do in a dental emergency?", a: "Call us as early as possible — we keep same-day emergency slots every morning. For a knocked-out permanent tooth, hold it by the crown (not the root), keep it moist in milk or saliva, and get to a dentist within an hour if you can." }
];

/* ---------------- Helpers ---------------- */
const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toLocaleString("en-US");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STORAGE_KEY = "brightsmile.appointments.v1";

let toastTimer = null;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
}

function loadAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) { return []; }
}
function saveAppointments(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
}

/* ---------------- Opening hours & slots ---------------- */
/* Returns [openHour, closeHour] or null when closed. Sunday = 0. */
function hoursFor(date) {
  const day = date.getDay();
  if (day === 0) return null;
  if (day === 6) return [9, 17];
  return [8, 20];
}
function slotTimes(date) {
  const hours = hoursFor(date);
  if (!hours) return [];
  const times = [];
  for (let h = hours[0]; h < hours[1]; h++) {
    times.push(String(h).padStart(2, "0") + ":00");
    times.push(String(h).padStart(2, "0") + ":30");
  }
  return times;
}
function fmtTime(t) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return hour + ":" + String(m).padStart(2, "0") + " " + suffix;
}
function isoDate(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function parseISODate(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function fmtDate(s) {
  return parseISODate(s).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}
/* Deterministic pseudo-booked slots so the demo calendar looks realistic. */
function pseudoBooked(dateStr, time) {
  let hash = 0;
  const str = dateStr + time;
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  return hash % 5 === 0;
}
function slotState(dateStr, time, appointments) {
  const date = parseISODate(dateStr);
  const [h, m] = time.split(":").map(Number);
  const when = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m);
  if (when <= new Date()) return "past";
  if (appointments.some((a) => a.date === dateStr && a.time === time)) return "booked";
  if (pseudoBooked(dateStr, time)) return "booked";
  return "free";
}
function nextOpening() {
  const appointments = loadAppointments();
  for (let offset = 0; offset < 14; offset++) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const ds = isoDate(d);
    for (const t of slotTimes(d)) {
      if (slotState(ds, t, appointments) === "free") {
        const label = offset === 0 ? "Today" : offset === 1 ? "Tomorrow"
          : d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
        return label + ", " + fmtTime(t);
      }
    }
  }
  return "Call us for availability";
}

/* ---------------- Services / doctors ---------------- */
function renderServices() {
  $("servicesGrid").innerHTML = SERVICES.map((s) => `
    <article class="service-card">
      <div class="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[s.icon]}</svg></div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.blurb)}</p>
      <div class="service-meta">
        <span class="service-price"><small>From</small>${money(s.price)}</span>
        <span class="service-dur">${esc(s.duration)}</span>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" data-book-service="${s.id}">Book this treatment</button>
    </article>`).join("");
}

function renderDoctors() {
  $("doctorsGrid").innerHTML = DOCTORS.map((d) => `
    <article class="doctor-card">
      <div class="avatar" style="background:${d.color}" aria-hidden="true">${d.initials}</div>
      <h3>${esc(d.name)}</h3>
      <p class="doctor-role">${esc(d.role)}</p>
      <p class="stars" aria-label="Rated ${d.rating} out of 5">★★★★★ <b>${d.rating}</b> (${d.reviews} reviews)</p>
      <p>${esc(d.bio)}</p>
      <div class="doctor-tags">${d.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <button type="button" class="btn btn-ghost btn-sm" data-book-doctor="${d.id}" data-book-service="${d.serviceId}">Book with ${esc(d.name.split(" ").slice(0, 2).join(" "))}</button>
    </article>`).join("");
}

/* ---------------- Price list ---------------- */
function renderPrices(cat) {
  const rows = PRICES.filter((p) => cat === "all" || p.category === cat);
  $("priceBody").innerHTML = rows.map((p) => `
    <tr>
      <td><strong>${esc(p.name)}</strong></td>
      <td><span class="cat-pill">${esc(p.category)}</span></td>
      <td>${esc(p.duration)}</td>
      <td class="num">${p.price === 0 ? "Free" : "from " + money(p.price)}</td>
      <td><button type="button" class="book-link" data-book-service="${p.serviceId}">Book →</button></td>
    </tr>`).join("");
  $("priceCount").textContent = "Showing " + rows.length + " of " + PRICES.length + " treatments" +
    (cat === "all" ? "." : " in the " + cat + " category.") +
    " Final price is confirmed after your free consultation.";
}
function initPriceTabs() {
  $("priceTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll("#priceTabs .tab").forEach((t) => {
      t.classList.toggle("active", t === btn);
      t.setAttribute("aria-selected", t === btn ? "true" : "false");
    });
    renderPrices(btn.dataset.cat);
  });
}

/* ---------------- Estimator ---------------- */
const estimateState = {}; // id -> {selected, qty}
function renderEstimator() {
  $("estimatorList").innerHTML = ESTIMATOR_ITEMS.map((item) => {
    const st = estimateState[item.id] || { selected: false, qty: 1 };
    return `
    <div class="estimate-item${st.selected ? " selected" : ""}" data-est="${item.id}">
      <input type="checkbox" id="chk-${item.id}" ${st.selected ? "checked" : ""} aria-label="Include ${esc(item.label)}">
      <label class="ei-text" for="chk-${item.id}"><strong>${esc(item.label)}</strong><small>${esc(item.note)} · ${money(item.unit)} each</small></label>
      <span class="qty">
        <button type="button" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity of ${esc(item.label)}">−</button>
        <output aria-label="Quantity">${st.qty}</output>
        <button type="button" data-qty="1" data-id="${item.id}" aria-label="Increase quantity of ${esc(item.label)}">+</button>
      </span>
      <span class="ei-price">${money(item.unit * st.qty)}</span>
    </div>`;
  }).join("");
  updateEstimateSummary();
}
function estimateTotals() {
  let total = 0;
  const lines = [];
  ESTIMATOR_ITEMS.forEach((item) => {
    const st = estimateState[item.id];
    if (st && st.selected) {
      const line = item.unit * st.qty;
      total += line;
      lines.push({ label: item.label + (st.qty > 1 ? " × " + st.qty : ""), amount: line });
    }
  });
  return { total, lines };
}
function updateEstimateSummary() {
  const { total, lines } = estimateTotals();
  const months = Number($("monthsRange").value);
  $("monthsLabel").textContent = months + " months";
  $("estimateLines").innerHTML = lines.length
    ? lines.map((l) => `<li><span>${esc(l.label)}</span><strong>${money(l.amount)}</strong></li>`).join("")
    : '<li class="empty">No treatments selected yet.</li>';
  $("estimateTotal").textContent = money(total);
  $("monthlyPayment").textContent = total ? money(Math.round(total / months)) + " / mo" : "$0";
}
function initEstimator() {
  ESTIMATOR_ITEMS.forEach((item) => { estimateState[item.id] = { selected: false, qty: 1 }; });
  renderEstimator();
  $("estimatorList").addEventListener("change", (e) => {
    if (e.target.type !== "checkbox") return;
    const id = e.target.id.replace("chk-", "");
    estimateState[id].selected = e.target.checked;
    renderEstimator();
  });
  $("estimatorList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty]");
    if (!btn) return;
    const item = ESTIMATOR_ITEMS.find((i) => i.id === btn.dataset.id);
    const st = estimateState[item.id];
    st.qty = Math.min(item.max, Math.max(1, st.qty + Number(btn.dataset.qty)));
    if (Number(btn.dataset.qty) > 0) st.selected = true;
    renderEstimator();
  });
  $("monthsRange").addEventListener("input", updateEstimateSummary);
  $("estimatorBookBtn").addEventListener("click", () => {
    const { total, lines } = estimateTotals();
    prefillBooking("checkup", "");
    if (lines.length) {
      $("bookingNotes").value = "Free consultation about my estimate: " +
        lines.map((l) => l.label).join(", ") + " — estimated total " + money(total) +
        " over " + $("monthsRange").value + " months.";
      toast("Estimate added to your booking notes.");
    }
  });
}

/* ---------------- Testimonials & FAQ ---------------- */
function renderTestimonials() {
  $("testimonialsGrid").innerHTML = TESTIMONIALS.map((t) => `
    <article class="testimonial">
      <p class="stars" aria-label="5 out of 5 stars">★★★★★</p>
      <p>“${esc(t.quote)}”</p>
      <footer>
        <span class="avatar" style="background:${t.color}" aria-hidden="true">${t.initials}</span>
        <span><strong>${esc(t.name)}</strong><small>${esc(t.treatment)}</small></span>
      </footer>
    </article>`).join("");
}
function renderFaqs() {
  $("faqList").innerHTML = FAQS.map((f, i) => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
        <span>${esc(f.q)}</span><span class="chev" aria-hidden="true">⌄</span>
      </button>
      <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><p>${esc(f.a)}</p></div>
    </div>`).join("");
  $("faqList").addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-q");
    if (!btn) return;
    const item = btn.parentElement;
    const answer = item.querySelector(".faq-a");
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-a").style.maxHeight = "0px";
      other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
}

/* ---------------- Booking ---------------- */
let selectedTime = "";

function fillSelects() {
  $("serviceSelect").innerHTML = '<option value="">Choose a service…</option>' +
    SERVICES.map((s) => `<option value="${s.id}">${esc(s.name)} — from ${money(s.price)}</option>`).join("");
  $("doctorSelect").innerHTML = '<option value="">No preference — match me</option>' +
    DOCTORS.map((d) => `<option value="${d.id}">${esc(d.name)} (${esc(d.role)})</option>`).join("");
}

function renderSlots() {
  const dateStr = $("bookingDate").value;
  const wrap = $("timeSlots");
  selectedTime = "";
  if (!dateStr) {
    wrap.innerHTML = '<p class="slots-note">Choose a date first to see available times.</p>';
    return;
  }
  const date = parseISODate(dateStr);
  if (!hoursFor(date)) {
    wrap.innerHTML = '<p class="slots-note">We are closed on Sundays — please pick another day.</p>';
    return;
  }
  const appointments = loadAppointments();
  const times = slotTimes(date);
  const free = times.filter((t) => slotState(dateStr, t, appointments) === "free");
  if (!free.length) {
    wrap.innerHTML = '<p class="slots-note">No free slots left on this day — please try another date.</p>';
    return;
  }
  wrap.innerHTML = times.map((t) => {
    const state = slotState(dateStr, t, appointments);
    return `<button type="button" class="slot" data-time="${t}" ${state !== "free" ? "disabled" : ""} aria-pressed="false">${fmtTime(t)}</button>`;
  }).join("");
}

function prefillBooking(serviceId, doctorId) {
  if (serviceId) $("serviceSelect").value = serviceId;
  if (doctorId) $("doctorSelect").value = doctorId;
  clearError("errService", "serviceSelect");
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  const service = SERVICES.find((s) => s.id === serviceId);
  if (service) toast(service.name + " selected — now pick a date and time.");
}

function setError(errId, inputId, msg) {
  $(errId).textContent = msg;
  if (inputId) $(inputId).classList.toggle("invalid", Boolean(msg));
}
function clearError(errId, inputId) { setError(errId, inputId, ""); }

function validateBooking() {
  let ok = true;
  const name = $("patientName").value.trim();
  const phone = $("patientPhone").value.trim();
  const serviceId = $("serviceSelect").value;
  const dateStr = $("bookingDate").value;

  if (name.length < 3) { setError("errName", "patientName", "Please enter your full name."); ok = false; }
  else clearError("errName", "patientName");

  if (!/^[+\d][\d\s()\-]{6,}$/.test(phone)) { setError("errPhone", "patientPhone", "Please enter a valid phone number."); ok = false; }
  else clearError("errPhone", "patientPhone");

  if (!serviceId) { setError("errService", "serviceSelect", "Please choose a service."); ok = false; }
  else clearError("errService", "serviceSelect");

  if (!dateStr) { setError("errDate", "bookingDate", "Please choose a date."); ok = false; }
  else if (dateStr < isoDate(new Date())) { setError("errDate", "bookingDate", "That date is in the past — please pick a future date."); ok = false; }
  else if (!hoursFor(parseISODate(dateStr))) { setError("errDate", "bookingDate", "We are closed on Sundays — please pick another day."); ok = false; }
  else clearError("errDate", "bookingDate");

  if (!selectedTime) { setError("errTime", null, "Please choose an available time slot."); ok = false; }
  else clearError("errTime", null);

  return ok;
}

function renderAppointments() {
  const list = loadAppointments().slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $("apptCount").textContent = String(list.length);
  $("appointmentsList").innerHTML = list.length ? list.map((a) => `
    <div class="appt">
      <strong>${esc(a.serviceName)}</strong>
      <p>${esc(fmtDate(a.date))} at ${esc(fmtTime(a.time))}<br>
      ${esc(a.doctorName)} · Ref <b>${esc(a.ref)}</b>${a.notes ? "<br>“" + esc(a.notes) + "”" : ""}</p>
      <button type="button" class="cancel-btn" data-cancel="${a.id}">Cancel appointment</button>
    </div>`).join("")
    : '<p class="empty-note">No appointments yet. Your confirmed bookings will appear here.</p>';
}

function initBooking() {
  fillSelects();
  const dateInput = $("bookingDate");
  const today = new Date();
  const max = new Date(); max.setDate(max.getDate() + 60);
  dateInput.min = isoDate(today);
  dateInput.max = isoDate(max);
  /* Default to tomorrow (or Monday if tomorrow is Sunday). */
  const def = new Date(); def.setDate(def.getDate() + 1);
  if (def.getDay() === 0) def.setDate(def.getDate() + 1);
  dateInput.value = isoDate(def);
  renderSlots();
  renderAppointments();

  dateInput.addEventListener("change", () => { clearError("errDate", "bookingDate"); renderSlots(); });
  $("timeSlots").addEventListener("click", (e) => {
    const btn = e.target.closest(".slot:not(:disabled)");
    if (!btn) return;
    document.querySelectorAll("#timeSlots .slot").forEach((s) => {
      s.classList.toggle("selected", s === btn);
      s.setAttribute("aria-pressed", s === btn ? "true" : "false");
    });
    selectedTime = btn.dataset.time;
    clearError("errTime", null);
  });
  ["patientName", "patientPhone", "serviceSelect"].forEach((id) => {
    $(id).addEventListener("input", () => $(id).classList.remove("invalid"));
  });

  $("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateBooking()) {
      toast("Please fix the highlighted fields.");
      return;
    }
    const service = SERVICES.find((s) => s.id === $("serviceSelect").value);
    const doctor = DOCTORS.find((d) => d.id === $("doctorSelect").value);
    const appt = {
      id: "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ref: "BS-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
      name: $("patientName").value.trim(),
      phone: $("patientPhone").value.trim(),
      serviceId: service.id,
      serviceName: service.name,
      doctorId: doctor ? doctor.id : "",
      doctorName: doctor ? doctor.name : "First available dentist",
      date: $("bookingDate").value,
      time: selectedTime,
      notes: $("bookingNotes").value.trim(),
      createdAt: new Date().toISOString()
    };
    const list = loadAppointments();
    list.push(appt);
    saveAppointments(list);

    const conf = $("confirmation");
    conf.hidden = false;
    conf.innerHTML = `
      <h3><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8 12.5 2.7 2.7L16.5 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Appointment confirmed!</h3>
      <p>Thank you, <strong>${esc(appt.name)}</strong>. Your <strong>${esc(appt.serviceName)}</strong> visit with
      <strong>${esc(appt.doctorName)}</strong> is booked for <strong>${esc(fmtDate(appt.date))}</strong> at
      <strong>${esc(fmtTime(appt.time))}</strong>.</p>
      <p>Booking reference: <span class="ref">${esc(appt.ref)}</span> · Saved on this device — manage it under “My appointments”.</p>
      <p class="fine-print">Demo booking only: no real appointment was made and no data left your browser.</p>`;
    conf.scrollIntoView({ behavior: "smooth", block: "nearest" });
    toast("Appointment booked for " + fmtDate(appt.date) + " at " + fmtTime(appt.time) + ".");
    renderAppointments();
    renderSlots();
    $("nextOpening").textContent = nextOpening();
  });

  $("appointmentsList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cancel]");
    if (!btn) return;
    const list = loadAppointments();
    const target = list.find((a) => a.id === btn.dataset.cancel);
    saveAppointments(list.filter((a) => a.id !== btn.dataset.cancel));
    renderAppointments();
    renderSlots();
    $("nextOpening").textContent = nextOpening();
    toast(target ? "Cancelled: " + target.serviceName + " on " + fmtDate(target.date) + "." : "Appointment cancelled.");
  });
}

/* ---------------- Page chrome ---------------- */
function initNav() {
  const toggle = $("navToggle");
  const nav = $("mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  const animate = (el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1400);
      const value = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = value.toLocaleString("en-US") + (p === 1 && target >= 1000 ? "+" : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!("IntersectionObserver" in window)) { els.forEach(animate); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animate(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  els.forEach((el) => io.observe(el));
}

/* Delegated "book" buttons from services, doctors and price rows. */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-book-service]");
  if (!btn) return;
  prefillBooking(btn.dataset.bookService, btn.dataset.bookDoctor || "");
});

/* ---------------- Init ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  $("year").textContent = String(new Date().getFullYear());
  $("nextOpening").textContent = nextOpening();
  renderServices();
  renderDoctors();
  renderPrices("all");
  initPriceTabs();
  initEstimator();
  initBooking();
  renderTestimonials();
  renderFaqs();
  initNav();
  initCounters();
});
