/* =========================================================
   Elias Yan — portfolio interactions
   Edit the CASES array to update your case studies.
   Tip: add a real number to each "outcome" when you have one
   (visitors, sales, views, follower growth, latency, etc.).
   To use a screenshot as a card cover, set image: "assets/xyz.jpg".
   ========================================================= */

const CASES = [
  {
    id: "therva",
    title: "Giving a smart oven a brand — and helping write its firmware",
    client: "Therva",
    role: "Marketing & Content Lead",
    when: "2026 – present",
    filters: ["brand", "web"],
    tags: ["Brand", "Go-to-market", "Firmware"],
    cover: "cv-heat",
    glyph: "Therva",
    wide: true,
    summary: "Owning the brand, website and launch story for a hardware startup, while contributing firmware for the product itself.",
    challenge: "Therva is building a smart oven with precision heating and advanced cooking modes. Like most hardware startups, it needed a clear, consistent brand and a go-to-market story while the product was still being engineered — and the messaging had to match what the oven could actually do.",
    approach: [
      "Lead marketing, outreach, content and brand strategy across the company.",
      "Run the website, social media, product messaging and marketing assets so the brand looks and sounds the same everywhere.",
      "Work with the CEO and product team on go-to-market strategy, customer outreach and positioning.",
      "Translate product requirements into firmware features for heating control and cooking-mode interfaces."
    ],
    outcome: "Because the same person writes the marketing and helps build the features, every claim on the site is grounded in how the product really works. The brand and the engineering roadmap stay in sync instead of drifting apart.",
    tools: ["Brand strategy", "Web", "Social", "Embedded firmware", "Product messaging"]
  },
  {
    id: "grad-photos",
    title: "A mobile-first storefront for graduation photos",
    client: "Sacramento Chinese Culture Foundation",
    role: "Web Developer / UI-UX Designer",
    when: "2024",
    filters: ["web"],
    tags: ["Web design", "Front-end", "E-commerce UX"],
    cover: "cv-grad",
    glyph: "Class of '24",
    wide: true,
    summary: "A responsive site where California Northstate University's Class of 2024 could browse, pick and buy their official photos.",
    challenge: "Graduates and their families needed to find their own photos among many, choose the ones they wanted and pay — mostly on their phones, often right after the ceremony. A confusing flow would mean lost sales and frustrated families.",
    approach: [
      "Designed and built a responsive HTML site for browsing, selecting and purchasing photos.",
      "Built interactive navigation, buttons and input components that work on both desktop and mobile.",
      "Tested with photographers and event organizers and refined the flow for usability and accessibility."
    ],
    outcome: "A simple browse → select → purchase flow that the Class of 2024 could use from any device, shaped by feedback from the people actually running the event.",
    tools: ["HTML", "CSS", "JavaScript", "Responsive design", "Accessibility"]
  },
  {
    id: "gesture",
    title: "Hands-free computer control with computer vision",
    client: "ACM AI @ UCSD",
    role: "AI Project Participant",
    when: "2026",
    filters: ["ai", "web"],
    tags: ["Computer vision", "Accessibility", "Python"],
    cover: "cv-vision",
    glyph: "Hands-free",
    summary: "Real-time hand tracking that turns gestures into cursor moves, clicks and scrolls, for people who can't easily use a mouse.",
    challenge: "Mice and trackpads don't work for everyone. The team set out to build a system that lets people control a computer with hand gestures alone, fast and accurately enough to be usable every day.",
    approach: [
      "Built real-time hand tracking and gesture recognition with OpenCV and MediaPipe.",
      "Mapped hand movements to precise on-screen actions: cursor movement, clicks and scrolling.",
      "Worked across the team to balance accuracy, latency and user experience."
    ],
    outcome: "A working accessibility prototype that controls the screen with hand gestures. It shows I can take an ML idea all the way to something a person can actually use.",
    tools: ["Python", "OpenCV", "MediaPipe", "ML", "UX"]
  },
  {
    id: "bossity",
    title: "Event and brand content, from shot list to final cut",
    client: "Bossity",
    role: "Production & Marketing Intern",
    when: "2026",
    filters: ["video"],
    tags: ["Video", "Photo", "Post-production"],
    cover: "cv-film",
    glyph: "● REC",
    summary: "Live events, brand shoots and short-form social edits, delivered ready for each platform.",
    challenge: "Brands and events need a steady supply of polished video, and they need it fast. That means pre-production planning, solid audio and lighting on set, and edits that fit each platform.",
    approach: [
      "Ran cameras, set up lav, handheld and ambient audio, helped with lighting and followed shot lists on live events and brand shoots.",
      "Edited short-form video: audio/video sync, color correction, audio leveling and exports for each platform.",
      "Wrote shot lists, call sheets and gear inventories, and stayed in touch with clients, talent and crew from load-in to teardown.",
      "Kept files organized, labeled and backed up."
    ],
    outcome: "Footage clients could post right away, from shoots that ran smoothly because the planning was done ahead of time.",
    tools: ["Premiere Pro", "After Effects", "CapCut", "Audio", "Lighting"]
  },
  {
    id: "sen",
    title: "Videography for UCSD's startup community",
    client: "Student Entrepreneurs Network, UCSD",
    role: "Head of Videography",
    when: "2026 – present",
    filters: ["video", "brand"],
    tags: ["Event video", "Social", "Leadership"],
    cover: "cv-event",
    glyph: "Pitch Night",
    summary: "Leading all video for a student founder community: speaker panels, networking nights and member stories.",
    challenge: "A community of founders lives and dies by momentum. The club needed every event captured and turned into promo content quickly, before the moment passed.",
    approach: [
      "Lead all videography for club events, guest speaker panels and networking sessions.",
      "Plan shot lists and coordinate with organizers and speakers ahead of each event.",
      "Run the whole production process and deliver finished social and promo edits on tight deadlines."
    ],
    outcome: "A steady stream of event content that makes the community visible, and proof that I can own a video operation end to end.",
    tools: ["Premiere Pro", "Shot planning", "Social video"]
  },
  {
    id: "kyros",
    title: "A calendar and planning app built with a 10-person team",
    client: "Kyros AI",
    role: "Mobile App Development Intern",
    when: "2023",
    filters: ["web"],
    tags: ["React", "Node.js", "Teamwork"],
    cover: "cv-app",
    glyph: "Mon Tue Wed",
    wide: true,
    summary: "Features, UI components and backend integration for a React + Node planning app.",
    challenge: "Ten developers building one calendar and planning app in a single summer. That only works with clear ownership, code reviews and a shared codebase everyone trusts.",
    approach: [
      "Built features and UI components and connected them to the backend in React and Node.js.",
      "Found and fixed bugs across the codebase.",
      "Worked in a shared Git repo with code reviews and weekly standups.",
      "Presented the technical architecture and results to stakeholders at the end."
    ],
    outcome: "A finished planning app shipped as a team, plus solid habits for working in a shared codebase: Git, code review and explaining technical decisions clearly.",
    tools: ["React", "Node.js", "Git", "Code review"]
  }
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Render case cards ---------- */
const cardsEl = $("#cards");
cardsEl.innerHTML = CASES.map((c) => `
  <button class="card ${c.wide ? "card--wide" : ""} reveal" data-id="${c.id}" data-filters="${c.filters.join(" ")}" aria-label="Open case study: ${esc(c.title)}">
    <div class="card__cover ${c.cover}">
      ${c.image ? `<img src="${esc(c.image)}" alt="" loading="lazy">` : `<span class="card__glyph">${esc(c.glyph)}</span>`}
    </div>
    <span class="card__open" aria-hidden="true">↗</span>
    <div class="card__body">
      <p class="card__meta">${esc(c.client)} · ${esc(c.when)}</p>
      <h3 class="card__title">${esc(c.title)}</h3>
      <p class="card__sum">${esc(c.summary)}</p>
      <div class="card__tags">${c.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    </div>
  </button>`).join("") + `
  <a href="#contact" class="card card--wide card--cta reveal">
    <div class="card__body">
      <p class="card__meta">Next case study</p>
      <h3 class="card__title">Your product could be here.</h3>
      <p class="card__sum">Tell me what you're launching. I'll reply with a plan, a timeline and a quote.</p>
      <span class="btn btn--accent">Start a project <span aria-hidden="true">→</span></span>
    </div>
  </a>`;

/* ---------- Filters ---------- */
$$(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    cardsEl.classList.toggle("is-filtered", f !== "all"); // equal-width cards when filtered
    $$(".chip").forEach((c) => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-pressed", c === chip); });
    $$(".card[data-id]").forEach((card) => {
      const show = f === "all" || card.dataset.filters.split(" ").includes(f);
      card.classList.toggle("is-hidden", !show);
      if (show && !reduceMotion) card.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
  });
});

/* ---------- Case study dialog ---------- */
const dialog = $("#case-dialog");
const content = $(".case__content", dialog);
let currentIndex = 0;
let lastFocus = null;

function renderCase(i) {
  const c = CASES[i];
  currentIndex = i;
  const prev = CASES[(i - 1 + CASES.length) % CASES.length];
  const next = CASES[(i + 1) % CASES.length];
  content.innerHTML = `
    <header class="case__hero ${c.cover}">
      <p class="card__meta">${esc(c.client)}</p>
      <h2 id="case-title">${esc(c.title)}</h2>
    </header>
    <dl class="case__facts">
      <div><dt>Role</dt><dd>${esc(c.role)}</dd></div>
      <div><dt>When</dt><dd>${esc(c.when)}</dd></div>
      <div><dt>Focus</dt><dd>${esc(c.tags.join(" · "))}</dd></div>
    </dl>
    <div class="case__body">
      <div class="tabs" role="tablist" aria-label="Case study sections">
        <button class="tab" role="tab" id="t-ch" aria-controls="p-ch" aria-selected="true">The challenge</button>
        <button class="tab" role="tab" id="t-ap" aria-controls="p-ap" aria-selected="false" tabindex="-1">What I did</button>
        <button class="tab" role="tab" id="t-ou" aria-controls="p-ou" aria-selected="false" tabindex="-1">The result</button>
      </div>
      <div class="panel" role="tabpanel" id="p-ch" aria-labelledby="t-ch"><p>${esc(c.challenge)}</p></div>
      <div class="panel" role="tabpanel" id="p-ap" aria-labelledby="t-ap" hidden><ul>${c.approach.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
      <div class="panel" role="tabpanel" id="p-ou" aria-labelledby="t-ou" hidden><p>${esc(c.outcome)}</p></div>
      <div class="case__tools">${c.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="case__cta">
        <p>Want something like this for your team?</p>
        <a href="#contact" class="btn btn--accent" data-close>Start a project <span aria-hidden="true">→</span></a>
      </div>
      <nav class="case__nav" aria-label="More case studies">
        <button type="button" data-go="${(i - 1 + CASES.length) % CASES.length}">← ${esc(prev.client)}</button>
        <button type="button" data-go="${(i + 1) % CASES.length}">${esc(next.client)} →</button>
      </nav>
    </div>`;
  dialog.scrollTop = 0;
  setupTabs();
}

function setupTabs() {
  const tabs = $$(".tab", content);
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls"), content).hidden = !on;
    });
    tab.focus();
  };
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") select(tabs[(idx + 1) % tabs.length]);
      if (e.key === "ArrowLeft") select(tabs[(idx - 1 + tabs.length) % tabs.length]);
    });
  });
}

function openCase(id, push = true) {
  const i = CASES.findIndex((c) => c.id === id);
  if (i < 0) return;
  lastFocus = document.activeElement;
  renderCase(i);
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  if (push) history.replaceState(null, "", "#case-" + id);
}

function closeCase() {
  if (dialog.open) dialog.close();
}

dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (location.hash.startsWith("#case-")) history.replaceState(null, "", "#work");
  if (lastFocus) lastFocus.focus({ preventScroll: true });
});

cardsEl.addEventListener("click", (e) => {
  const card = e.target.closest(".card[data-id]");
  if (card) openCase(card.dataset.id);
});

dialog.addEventListener("click", (e) => {
  if (e.target === dialog) return closeCase(); // backdrop click
  if (e.target.closest(".case__close")) return closeCase();
  const go = e.target.closest("[data-go]");
  if (go) { renderCase(+go.dataset.go); history.replaceState(null, "", "#case-" + CASES[currentIndex].id); }
  const cta = e.target.closest("[data-close]");
  if (cta) {
    e.preventDefault();
    preselectType(CASES[currentIndex].filters.includes("video") ? "Video / content" : CASES[currentIndex].filters.includes("brand") ? "Brand / launch" : "Website / web app");
    closeCase();
    $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }
});

// Deep link: yoursite.com/#case-therva opens that case study
if (location.hash.startsWith("#case-")) {
  window.addEventListener("load", () => openCase(location.hash.slice(6), false));
}

/* ---------- Mobile nav ---------- */
const toggle = $(".nav__toggle");
const links = $("#nav-links");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  links.classList.toggle("is-open", open);
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); links.classList.remove("is-open"); }
});

/* ---------- Scroll effects: progress bar, nav state, active link, floating CTA ---------- */
const nav = $(".nav");
const progress = $(".scroll-progress");
const floatCta = $(".float-cta");
const hero = $(".hero");
const contact = $("#contact");
const steps = $(".steps");

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav.classList.toggle("is-scrolled", y > 10);

  const pastHero = y > hero.offsetHeight * 0.7;
  const atContact = contact.getBoundingClientRect().top < innerHeight * 0.8;
  floatCta.classList.toggle("is-shown", pastHero && !atContact);

  // process line fills as you scroll through it
  const r = steps.getBoundingClientRect();
  const pct = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.3)));
  steps.style.setProperty("--fill", (pct * 100).toFixed(1) + "%");
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

const sections = $$("main section[id]");
const navLinks = $$(".nav__links a[href^='#']:not(.btn)");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => sectionObserver.observe(s));

/* ---------- Reveal on scroll (staggered) ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

$$(".reveal, .step").forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
  el.style.setProperty("--d", Math.min(siblings.indexOf(el), 5) * 0.08 + "s");
  revealObserver.observe(el);
});

/* ---------- Hero REC timer ---------- */
const recTime = $(".vf__time");
const start = Date.now();
setInterval(() => {
  const s = Math.floor((Date.now() - start) / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  recTime.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}, 1000);

/* ---------- Service links preselect the form ---------- */
function preselectType(value) {
  const radio = $(`#contact-form input[name="type"][value="${value}"]`);
  if (radio) radio.checked = true;
}
$$("[data-service]").forEach((a) => a.addEventListener("click", () => preselectType(a.dataset.service)));

/* ---------- Copy email ---------- */
$$(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied ✓";
    } catch { btn.textContent = "Select & copy"; }
    setTimeout(() => (btn.textContent = "Copy"), 2000);
  });
});

/* ---------- Contact form → pre-filled email ----------
   GitHub Pages can't run a backend, so the form opens the visitor's
   email app with everything filled in. To receive submissions without
   an email app, sign up for a form service (e.g. Formspree), set the
   form's action to its URL and method="POST", and delete this handler. */
const form = $("#contact-form");
const TO = "ey102262@gmail.com";
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  $$("[required]", form).forEach((f) => {
    const valid = f.value.trim() && (f.type !== "email" || /.+@.+\..+/.test(f.value));
    f.classList.toggle("is-invalid", !valid);
    if (!valid && ok) { f.focus(); ok = false; }
  });
  const note = $(".form__note", form);
  if (!ok) { note.textContent = "Please fill in your name, a valid email and a short message."; return; }

  const d = new FormData(form);
  const subject = `${d.get("type")} inquiry from ${d.get("name")}`;
  const body = `Hi Elias,\n\n${d.get("message")}\n\n— ${d.get("name")}\nEmail: ${d.get("email")}\nLooking for: ${d.get("type")}\nTimeline: ${d.get("timeline")}`;
  window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Your email app should open now. If it doesn't, email me directly at " + TO + ".";
});
$$("[required]", form).forEach((f) => f.addEventListener("input", () => f.classList.remove("is-invalid")));

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();
