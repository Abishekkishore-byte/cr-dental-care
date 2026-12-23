// Static site generator: node build/build.js
const fs = require("fs");
const path = require("path");
const { SITE, BRANCHES, DOCTOR, ICONS, TREATMENTS, AREAS, HOME_FAQS } = require("./data");

const ROOT = path.join(__dirname, "..");
const CSS_V = "12"; // bump when style.css changes
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ico = (k, cls = "ico") => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;
const waLink = (msg) => `https://wa.me/${SITE.whatsapp}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;
const mapsLink = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`;
const dirFrom = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a.name + ", Chennai")}&destination=${encodeURIComponent(b.mapQuery)}`;
const addr = (b) => `${b.street}, ${b.locality}, ${b.city}, ${b.state} ${b.pin}`;
const write = (rel, content) => {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};

// ---------- JSON-LD ----------
const hoursSpec = [{
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: SITE.hours.opens,
  closes: SITE.hours.closes,
}];
const branchLd = (b) => ({
  "@type": ["Dentist", "LocalBusiness"],
  "@id": `${SITE.url}/#${b.id}`,
  name: b.name,
  alternateName: SITE.tamil,
  url: SITE.url + "/",
  image: `${SITE.url}/assets/og-image.png`,
  logo: `${SITE.url}/assets/icon-512.png`,
  telephone: b.phoneTel,
  priceRange: "₹₹",
  address: { "@type": "PostalAddress", streetAddress: b.street, addressLocality: b.locality + ", " + b.city, addressRegion: "Tamil Nadu", postalCode: b.pin, addressCountry: "IN" },
  hasMap: mapsLink(b),
  areaServed: AREAS.map((a) => ({ "@type": "Place", name: a.name + ", Chennai" })),
  openingHoursSpecification: hoursSpec,
  medicalSpecialty: ["Dentistry", "Prosthodontics", "Implantology"],
  isAcceptingNewPatients: true,
  knowsAbout: TREATMENTS.map((t) => t.name),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dental treatments",
    itemListElement: TREATMENTS.map((t) => ({ "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: t.name, url: `${SITE.url}/treatments/${t.slug}/` } })),
  },
  potentialAction: { "@type": "ReserveAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/#book`, actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] }, result: { "@type": "Reservation", name: "Dental appointment" } },
  parentOrganization: { "@id": `${SITE.url}/#org` },
});
const orgLd = {
  "@type": "Organization",
  "@id": `${SITE.url}/#org`,
  name: SITE.name,
  alternateName: SITE.tamil,
  url: SITE.url + "/",
  logo: `${SITE.url}/assets/icon-512.png`,
  sameAs: [],
  employee: { "@type": "Person", name: DOCTOR.name, honorificSuffix: DOCTOR.quals, jobTitle: DOCTOR.role },
};
const websiteLd = { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url + "/", name: SITE.name, inLanguage: "en-IN", publisher: { "@id": `${SITE.url}/#org` } };
const faqLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
const crumbLd = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + url })),
});
const ld = (...graph) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;

// ---------- Layout ----------
function head({ title, desc, url, schema = "", type = "website" }) {
  const canon = SITE.url + url;
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#c1121f">
<meta name="geo.region" content="IN-TN">
<meta name="geo.placename" content="Chennai">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${SITE.url}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@500&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@500&display=swap">
<link rel="stylesheet" href="/css/style.css?v=${CSS_V}">
${schema}
</head>`;
}

function header(active = "") {
  const link = (href, label, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
<div class="scroll-progress" aria-hidden="true"><span id="scrollProgress"></span></div>
<header class="nav" id="nav">
  <div class="nav-inner">
    <a href="/" class="brand" aria-label="${SITE.name} — home">
      <img src="/assets/mark-120.png" alt="" width="44" height="44">
      <span class="brand-text"><strong>CR Dental Care</strong><em lang="ta">${SITE.tamil}</em></span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      ${link("/#services", "Treatments", "services")}
      ${link("/#doctor", "Doctor", "doctor")}
      ${link("/#clinics", "Clinics", "clinics")}
      ${link("/#faq", "FAQ", "faq")}
    </nav>
    <div class="nav-right">
      <a href="tel:${SITE.phoneMain.tel}" class="nav-call" aria-label="Call ${SITE.phoneMain.display}">${ico("phone")}<span>${SITE.phoneMain.display}</span></a>
      <a href="/#book" class="btn btn-primary btn-sm">Book visit</a>
      <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
    </div>
  </div>
  <div class="mobile-menu" id="mobileMenu" hidden>
    <a href="/#services">Treatments</a>
    <a href="/#doctor">Our doctor</a>
    <a href="/#clinics">Clinics &amp; hours</a>
    <a href="/#faq">FAQ</a>
    <a href="/#book" class="btn btn-primary">Book appointment</a>
    <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline">Call ${SITE.phoneMain.display}</a>
  </div>
</header>`;
}

function footer() {
  return `<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a href="/" class="brand"><img src="/assets/mark-120.png" alt="" width="44" height="44"><span class="brand-text"><strong>CR Dental Care</strong><em lang="ta">${SITE.tamil}</em></span></a>
      <p>Gentle, specialist-led dental care for families in Alapakkam and across north-west Chennai.</p>
      <a class="foot-rating" href="${SITE.googleReviews}" target="_blank" rel="noopener"><span aria-hidden="true">★★★★★</span> ${SITE.rating} on Google</a>
    </div>
    <div class="footer-col">
      <h2>Treatments</h2>
      ${TREATMENTS.map((t) => `<a href="/treatments/${t.slug}/">${esc(t.name)}</a>`).join("\n      ")}
    </div>
    <div class="footer-col">
      <h2>Areas we serve</h2>
      ${AREAS.map((a) => `<a href="/areas/${a.slug}/">Dental clinic in ${a.name}</a>`).join("\n      ")}
      <a href="/best-dental-clinic-alapakkam/">How to choose a dental clinic</a>
    </div>
    <div class="footer-col">
      <h2>Visit us</h2>
      ${BRANCHES.map((b) => `<address><strong>${esc(b.short)}</strong><br>${esc(b.street)},<br>${esc(b.locality)}, ${esc(b.city)} ${b.pin}<br><a href="tel:${b.phoneTel}">${b.phoneDisplay}</a></address>`).join("\n      ")}
      <p class="foot-hours">Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}<br>Sunday: ${SITE.hours.sunday}</p>
    </div>
  </div>
  <div class="footer-bar">
    <p>© <span id="year">${new Date().getFullYear()}</span> CR Dental Care · ${SITE.tamil}</p>
    <p class="credit">Website by <a href="https://deeppebble.tech" target="_blank" rel="noopener">Deep Pebble Tech</a></p>
  </div>
</footer>
<nav class="mobile-bar" id="mobileBar" aria-label="Quick actions">
  <a href="tel:${SITE.phoneMain.tel}">${ico("phone")}<span>Call</span></a>
  <a href="${waLink("Hello CR Dental Care, I'd like to book an appointment.")}" target="_blank" rel="noopener">${ico("chat")}<span>WhatsApp</span></a>
  <a href="/#book" class="mb-primary">${ico("calendar")}<span>Book</span></a>
  <a href="/#clinics">${ico("pin")}<span>Directions</span></a>
</nav>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="/js/main.js?v=${CSS_V}" defer></script>
</body>
</html>`;
}

const faqHtml = (faqs) => faqs.map(([q, a], i) => `<details class="faq"${i === 0 ? "" : ""}><summary>${esc(q)}</summary><div class="faq-a"><p>${esc(a)}</p></div></details>`).join("\n");
const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([n, u], i) => `<li>${i < items.length - 1 ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join("")}</ol></nav>`;

const ctaBlock = (heading = "Book your visit", sub = "Tell us what you need — we'll confirm your slot on WhatsApp or by phone.") => `<section class="cta-strip"><div class="cta-inner">
  <h2>${esc(heading)}</h2><p>${esc(sub)}</p>
  <div class="cta-actions">
    <a href="/#book" class="btn btn-light btn-lg">Book appointment</a>
    <a href="tel:${SITE.phoneMain.tel}" class="btn btn-ghost-light btn-lg">Call ${SITE.phoneMain.display}</a>
  </div></div></section>`;

// ---------- HOME ----------
function homePage() {
  const title = "Top-Rated Dental Clinic in Alapakkam, Chennai | CR Dental Care";
  const desc = "Top-rated dental clinic in Alapakkam, Chennai — 4.9 on Google. Implants, root canal, braces, dentures & emergency care by an MDS prosthodontist. Book online.";
  const schema = ld(orgLd, websiteLd, ...BRANCHES.map(branchLd), faqLd(HOME_FAQS));
  const serviceCards = TREATMENTS.map((t) => `<a class="svc reveal" href="/treatments/${t.slug}/"><div class="svc-ico">${ico(t.icon)}</div><h3>${esc(t.name)}</h3><p>${esc(t.short)}</p><span class="svc-more">Learn more ${ico("arrow")}</span></a>`).join("\n");
  const branchPanels = BRANCHES.map((b, i) => `<div class="branch-panel" id="panel-${b.id}">
    <div class="branch-info">
      <h3>${esc(b.name)}</h3>
      <address>${ico("pin")}<span>${esc(b.street)},<br>${esc(b.locality)}, ${esc(b.city)}, ${esc(b.state)} ${b.pin}</span></address>
      <p class="bi-row">${ico("phone")}<a href="tel:${b.phoneTel}">${b.phoneDisplay}</a></p>
      <p class="bi-row">${ico("clock")}<span>Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}<br>Sunday: ${SITE.hours.sunday}</span></p>
      <div class="branch-actions">
        <a class="btn btn-primary" href="${mapsLink(b)}" target="_blank" rel="noopener">Get directions</a>
        <a class="btn btn-outline" href="tel:${b.phoneTel}">Call this clinic</a>
      </div>
    </div>
    <div class="branch-map" data-map="https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&z=16&output=embed" data-title="Map of ${esc(b.name)}">
      <button class="map-load" type="button">${ico("pin")}<span>Show map</span><small>Loads Google Maps</small></button>
    </div>
  </div>`).join("\n");

  return `${head({ title, desc, url: "/", schema })}
<body>
${header()}
<main id="main">

<section class="hero" id="home">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-inner">
    <div class="hero-copy">
      <p class="status-chip" id="openChip" data-state="unknown"><span class="dot"></span><span id="openText">Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}</span></p>
      <h1>Dental clinic in <span class="grad">Alapakkam</span>, Chennai — gentle, specialist-led care.</h1>
      <p class="hero-sub">Specialist-led implants, root canals, braces, crowns and dentures — and a team that explains everything before we begin. Calm, honest, comfortable.</p>
      <div class="hero-actions">
        <a href="#book" class="btn btn-primary btn-lg">Book an appointment ${ico("arrow", "ico arr")}</a>
        <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-lg">${ico("phone")} Call ${SITE.phoneMain.display}</a>
      </div>
      <ul class="hero-points">
        <li>${ico("check")} Prosthodontist &amp; implantologist (MDS)</li>
        <li>${ico("check")} Clear estimate before treatment</li>
        <li>${ico("check")} Emergency appointments</li>
      </ul>
    </div>
    <aside class="hero-card" aria-label="Quick facts">
      <a class="hc-rating" href="${SITE.googleReviews}" target="_blank" rel="noopener">
        <b>${SITE.rating}</b><span><i aria-hidden="true">★★★★★</i>Rated on Google</span>
      </a>
      <div class="hc-branches">
        ${BRANCHES.map((b) => `<a href="#clinics"><strong>${esc(b.name.replace("CR Dental Care — ",""))} clinic</strong><span>${esc(b.street)}, ${b.pin}</span></a>`).join("")}
      </div>
      <a href="${waLink("Hello CR Dental Care, I'd like to book an appointment.")}" class="btn btn-wa btn-block" target="_blank" rel="noopener">${ico("chat")} Chat on WhatsApp</a>
    </aside>
  </div>
</section>

<section class="trust" aria-label="Why patients trust us">
  <div class="trust-inner">
    <div><b>Alapakkam</b><span>Astalakshmi Nagar, 600116</span></div>
    <div><b>MDS</b><span>Prosthodontist &amp; implantologist</span></div>
    <div><b>${SITE.rating}★</b><span>Google rating</span></div>
    <div><b>6 days</b><span>Open Mon–Sat, till 9 PM</span></div>
  </div>
</section>

<section class="section" id="services">
  <div class="section-head reveal">
    <span class="eyebrow">Treatments</span>
    <h2>Everything your smile needs, under one roof</h2>
    <p>From a routine clean to a full-mouth rebuild. Tap a treatment to see who it's for and what to expect.</p>
  </div>
  <div class="services-grid">
${serviceCards}
  </div>
</section>

<section class="section process" id="how">
  <div class="section-head reveal">
    <span class="eyebrow">How it works</span>
    <h2>Your visit, in four calm steps</h2>
  </div>
  <ol class="steps">
    <li class="reveal"><span class="step-n">1</span><h3>Tell us what's wrong</h3><p>Book online, on WhatsApp or by phone — whichever is easiest.</p></li>
    <li class="reveal"><span class="step-n">2</span><h3>Examination</h3><p>A thorough check, with X-rays only when they're needed.</p></li>
    <li class="reveal"><span class="step-n">3</span><h3>A clear plan &amp; estimate</h3><p>Options, timeline and cost explained simply — before we start.</p></li>
    <li class="reveal"><span class="step-n">4</span><h3>Comfortable treatment</h3><p>Done at your pace, with follow-up care you can rely on.</p></li>
  </ol>
</section>

<section class="section doctor" id="doctor">
  <div class="doctor-inner">
    <div class="doctor-card reveal">
      <div class="doc-avatar" aria-hidden="true">VK</div>
      <h3>${DOCTOR.name}</h3>
      <p class="doc-quals">${DOCTOR.quals}</p>
      <p class="doc-role">${DOCTOR.role}</p>
      <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-sm">${ico("phone")} ${SITE.phoneMain.display}</a>
    </div>
    <div class="doctor-copy reveal">
      <span class="eyebrow">Meet your doctor</span>
      <h2>Specialist planning for the treatments that matter most</h2>
      <p>${DOCTOR.name} is an Oral &amp; Maxillofacial Prosthodontist &amp; Implantologist. That means he specialises in restoring and replacing teeth — from single crowns and dentures to dental implants and full-mouth rehabilitation.</p>
      <ul class="check-list">
        <li>${ico("check")} <a href="/treatments/dental-implants-chennai/">Dental implants</a> planned around your bone, bite and goals</li>
        <li>${ico("check")} <a href="/treatments/crowns-bridges-dentures-chennai/">Crowns, bridges &amp; dentures</a> made to fit and look natural</li>
        <li>${ico("check")} Full-mouth rehabilitation for worn or damaged teeth</li>
        <li>${ico("check")} Honest advice — only what you actually need</li>
      </ul>
      <a href="#book" class="btn btn-primary">Book a consultation ${ico("arrow", "ico arr")}</a>
    </div>
  </div>
</section>

<section class="section why" id="why">
  <div class="section-head reveal">
    <span class="eyebrow">The CR difference</span>
    <h2>Dentistry that feels different</h2>
  </div>
  <div class="why-grid">
    <div class="why-item reveal"><div class="why-ico">${ico("heart")}</div><h3>Comfort first</h3><p>Local anaesthesia where needed, gentle technique, and a team that goes at your pace.</p></div>
    <div class="why-item reveal"><div class="why-ico">${ico("chat2")}</div><h3>Honest advice</h3><p>Clear diagnosis, options and estimates — no pressure and no unnecessary treatment.</p></div>
    <div class="why-item reveal"><div class="why-ico">${ico("shield")}</div><h3>Hygiene you can trust</h3><p>Strict infection-control routines for instruments and surfaces at our clinic.</p></div>
    <div class="why-item reveal"><div class="why-ico">${ico("eye")}</div><h3>Modern diagnostics</h3><p>Digital imaging when it helps, so decisions are based on what we can actually see.</p></div>
    <div class="why-item reveal"><div class="why-ico">${ico("tag")}</div><h3>No surprises</h3><p>You get a written explanation of what's needed and what it costs before treatment begins.</p></div>
    <div class="why-item reveal"><div class="why-ico">${ico("pin")}</div><h3>Close to home</h3><p>Right on 1st Main Road, Astalakshmi Nagar, Alapakkam — open six days a week.</p></div>
  </div>
</section>

<section class="section clinics" id="clinics">
  <div class="section-head reveal">
    <span class="eyebrow">Visit us</span>
    <h2>CR Dental Care, Astalakshmi Nagar</h2>
    <p>Find us on 1st Main Road, Alapakkam — directions, phone and hours below.</p>
  </div>
  <div class="branch-wrap reveal">
${branchPanels}
  </div>
</section>

<section class="section reviews" id="reviews">
  <div class="reviews-card reveal">
    <div class="rv-score"><b>${SITE.rating}</b><i aria-hidden="true">★★★★★</i><span>on Google</span></div>
    <div class="rv-copy">
      <h2>See what patients say</h2>
      <p>We'd rather you read real, unedited reviews than our own words. Find CR Dental Care on Google to read them — and if we've looked after you, a review helps other families choose with confidence.</p>
      <div class="rv-actions">
        <a class="btn btn-primary" href="${SITE.googleReviews}" target="_blank" rel="noopener">Read Google reviews</a>
        <a class="btn btn-outline" href="/review" target="_blank" rel="noopener">Leave a review</a>
      </div>
    </div>
  </div>
</section>

<section class="section faq-sec" id="faq">
  <div class="section-head reveal">
    <span class="eyebrow">FAQ</span>
    <h2>Questions, answered</h2>
  </div>
  <div class="faq-list reveal">
${faqHtml(HOME_FAQS)}
  </div>
</section>

<section class="section book" id="book">
  <div class="book-inner">
    <div class="book-copy reveal">
      <span class="eyebrow light">Book online</span>
      <h2>Reserve your appointment</h2>
      <p>Fill this in and we'll open a ready-to-send WhatsApp message to our front desk. We'll confirm your slot by WhatsApp or phone.</p>
      <ul class="book-points">
        <li>${ico("clock")}<span>Mon–Sat ${SITE.hours.open} – ${SITE.hours.close} · Sunday by appointment</span></li>
        <li>${ico("phone")}<span>Prefer to talk? <a href="tel:${SITE.phoneMain.tel}">${SITE.phoneMain.display}</a></span></li>
        <li>${ico("plus")}<span><strong>Tooth pain or injury?</strong> Call us now rather than using the form.</span></li>
      </ul>
    </div>
    <form class="book-form reveal" id="bookForm" novalidate>
      <div class="field">
        <label for="bf-name">Full name</label>
        <input type="text" id="bf-name" name="name" autocomplete="name" placeholder="Your name" required>
        <small class="err" data-for="name"></small>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="bf-phone">Mobile number</label>
          <input type="tel" id="bf-phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="98xxx xxxxx" required>
          <small class="err" data-for="phone"></small>
        </div>
        <div class="field">
          <label for="bf-service">Treatment</label>
          <select id="bf-service" name="service" required>
            <option value="" disabled selected>Choose…</option>
            ${TREATMENTS.map((t) => `<option>${esc(t.name)}</option>`).join("")}
            <option>Not sure — need advice</option>
          </select>
          <small class="err" data-for="service"></small>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="bf-date">Preferred date</label>
          <input type="date" id="bf-date" name="date" required>
          <small class="err" data-for="date"></small>
        </div>
        <div class="field">
          <label for="bf-time">Preferred time</label>
          <select id="bf-time" name="time" required>
            <option value="" disabled selected>Choose…</option>
            <option>Morning (9:30 – 12:00)</option>
            <option>Afternoon (12:00 – 4:00)</option>
            <option>Evening (4:00 – 9:00)</option>
          </select>
          <small class="err" data-for="time"></small>
        </div>
      </div>
      <div class="field">
        <label for="bf-note">Anything we should know? <small>(optional)</small></label>
        <textarea id="bf-note" name="note" rows="3" placeholder="e.g. pain in lower right tooth for 3 days"></textarea>
      </div>
      <button type="submit" class="btn btn-primary btn-lg btn-block">Continue on WhatsApp ${ico("arrow", "ico arr")}</button>
      <p class="form-note">Nothing is sent until you press Send in WhatsApp. No payment needed.</p>
    </form>
  </div>
</section>

<section class="section areas" id="areas">
  <div class="section-head reveal">
    <span class="eyebrow">Serving Chennai</span>
    <h2>Dentist near you</h2>
    <p>Patients visit us from across north-west and west Chennai.</p>
  </div>
  <div class="chips reveal">
    ${AREAS.map((a) => `<a href="/areas/${a.slug}/">Dental clinic in ${a.name}</a>`).join("")}
  </div>
  <p class="areas-note reveal">Not sure which is closest? <a href="/best-dental-clinic-alapakkam/">Read our guide to choosing the best dental clinic in Alapakkam →</a></p>
</section>

</main>
${footer()}`;
}

// ---------- TREATMENT PAGE ----------
function treatmentPage(t) {
  const url = `/treatments/${t.slug}/`;
  const bc = [["Home", "/"], ["Treatments", "/#services"], [t.name, url]];
  const schema = ld(
    orgLd,
    ...BRANCHES.map(branchLd),
    {
      "@type": "MedicalWebPage",
      "@id": SITE.url + url + "#page",
      url: SITE.url + url,
      name: t.metaTitle,
      description: t.metaDesc,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@type": "MedicalProcedure", name: t.name },
      mainEntityOfPage: SITE.url + url,
    },
    faqLd(t.faqs),
    crumbLd(bc)
  );
  const related = t.related.map((s) => TREATMENTS.find((x) => x.slug === s)).filter(Boolean);
  return `${head({ title: t.metaTitle, desc: t.metaDesc, url, schema })}
<body>
${header()}
<main id="main">
<section class="page-hero">
  <div class="page-hero-inner">
    ${crumbs(bc)}
    <h1>${esc(t.h1)}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <div class="hero-actions">
      <a href="/#book" class="btn btn-primary btn-lg">Book a consultation ${ico("arrow", "ico arr")}</a>
      <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-lg">${ico("phone")} ${SITE.phoneMain.display}</a>
    </div>
  </div>
</section>
<div class="content">
  <article class="prose">
    <h2>Who is this treatment for?</h2>
    <ul class="check-list">${t.forWho.map((x) => `<li>${ico("check")} ${esc(x)}</li>`).join("")}</ul>

    <h2>What to expect</h2>
    <ol class="steps-list">${t.steps.map(([h, p], i) => `<li><span class="step-n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("")}</ol>

    <h2>Good to know</h2>
    <ul class="know-list">${t.know.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

    <h2>${esc(t.name)} — frequently asked questions</h2>
    <div class="faq-list">${faqHtml(t.faqs)}</div>
    <h2>${esc(t.name)} near you</h2>
    <p>Our clinic is in Astalakshmi Nagar, Alapakkam, and we regularly see patients from ${AREAS.slice(1).map((a) => `<a href="/areas/${a.slug}/">${a.name}</a>`).join(", ")}. <a href="/best-dental-clinic-alapakkam/">Not sure what to look for in a dental clinic?</a></p>
    <p class="disclaimer">This page is general information, not a diagnosis. Your dentist will advise on what's right for you after an examination.</p>
  </article>
  <aside class="side">
    <div class="side-card">
      <h2>Book ${esc(t.name.toLowerCase())}</h2>
      <p>Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}</p>
      <a href="/#book" class="btn btn-primary btn-block">Book appointment</a>
      <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-block">Call ${SITE.phoneMain.display}</a>
      <a href="${waLink(`Hello CR Dental Care, I'd like to know more about ${t.name}.`)}" class="btn btn-wa btn-block" target="_blank" rel="noopener">${ico("chat")} WhatsApp us</a>
    </div>
    <div class="side-card">
      <h2>Our clinic</h2>
      ${BRANCHES.map((b) => `<address><strong>${esc(b.short)}</strong><br>${esc(addr(b))}<br><a href="${mapsLink(b)}" target="_blank" rel="noopener">Directions</a></address>`).join("")}
    </div>
    <div class="side-card">
      <h2>Related treatments</h2>
      <ul class="rel-list">${related.map((r) => `<li><a href="/treatments/${r.slug}/">${esc(r.name)}</a></li>`).join("")}</ul>
    </div>
  </aside>
</div>
${ctaBlock()}
</main>
${footer()}`;
}

// ---------- AREA PAGE ----------
function areaPage(a) {
  const url = `/areas/${a.slug}/`;
  const b = BRANCHES[0];
  const title = `Dental Clinic in ${a.name}, Chennai | CR Dental Care`;
  const desc = `Dental clinic serving ${a.name}, Chennai — CR Dental Care, Alapakkam. 4.9 on Google. Implants, root canal, braces, dentures. Book online.`;
  const bc = [["Home", "/"], ["Areas", "/#areas"], [`Dentist in ${a.name}`, url]];
  const faqs = [
    [`Is there a good dental clinic near ${a.name}?`, `Yes. CR Dental Care is at ${b.street}, ${b.locality}, ${b.city} ${b.pin}. ${a.note}`],
    [`How do I get to the clinic from ${a.name}?`, `Use the "Directions from ${a.name}" button on this page to see live travel time and route in Google Maps. The clinic is at ${b.street}, ${b.locality}, ${b.city} ${b.pin}.`],
    [`What are the clinic timings?`, `Monday to Saturday, ${SITE.hours.open} to ${SITE.hours.close}. Sunday by appointment.`],
    [`Can I get an emergency dental appointment from ${a.name}?`, `Call us on ${SITE.phoneMain.display} and we'll arrange the earliest possible appointment and tell you what to do in the meantime.`],
  ];
  const schema = ld(
    orgLd,
    ...BRANCHES.map(branchLd),
    { "@type": "WebPage", "@id": SITE.url + url + "#page", url: SITE.url + url, name: title, description: desc, inLanguage: "en-IN", isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#${b.id}` } },
    faqLd(faqs),
    crumbLd(bc)
  );
  return `${head({ title, desc, url, schema })}
<body>
${header()}
<main id="main">
<section class="page-hero">
  <div class="page-hero-inner">
    ${crumbs(bc)}
    <h1>Dental clinic in ${a.name}, Chennai</h1>
    <p class="lead">${esc(a.blurb)}</p>
    <div class="hero-actions">
      <a href="/#book" class="btn btn-primary btn-lg">Book an appointment ${ico("arrow", "ico arr")}</a>
      <a href="${dirFrom(a, b)}" class="btn btn-outline btn-lg" target="_blank" rel="noopener">${ico("pin")} Directions from ${esc(a.name)}</a>
    </div>
  </div>
</section>
<div class="content">
  <article class="prose">
    <h2>Why patients from ${a.name} choose CR Dental Care</h2>
    <ul class="check-list">
      <li>${ico("check")} Treatment planned by an MDS Oral &amp; Maxillofacial Prosthodontist &amp; Implantologist</li>
      <li>${ico("check")} Clear explanation and estimate before any treatment begins</li>
      <li>${ico("check")} Open Mon–Sat until 9 PM — Sunday by appointment</li>
      <li>${ico("check")} Rated ${SITE.rating} on <a href="${SITE.googleReviews}" target="_blank" rel="noopener">Google</a></li>
    </ul>

    <h2>Treatments available near ${a.name}</h2>
    <div class="mini-grid">${TREATMENTS.map((t) => `<a class="mini" href="/treatments/${t.slug}/">${ico(t.icon)}<span>${esc(t.name)}</span></a>`).join("")}</div>

    <h2>Our clinic</h2>
    ${[b].map((x) => `<div class="side-card inline"><h3>${esc(x.name)}</h3><address>${esc(addr(x))}</address><p><a href="tel:${x.phoneTel}">${x.phoneDisplay}</a> · Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}</p><a href="${mapsLink(x)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Get directions</a></div>`).join("")}

    <h2>Questions from patients in ${a.name}</h2>
    <div class="faq-list">${faqHtml(faqs)}</div>
  </article>
  <aside class="side">
    <div class="side-card">
      <h2>Book a visit</h2>
      <a href="/#book" class="btn btn-primary btn-block">Book appointment</a>
      <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-block">Call ${SITE.phoneMain.display}</a>
      <a href="${waLink(`Hello CR Dental Care, I'm from ${a.name} and would like to book an appointment.`)}" class="btn btn-wa btn-block" target="_blank" rel="noopener">${ico("chat")} WhatsApp us</a>
    </div>
    <div class="side-card">
      <h2>Other areas</h2>
      <ul class="rel-list">${AREAS.filter((x) => x.slug !== a.slug).map((x) => `<li><a href="/areas/${x.slug}/">Dental clinic in ${x.name}</a></li>`).join("")}</ul>
      <p><a href="/best-dental-clinic-alapakkam/">How to choose the best dental clinic →</a></p>
    </div>
  </aside>
</div>
${ctaBlock()}
</main>
${footer()}`;
}

// ---------- 404 ----------
function notFound() {
  return `${head({ title: "Page not found | CR Dental Care", desc: "This page could not be found.", url: "/404" }).replace('content="index, follow', 'content="noindex, follow')}
<body>
${header()}
<main id="main"><section class="page-hero"><div class="page-hero-inner">
  <h1>We couldn't find that page</h1>
  <p class="lead">The link may be old or mistyped. Here are some helpful places to go.</p>
  <div class="hero-actions"><a href="/" class="btn btn-primary btn-lg">Back to home</a><a href="/#book" class="btn btn-outline btn-lg">Book appointment</a></div>
</div></section></main>
${footer()}`;
}

// ---------- GUIDE (cornerstone content: "best dental clinic in Alapakkam") ----------
function guidePage() {
  const url = "/best-dental-clinic-alapakkam/";
  const title = "Best Dental Clinic in Alapakkam, Chennai: How to Choose";
  const desc = "Looking for the best dental clinic in Alapakkam or Maduravoyal? An honest checklist: qualifications, hygiene, costs, reviews — and what to ask before booking.";
  const bc = [["Home", "/"], ["Guide", url]];
  const faqs = [
    ["How do I choose a good dentist in Alapakkam?", "Check the dentist's qualifications and speciality, ask for a clear plan and estimate before treatment, look at hygiene practices, and read recent Google reviews. A good clinic explains options without pressure."],
    ["Which dental clinic in Alapakkam is rated highest on Google?", "Ratings change over time, so check Google Maps for the latest. CR Dental Care in Astalakshmi Nagar, Alapakkam is rated " + SITE.rating + " on Google."],
    ["Should I choose a specialist for dental implants?", "Implants involve surgery and long-term bite planning, so many patients prefer a dentist trained in implantology or prosthodontics. At CR Dental Care, implants are planned by an MDS Oral & Maxillofacial Prosthodontist & Implantologist."],
    ["Is a cheaper dental clinic a better choice?", "Not necessarily. Compare what is included — diagnosis, materials, follow-up — and ask for a written estimate. The goal is the right treatment, not the lowest price or the most treatment."],
  ];
  const schema = ld(orgLd, ...BRANCHES.map(branchLd),
    { "@type": "Article", "@id": SITE.url + url + "#article", headline: title, description: desc, inLanguage: "en-IN", mainEntityOfPage: SITE.url + url, author: { "@id": `${SITE.url}/#org` }, publisher: { "@id": `${SITE.url}/#org` }, dateModified: new Date().toISOString().slice(0, 10), image: `${SITE.url}/assets/og-image.png` },
    faqLd(faqs), crumbLd(bc));
  const items = [
    ["Qualifications & speciality", "Look for registered dentists with relevant postgraduate training (MDS) for complex work like implants, crowns, dentures and braces. Ask who will actually treat you."],
    ["Clear diagnosis and honest options", "A good dentist explains what's wrong, shows you X-rays or photographs, and gives options — including doing nothing for now if that's safe."],
    ["Written estimate before treatment", "You should know the likely cost, number of visits and what's included before you begin. Be cautious about vague or pressured quotes."],
    ["Hygiene and infection control", "Instruments should be sterilised, surfaces cleaned between patients, and single-use items opened in front of you. Don't hesitate to ask."],
    ["Comfort and communication", "Local anaesthesia where needed, a pace that suits you, and a team that listens if you're anxious."],
    ["Reviews that feel real", "Read recent Google reviews, including the less glowing ones. Look for patterns about wait times, explanations and follow-up."],
    ["Access when it matters", "Check opening hours and whether the clinic can see you quickly for pain or swelling. Evening slots help if you work."],
    ["Continuity and follow-up", "Dental care is long-term. A clinic that reminds you, reviews your work and is easy to contact is worth more than a one-off bargain."],
  ];
  return `${head({ title, desc, url, schema, type: "article" })}
<body>
${header()}
<main id="main">
<section class="page-hero"><div class="page-hero-inner">
  ${crumbs(bc)}
  <h1>How to choose the best dental clinic in Alapakkam</h1>
  <p class="lead">"Best" depends on what you need — a routine clean, a painful tooth, braces or implants. Here is an honest checklist for patients in Alapakkam, Maduravoyal, Porur and nearby areas, and how CR Dental Care measures up against it.</p>
  <div class="hero-actions"><a href="/#book" class="btn btn-primary btn-lg">Book a consultation ${ico("arrow", "ico arr")}</a><a href="${SITE.googleReviews}" class="btn btn-outline btn-lg" target="_blank" rel="noopener">Read Google reviews</a></div>
</div></section>
<div class="content">
  <article class="prose">
    <h2>8 things to check before you pick a dentist</h2>
    <ol class="steps-list">${items.map(([h, p], i) => `<li><span class="step-n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("")}</ol>

    <h2>How CR Dental Care approaches each point</h2>
    <ul class="check-list">
      <li>${ico("check")} Implants, crowns, bridges and dentures planned by ${DOCTOR.name}, ${DOCTOR.quals} — ${DOCTOR.role}</li>
      <li>${ico("check")} Examination first, then a clear plan and estimate before treatment begins</li>
      <li>${ico("check")} Open Mon–Sat ${SITE.hours.open} – ${SITE.hours.close}; emergency appointments on request</li>
      <li>${ico("check")} Located on 1st Main Road, Astalakshmi Nagar, Alapakkam — <a href="${mapsLink(BRANCHES[0])}" target="_blank" rel="noopener">get directions</a></li>
      <li>${ico("check")} Rated ${SITE.rating} on Google — <a href="${SITE.googleReviews}" target="_blank" rel="noopener">read the reviews yourself</a></li>
    </ul>

    <h2>Dental clinic near you</h2>
    <p>We see patients from ${AREAS.map((a) => `<a href="/areas/${a.slug}/">${a.name}</a>`).join(", ")}.</p>

    <h2>Questions people ask</h2>
    <div class="faq-list">${faqHtml(faqs)}</div>
    <p class="disclaimer">General information only, not medical advice. Last reviewed ${new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}.</p>
  </article>
  <aside class="side">
    <div class="side-card"><h2>Book a visit</h2>
      <a href="/#book" class="btn btn-primary btn-block">Book appointment</a>
      <a href="tel:${SITE.phoneMain.tel}" class="btn btn-outline btn-block">Call ${SITE.phoneMain.display}</a>
      <a href="${waLink("Hello CR Dental Care, I'd like to book an appointment.")}" class="btn btn-wa btn-block" target="_blank" rel="noopener">${ico("chat")} WhatsApp us</a></div>
    <div class="side-card"><h2>Popular treatments</h2><ul class="rel-list">${TREATMENTS.slice(0, 5).map((t) => `<li><a href="/treatments/${t.slug}/">${esc(t.name)}</a></li>`).join("")}</ul></div>
  </aside>
</div>
${ctaBlock()}
</main>
${footer()}`;
}

// ---------- Build ----------
write("index.html", homePage());
TREATMENTS.forEach((t) => write(`treatments/${t.slug}/index.html`, treatmentPage(t)));
AREAS.forEach((a) => write(`areas/${a.slug}/index.html`, areaPage(a)));
write("best-dental-clinic-alapakkam/index.html", guidePage());
write("404.html", notFound());

const today = new Date().toISOString().slice(0, 10);
const urls = ["/", "/best-dental-clinic-alapakkam/", ...TREATMENTS.map((t) => `/treatments/${t.slug}/`), ...AREAS.map((a) => `/areas/${a.slug}/`)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE.url}${u}</loc><lastmod>${today}</lastmod><priority>${u === "/" ? "1.0" : "0.7"}</priority></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\n# AI / answer-engine crawlers are welcome\nUser-agent: GPTBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// llms.txt — concise, factual summary for LLM / generative engines (GEO)
write("llms.txt", `# CR Dental Care

> Dental clinic with one location in Alapakkam (Astalakshmi Nagar), Chennai, Tamil Nadu, India. Treatments include dental implants, root canal treatment, braces and clear aligners, crowns/bridges/dentures, teeth whitening, children's dentistry, emergency dental care and routine check-ups. Rated ${SITE.rating} on Google.

## Facts
- Doctor: ${DOCTOR.name}, ${DOCTOR.quals} — ${DOCTOR.role}
- Hours: Monday–Saturday ${SITE.hours.open}–${SITE.hours.close}; Sunday by appointment
- Booking: website form (opens WhatsApp), phone ${SITE.phoneMain.display}, or WhatsApp ${SITE.whatsappDisplay}
${BRANCHES.map((b) => `- ${b.name}: ${addr(b)} · ${b.phoneDisplay}`).join("\n")}

## Treatments
${TREATMENTS.map((t) => `- [${t.name}](${SITE.url}/treatments/${t.slug}/): ${t.short}`).join("\n")}

## Guides
- [How to choose the best dental clinic in Alapakkam](${SITE.url}/best-dental-clinic-alapakkam/)

## Areas served
${AREAS.map((a) => `- [Dental clinic in ${a.name}](${SITE.url}/areas/${a.slug}/)`).join("\n")}

## Optional
- [Home](${SITE.url}/)
- [Sitemap](${SITE.url}/sitemap.xml)
`);

write("vercel.json", JSON.stringify({
  cleanUrls: true,
  trailingSlash: true,
  redirects: [{ source: "/review/", destination: SITE.googleWriteReview, permanent: false }],
  headers: [
    { source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] },
    { source: "/assets/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/(css|js)/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
  ],
}, null, 2) + "\n");

console.log(`Built ${urls.length} pages + 404, sitemap, robots, llms.txt, vercel.json`);
