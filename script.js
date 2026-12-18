const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const siteHeader = document.querySelector(".site-header");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const USE_VIDEO = false;
const WALKTHROUGH_STEP_VH = 100;

const processSteps = [
  {
    label: "SURVEY & DESIGN",
    title: "Survey, design & quote",
    description: "We visit your property, take measurements, inspect the structure, roof, walls, damp, wiring and plumbing, and talk through your budget and ideas. You receive clear drawings and a fixed, itemised quote with no hidden extras.",
    checklist: ["Free site visit and measured survey", "Structural, damp and condition check", "Layout and design drawings", "Material and finish choices", "Itemised fixed-price quote", "Project timeline agreed in writing"],
    tags: ["Renovation", "New Build", "Extension", "Loft Conversion"],
    duration: "1 to 3 weeks",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85",
    alt: "Architectural plans and drawings for a home project"
  },
  {
    label: "PLANNING & REGULATIONS",
    title: "Planning & building regulations",
    description: "Many projects need paperwork before work begins. Depending on the property and project, we help with planning permission or permitted development checks, Building Regulations approval, structural engineer calculations and, where you share a wall with a neighbour, Party Wall notices.",
    checklist: ["Planning permission or permitted development check", "Building Regulations application", "Structural engineer's calculations", "Party Wall notices for neighbours", "Building Control inspections booked", "Skip, scaffold and site access arranged"],
    tags: ["New Build", "Extension", "Loft Conversion"],
    duration: "2 to 12 weeks, depending on the council",
    note: "Requirements vary by property and local council. We will advise on what applies to your project.",
    tone: "violet",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85",
    alt: "Architectural building plans on a desk"
  },
  {
    label: "SITE SETUP & GROUNDWORK",
    title: "Site setup, strip-out & groundwork",
    description: "We protect your home, then strip out old kitchens, bathrooms, plaster and flooring. For new builds and extensions, we dig and pour the foundations, lay drainage and set up the base for the structure.",
    checklist: ["Site protection and safe waste removal", "Strip-out of old fixtures, plaster and flooring", "Asbestos and damp checks where needed", "Excavation and foundations", "Drainage and underground services", "Concrete slab or ground-floor base"],
    tags: ["Renovation", "New Build"],
    duration: "1 to 3 weeks",
    tone: "pink",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85",
    alt: "Construction crew preparing a building site"
  },
  {
    label: "STRUCTURE & ROOF",
    title: "Structure & roof",
    description: "This is where the shape of your project appears. We build walls, install steel beams (RSJs) for open-plan layouts, frame the roof, fit windows and doors and make the building weathertight.",
    checklist: ["Brickwork and blockwork", "Steel beams and lintels", "Roof structure, tiles and flashing", "Dormer, hip-to-gable or Velux loft structure", "New windows, bi-fold and external doors", "Weathertight before internal work starts"],
    tags: ["New Build", "Extension", "Loft Conversion"],
    duration: "3 to 10 weeks",
    tone: "green",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85",
    alt: "Building structure and scaffolding during construction"
  },
  {
    label: "FIRST FIX",
    title: "First fix: electrics & plumbing",
    description: "Before walls are closed, everything hidden is installed. Our electricians run new cables for sockets, lighting, a new consumer unit and, where needed, a full rewire. Plumbers lay pipework for bathrooms, kitchens and heating, plus radiators or underfloor heating.",
    checklist: ["Full or partial rewire and new consumer unit (fuse box)", "Cable runs for sockets, lights, data and EV charger", "Hot and cold water pipework", "Central heating, radiators or underfloor heating", "Waste and soil pipes", "Gas work only by Gas Safe registered engineers"],
    tags: ["Electricals", "Plumbing"],
    duration: "1 to 3 weeks",
    tone: "amber",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1400&q=85",
    alt: "Electrician carrying out first-fix electrical work"
  },
  {
    label: "INSULATION & PLASTERING",
    title: "Insulation, plastering & floors",
    description: "We make the building warm, quiet and smooth. Walls, roof and floors are insulated, fire protection is added where required, then plasterboard, plastering and screeding create the finished surfaces.",
    checklist: ["Wall, roof and floor insulation", "Fire protection and soundproofing", "Plasterboarding and skim plastering", "Screed or floor preparation", "Damp-proofing where needed", "Drying time managed before decoration"],
    tags: ["Renovation", "New Build", "Loft Conversion"],
    duration: "2 to 4 weeks",
    tone: "orange",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    alt: "Freshly plastered and finished home interior"
  },
  {
    label: "SECOND FIX & FINISHES",
    title: "Second fix, kitchens, bathrooms & decoration",
    description: "Now the rooms come to life. We fit kitchens and bathrooms, connect sockets, switches, lighting, taps, toilets and radiators, install flooring and tiles, then paint and decorate to a high finish.",
    checklist: ["Kitchen and bathroom fitting", "Sockets, switches, lights and smoke alarms", "Taps, showers, toilets, boiler and radiators", "Tiling and flooring", "Internal doors, skirting and carpentry", "Painting and decorating"],
    tags: ["Electricals", "Plumbing", "Renovation"],
    duration: "2 to 5 weeks",
    tone: "blue",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern finished kitchen and living space"
  },
  {
    label: "TESTING & HANDOVER",
    title: "Testing, certificates & handover",
    description: "We test everything, snag every detail with you and deal with the final paperwork. You receive the relevant certificates, guarantees and a walkthrough of your finished space. After handover, our General Maintenance team is a phone call away.",
    checklist: ["Electrical testing and certificate", "Heating, gas and water safety checks (by registered engineers)", "Building Control final inspection and completion certificate where applicable", "Snagging walkthrough with you", "Deep clean and site clearance", "Guarantee details and aftercare", "General Maintenance support"],
    tags: ["All services"],
    duration: "1 week, then ongoing support",
    note: "Certificates provided depend on the work carried out.",
    tone: "teal",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    alt: "Completed home ready for handover"
  }
];

const walkthroughStages = [
  {
    title: "THE EXTENSION",
    caption: "More space, more life.",
    // Replace with a home extension image.
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2400&q=85",
    alt: "Contemporary residential extension with large windows",
    alignment: "right"
  },
  {
    title: "LOFT CONVERSION",
    caption: "Room at the top.",
    // Replace with a finished loft-room image.
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=85",
    alt: "Bright converted loft room with a sloped ceiling",
    alignment: "left"
  },
  {
    title: "THE RENOVATION",
    caption: "Old walls, new stories.",
    // Replace with a renovated home interior image.
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2400&q=85",
    alt: "Refurbished home interior with clean modern finishes",
    alignment: "right"
  },
  {
    title: "ELECTRICALS & PLUMBING",
    caption: "Powered. Flowing. Safe.",
    // Replace with electrical or plumbing installation work.
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=2400&q=85",
    alt: "Qualified tradesperson carrying out home electrical work",
    alignment: "left"
  },
  {
    title: "FINISHED & MAINTAINED",
    caption: "Built to last, cared for after.",
    // Replace with a finished modern home or interior image.
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=85",
    alt: "Completed modern home ready for everyday living",
    alignment: "center"
  }
];

document.documentElement.classList.add("js-enabled");
requestAnimationFrame(() => document.body.classList.add("is-loaded"));

function closeMenu() {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navMenu.classList.toggle("open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

function updateHeader() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-revealed"));
}

const sectionHeadings = document.querySelectorAll("h1, h2, .services-heading");
sectionHeadings.forEach((heading) => {
  heading.classList.add("h-display", "heading-reveal");
});

if ("IntersectionObserver" in window && !reduceMotion) {
  const headingObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });
  sectionHeadings.forEach((heading) => headingObserver.observe(heading));
} else {
  sectionHeadings.forEach((heading) => heading.classList.add("is-visible"));
}

const processSection = document.querySelector("#process");
const processCardsContainer = processSection.querySelector(".process-cards");
const processProgress = processSection.querySelector(".process-progress ol");
const processCards = [];
const serviceColorClasses = {
  "New Build": "orange",
  Extension: "green",
  "Loft Conversion": "violet",
  Renovation: "pink",
  Electricals: "amber",
  Plumbing: "blue",
  "General Maintenance": "teal",
  "All services": "dark"
};
let processFrame = 0;

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function decorateButtons() {
  document.querySelectorAll(".button:not([data-enhanced])").forEach((button) => {
    const textNodes = Array.from(button.childNodes).filter((node) =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim()
    );
    if (!textNodes.length) return;
    const labelText = textNodes.map((node) => node.textContent.trim()).join(" ");
    const label = document.createElement("span");
    label.className = "button-label";
    label.dataset.hover = labelText;
    label.textContent = labelText;
    if (!button.hasAttribute("aria-label")) button.setAttribute("aria-label", labelText);
    textNodes.forEach((node) => node.remove());
    button.insertBefore(label, button.firstChild);
    button.dataset.enhanced = "true";
  });
}

function createProcessCards() {
  processSteps.forEach((step, index) => {
    const number = String(index + 1).padStart(2, "0");
    const pageNames = [
      "step-01-survey-design.html",
      "step-02-planning-regulations.html",
      "step-03-site-setup-groundwork.html",
      "step-04-structure-roof.html",
      "step-05-first-fix.html",
      "step-06-insulation-plastering.html",
      "step-07-second-fix-finishes.html",
      "step-08-handover.html"
    ];
    const card = document.createElement("article");
    card.className = "process-card";
    card.id = `step-${number}`;
    card.dataset.tone = step.tone;
    card.style.setProperty("--step-index", String(index));
    card.innerHTML = `
      <span class="process-card-number accent-outline" aria-hidden="true">${number}</span>
      <div class="process-card-copy">
        <p class="process-step-label process-reveal"><span>${number}</span> / ${escapeHTML(step.label)}</p>
        <h3 class="process-card-title process-reveal"><a class="process-card-link" href="${pageNames[index]}">${escapeHTML(step.title)}<span class="process-card-arrow" aria-hidden="true">↗</span></a></h3>
        <p class="process-card-description process-reveal">${escapeHTML(step.description)}</p>
        <div class="process-checklist process-reveal">
          <h4>WHAT HAPPENS</h4>
          <ul>${step.checklist.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
        <div class="process-card-footer process-reveal">
          <div class="process-tags" aria-label="Relevant services">${step.tags.map((tag) => {
            const color = serviceColorClasses[tag] || "dark";
            return `<span class="service-tag tag-${color}">${escapeHTML(tag)}</span>`;
          }).join("")}</div>
          <p class="process-duration"><span>Typical duration</span><strong>${escapeHTML(step.duration)}</strong></p>
        </div>
        <span class="process-explore process-reveal"><span>Explore this step</span><i aria-hidden="true">↗</i></span>
        ${step.note ? `<p class="process-note process-reveal">${escapeHTML(step.note)}</p>` : ""}
      </div>
      <div class="process-card-image process-reveal">
        <img src="${escapeHTML(step.image)}" alt="${escapeHTML(step.alt)}" loading="lazy" style="view-transition-name: step-img-${index + 1}">
        <span>${number} / 08</span>
      </div>`;
    card.querySelectorAll(".process-reveal").forEach((element, revealIndex) => {
      element.style.setProperty("--reveal-index", String(revealIndex));
    });
    processCardsContainer.appendChild(card);
    processCards.push(card);

    const dot = document.createElement("li");
    dot.innerHTML = `<button type="button" aria-label="Go to step ${number}: ${escapeHTML(step.title)}">${number}</button>`;
    dot.querySelector("button").addEventListener("click", () => {
      const offset = window.matchMedia("(max-width: 720px)").matches ? 70 + index * 14 : 90 + index * 28;
      const top = window.scrollY + card.getBoundingClientRect().top - offset;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    });
    processProgress.appendChild(dot);
  });
}

function updateProcessStack() {
  processFrame = 0;
  const sectionBounds = processSection.getBoundingClientRect();
  const sectionIsVisible = sectionBounds.top < window.innerHeight && sectionBounds.bottom > 0;
  processSection.classList.toggle("is-in-view", sectionIsVisible);

  let activeIndex = 0;
  const mobile = window.matchMedia("(max-width: 720px)").matches;
  processCards.forEach((card, index) => {
    const stickyTop = mobile ? 70 + index * 14 : 90 + index * 28;
    const bounds = card.getBoundingClientRect();
    if (bounds.top <= stickyTop + 8) activeIndex = index;
    card.classList.toggle("is-current", bounds.top <= stickyTop + 8 && (!processCards[index + 1] || processCards[index + 1].getBoundingClientRect().top > (mobile ? 70 + (index + 1) * 14 : 90 + (index + 1) * 28) + 8));

    const nextCard = processCards[index + 1];
    if (nextCard) {
      const nextTop = mobile ? 70 + (index + 1) * 14 : 90 + (index + 1) * 28;
      const nextBounds = nextCard.getBoundingClientRect();
      const range = Math.max(1, window.innerHeight - nextTop);
      const coverProgress = Math.max(0, Math.min(1, (window.innerHeight - nextBounds.top) / range));
      card.style.setProperty("--cover-progress", String(coverProgress));
    } else {
      card.style.setProperty("--cover-progress", "0");
    }
  });

  Array.from(processProgress.children).forEach((item, index) => {
    const button = item.querySelector("button");
    item.classList.toggle("is-active", index === activeIndex);
    if (index === activeIndex) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
}

function requestProcessUpdate() {
  if (!processFrame) processFrame = requestAnimationFrame(updateProcessStack);
}

createProcessCards();
decorateButtons();
updateProcessStack();
window.addEventListener("scroll", requestProcessUpdate, { passive: true });
window.addEventListener("resize", requestProcessUpdate);

let previousMarqueeScroll = window.scrollY;
window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  document.querySelector(".service-marquee").classList.toggle("is-reversed", currentScroll < previousMarqueeScroll);
  previousMarqueeScroll = currentScroll;
}, { passive: true });

const counters = document.querySelectorAll(".counter");
const statsSection = document.querySelector(".stats-column");
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) return;
    const duration = reduceMotion ? 0 : 1500;
    const startTime = performance.now();

    function updateCounter(now) {
      const progress = duration === 0 ? 1 : Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * easedProgress).toLocaleString("en-GB");
      if (progress < 1) requestAnimationFrame(updateCounter);
    }

    requestAnimationFrame(updateCounter);
  });
}

if ("IntersectionObserver" in window) {
  const statsObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      animateCounters();
      observer.disconnect();
    }
  }, { threshold: 0.25 });
  statsObserver.observe(statsSection);
} else {
  animateCounters();
}

const testimonials = Array.from(document.querySelectorAll(".testimonial"));
const previousButton = document.querySelector(".slider-button.prev");
const nextButton = document.querySelector(".slider-button.next");
let activeTestimonial = 0;

function showTestimonial(index) {
  activeTestimonial = (index + testimonials.length) % testimonials.length;
  testimonials.forEach((testimonial, i) => {
    testimonial.classList.toggle("active", i === activeTestimonial);
  });
}

previousButton.addEventListener("click", () => showTestimonial(activeTestimonial - 1));
nextButton.addEventListener("click", () => showTestimonial(activeTestimonial + 1));

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const submitButton = contactForm.querySelector("button[type='submit']");
  const originalButtonContent = submitButton.innerHTML;
  const name = contactForm.elements.name.value.trim();
  const phone = contactForm.elements.phone.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  formFeedback.textContent = "";

  try {
    const response = await fetch("/api/hire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, message })
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Unable to send your enquiry. Please try again.");
    }

    formFeedback.textContent = "Thanks! I'll contact you soon";
    contactForm.reset();
  } catch (error) {
    formFeedback.textContent = error.message || "Unable to send your enquiry. Please try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonContent;
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

if (document.querySelector(".services-wheel")) {
const serviceContent = [
  {
    name: "New Build",
    description: "From foundations to finishing touches, we build complete homes tailored to your plans and budget. Our team manages every stage, including groundwork, structure, roofing, internal fit-out and final inspections, so you get one reliable team from start to handover.",
    included: [
      "Groundwork and foundations",
      "Brickwork and structural framework",
      "Roofing and external finishes",
      "Internal fit-out, plastering and decoration",
      "Final inspection and handover"
    ],
    timeline: "Typically 6 to 12 months depending on size",
    area: "Croydon & Greater London"
  },
  {
    name: "Extension",
    description: "Gain more living space without moving house. Whether it is a single-storey rear extension, a side return or a double-storey addition, we design and build extensions that blend seamlessly with your existing property and add real value.",
    included: [
      "Rear, side-return and double-storey extensions",
      "Structural work and foundations",
      "Roofing, windows and bi-fold doors",
      "Matching brickwork and finishes",
      "Electrics, plumbing and heating connections"
    ],
    timeline: "Typically 8 to 16 weeks",
    area: "Croydon & Greater London"
  },
  {
    name: "Loft Conversion",
    description: "Turn unused loft space into a bright bedroom, home office or extra bathroom. We handle structural reinforcement, insulation, staircase and finishing, creating a safe, comfortable room that makes the most of your home.",
    included: [
      "Dormer, hip-to-gable and Velux conversions",
      "Structural steel and floor strengthening",
      "Insulation, fire safety and soundproofing",
      "Staircase installation",
      "Electrics, lighting and plastering"
    ],
    timeline: "Typically 6 to 10 weeks",
    area: "Croydon & Greater London"
  },
  {
    name: "Renovation",
    description: "Give your home a complete fresh start. From kitchens and bathrooms to full-house refurbishments, we strip out, rebuild and finish to a high standard with minimal disruption to your daily life.",
    included: [
      "Full or partial house refurbishment",
      "Kitchen and bathroom fitting",
      "Plastering, flooring and decorating",
      "Wall removal and layout changes",
      "Rewiring and replumbing where needed"
    ],
    timeline: "Typically 4 to 12 weeks",
    area: "Croydon & Greater London"
  },
  {
    name: "Electricals",
    description: "Safe, reliable electrical work for homes and businesses. Our qualified electricians handle everything from a single socket to a full rewire, with testing and certification so you have complete peace of mind.",
    included: [
      "Full and partial rewires",
      "Consumer unit (fuse box) upgrades",
      "Lighting, sockets and switches",
      "EV charger and smart-home installations",
      "Electrical testing and safety certificates"
    ],
    timeline: "From a few hours for small jobs to 1 to 2 weeks for rewires",
    area: "Croydon & Greater London"
  },
  {
    name: "Plumbing",
    description: "Fast, tidy plumbing for new installations and everyday problems. We fit bathrooms, upgrade heating systems and fix leaks quickly, keeping your home warm, dry and running smoothly.",
    included: [
      "Bathroom and kitchen plumbing",
      "Boiler and central heating installation",
      "Radiators and underfloor heating",
      "Leak detection and repairs",
      "Drainage and pipework"
    ],
    timeline: "From same-day repairs to 1 to 2 weeks for installations",
    area: "Croydon & Greater London"
  },
  {
    name: "General Maintenance",
    description: "One call for all the small jobs that keep your property in top condition. We offer one-off repairs and regular maintenance for homeowners, landlords and businesses, handled by trusted, tidy tradespeople.",
    included: [
      "Carpentry, doors and window repairs",
      "Painting and decorating touch-ups",
      "Tiling, plastering and minor building repairs",
      "Gutter, fencing and external upkeep",
      "Landlord and property maintenance packages"
    ],
    timeline: "Quick response, often within a few days",
    area: "Croydon & Greater London"
  }
];

const servicesSection = document.querySelector(".services-wheel");
const serviceCards = Array.from(document.querySelectorAll(".service-wheel-card"));
const serviceCurrent = document.querySelector("#services-current");
const serviceProgress = document.querySelector(".services-progress");
const serviceProgressFill = document.querySelector(".services-progress > span");
const serviceHeaders = document.querySelectorAll(".wheel-card-header");
let serviceStep = window.innerHeight * 0.8;
let serviceTarget = 0;
let servicePosition = 0;
let serviceFrame = 0;
let serviceSnapTimer = 0;
let renderedActiveServiceIndex = -1;

function escapeServiceText(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderServiceDetails(index) {
  const service = serviceContent[index];
  const card = serviceCards[index];
  const number = String(index + 1).padStart(2, "0");
  const safeName = escapeServiceText(service.name);
  const safeDescription = escapeServiceText(service.description);
  const safeTimeline = escapeServiceText(service.timeline);
  const safeArea = escapeServiceText(service.area);
  const includedItems = service.included.map((item) => `<li>${escapeServiceText(item)}</li>`).join("");
  const content = card.querySelector(".wheel-card-content");

  content.setAttribute("aria-label", `${service.name} service details`);
  content.innerHTML = `
    <p class="service-detail-label service-content-block"><span> / <b>${number}</b> ${safeName.toUpperCase()}</span></p>
    <h3 class="service-detail-title service-content-block">${safeName.toUpperCase()}</h3>
    <p class="service-detail-description service-content-block">${safeDescription}</p>
    <div class="service-includes service-content-block">
      <h4>WHAT'S INCLUDED</h4>
      <ul>${includedItems}</ul>
    </div>
    <div class="service-meta service-content-block">
      <div class="service-meta-chip"><span>Typical timeline</span><strong>${safeTimeline}</strong></div>
      <div class="service-meta-chip"><span>Service area</span><strong>${safeArea}</strong></div>
    </div>
    <div class="service-actions service-content-block">
      <a class="button button-dark service-quote" href="#contact-form">Get a Free Quote <span aria-hidden="true">→</span></a>
      <a class="button button-outline service-whatsapp" href="https://wa.me/447428576755">WhatsApp Us</a>
    </div>`;
}

function getServiceProgress() {
  const sectionTop = window.scrollY + servicesSection.getBoundingClientRect().top;
  return Math.max(0, Math.min(serviceCards.length - 1, (window.scrollY - sectionTop) / serviceStep));
}

function setServiceSectionHeight() {
  serviceStep = window.innerHeight * 0.8;
  if (!reduceMotion) {
    servicesSection.style.height = `${window.innerHeight + serviceStep * (serviceCards.length - 1)}px`;
  } else {
    servicesSection.style.removeProperty("height");
  }
}

function renderServiceWheel() {
  const activeIndex = Math.round(servicePosition);
  const mobile = window.matchMedia("(max-width: 720px)").matches;
  const spacing = mobile ? window.innerHeight * 0.31 : Math.min(window.innerHeight * 0.33, 300);

  if (activeIndex !== renderedActiveServiceIndex) {
    if (renderedActiveServiceIndex >= 0) {
      serviceCards[renderedActiveServiceIndex].querySelector(".wheel-card-content").replaceChildren();
    }
    renderServiceDetails(activeIndex);
    serviceCards[activeIndex].querySelector(".wheel-card-content").scrollTop = 0;
    renderedActiveServiceIndex = activeIndex;
  }

  serviceCards.forEach((card, index) => {
    const service = serviceContent[index];
    const offset = index - servicePosition;
    const distance = Math.abs(offset);
    const isActive = index === activeIndex;
    const opacity = Math.max(0, 1 - distance * 0.65);
    const scale = Math.max(0.56, 1 - Math.min(distance, 2) * 0.22);
    const rotation = Math.max(-18, Math.min(18, offset * (mobile ? 6 : 14)));
    const depth = Math.max(-32, 48 - distance * 38);

    card.classList.toggle("is-active", isActive);
    card.dataset.near = String(distance <= 1.65);
    card.style.setProperty("--wheel-y", `${offset * spacing}px`);
    card.style.setProperty("--wheel-rotate", `${rotation}deg`);
    card.style.setProperty("--wheel-scale", String(scale));
    card.style.setProperty("--wheel-opacity", String(opacity));
    card.style.setProperty("--wheel-depth", `${depth}px`);
    card.style.zIndex = String(100 - Math.round(distance * 10));
    const header = card.querySelector(".wheel-card-header");
    header.setAttribute("aria-label", `Show ${service.name} service`);
    header.setAttribute("aria-pressed", String(isActive));
    header.querySelector(".wheel-number").textContent = String(index + 1).padStart(2, "0");
    header.querySelector(".wheel-title").textContent = service.name;
  });

  serviceCurrent.textContent = String(activeIndex + 1).padStart(2, "0");
  const progress = servicePosition / (serviceCards.length - 1);
  serviceProgressFill.style.transform = mobile ? `scaleX(${progress})` : `scaleY(${progress})`;
  serviceProgress.setAttribute("aria-valuenow", servicePosition.toFixed(2));
}

function animateServiceWheel() {
  const difference = serviceTarget - servicePosition;
  servicePosition += difference * 0.12;
  if (Math.abs(difference) < 0.001) servicePosition = serviceTarget;
  renderServiceWheel();

  if (Math.abs(serviceTarget - servicePosition) >= 0.001) {
    serviceFrame = requestAnimationFrame(animateServiceWheel);
  } else {
    serviceFrame = 0;
  }
}

function updateServiceTarget() {
  serviceTarget = getServiceProgress();
  if (!serviceFrame) serviceFrame = requestAnimationFrame(animateServiceWheel);
}

function snapServiceWheel() {
  const bounds = servicesSection.getBoundingClientRect();
  if (bounds.top > 1 || bounds.bottom < window.innerHeight - 1) return;

  const nearest = Math.round(serviceTarget);
  const sectionTop = window.scrollY + bounds.top;
  const snapPosition = sectionTop + nearest * serviceStep;
  if (Math.abs(window.scrollY - snapPosition) > 8) {
    window.scrollTo({ top: snapPosition, behavior: "smooth" });
  }
}

function goToService(index) {
  if (reduceMotion) {
    serviceCards[index].scrollIntoView({ behavior: "auto", block: "center" });
    return;
  }

  const sectionTop = window.scrollY + servicesSection.getBoundingClientRect().top;
  window.scrollTo({ top: sectionTop + index * serviceStep, behavior: "smooth" });
}

serviceHeaders.forEach((header, index) => {
  header.addEventListener("click", () => goToService(index));
});

servicesSection.addEventListener("click", (event) => {
  const quoteLink = event.target.closest(".service-quote");
  if (!quoteLink) return;

  const card = quoteLink.closest(".service-wheel-card");
  const serviceIndex = Number(card.dataset.serviceIndex);
  const serviceSelect = contactForm.elements.service;
  serviceSelect.value = serviceContent[serviceIndex].name;
});

if (reduceMotion) {
  serviceTarget = 0;
  servicePosition = 0;
  renderServiceWheel();
} else {
  setServiceSectionHeight();
  serviceTarget = getServiceProgress();
  servicePosition = serviceTarget;
  renderServiceWheel();

  window.addEventListener("scroll", () => {
    updateServiceTarget();
    window.clearTimeout(serviceSnapTimer);
    serviceSnapTimer = window.setTimeout(snapServiceWheel, 180);
  }, { passive: true });

  window.addEventListener("resize", () => {
    setServiceSectionHeight();
    serviceTarget = getServiceProgress();
    servicePosition = serviceTarget;
    renderServiceWheel();
  });
}
}

const walkthroughSection = document.querySelector(".walkthrough");
const walkthroughStage = walkthroughSection.querySelector(".walkthrough-stage");
const walkthroughLayersContainer = walkthroughSection.querySelector(".walkthrough-layers");
const walkthroughProgress = walkthroughSection.querySelector(".walkthrough-dots");
const walkthroughHint = walkthroughSection.querySelector(".walkthrough-scroll-hint");
const walkthroughVideo = walkthroughSection.querySelector(".walkthrough-video");
const walkthroughLayers = [];
const walkthroughImages = [];
const walkthroughLeaveTimers = new Map();
let walkthroughStep = window.innerHeight;
let walkthroughTarget = 0;
let walkthroughPosition = 0;
let walkthroughActiveIndex = -1;
let walkthroughFrame = 0;

function escapeWalkthroughText(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function createWalkthroughScenes() {
  walkthroughStages.forEach((stage, index) => {
    const number = String(index + 1).padStart(2, "0");
    const titleLines = stage.title.includes(" & ")
      ? stage.title.split(" & ").map((line, lineIndex) => lineIndex === 0 ? `${line} &` : line)
      : [stage.title];
    const lineMarkup = titleLines.map((line, lineIndex) =>
      `<span class="walkthrough-title-mask"><span style="--line-index:${lineIndex}">${escapeWalkthroughText(line)}</span></span>`
    ).join("");
    const scene = document.createElement("article");
    scene.className = "walkthrough-layer";
    scene.dataset.walkthroughIndex = String(index);
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `
      ${index === 0 ? "" : `<img class="walkthrough-image" alt="${escapeWalkthroughText(stage.alt)}" loading="${index < 2 ? "eager" : "lazy"}">`}
      <div class="walkthrough-copy walkthrough-align-${stage.alignment}">
        <p class="walkthrough-index"><span>${number}</span> / ${String(walkthroughStages.length).padStart(2, "0")}</p>
        <h2 class="walkthrough-title">${lineMarkup}</h2>
        <p class="walkthrough-caption">${escapeWalkthroughText(stage.caption)}</p>
        ${index === walkthroughStages.length - 1
          ? '<a class="button button-pill button-dark walkthrough-quote" href="#contact-form">Get a Free Quote <span aria-hidden="true">→</span></a>'
          : ""}
      </div>`;
    const image = scene.querySelector(".walkthrough-image");
    if (image) image.dataset.src = stage.image;
    walkthroughLayersContainer.appendChild(scene);
    walkthroughLayers.push(scene);
    walkthroughImages.push(image);

    const dot = document.createElement("button");
    dot.className = "walkthrough-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to stage ${number}: ${stage.title.replace(/\n/g, " ")}`);
    dot.dataset.walkthroughIndex = String(index);
    dot.addEventListener("click", () => scrollToWalkthroughStage(index));
    walkthroughProgress.appendChild(dot);
  });
}

function loadWalkthroughImage(index) {
  const image = walkthroughImages[index];
  if (!image || image.hasAttribute("src")) return;
  image.src = image.dataset.src;
  image.removeAttribute("data-src");
}

function getWalkthroughProgress() {
  const sectionTop = window.scrollY + walkthroughSection.getBoundingClientRect().top;
  return Math.max(0, Math.min(walkthroughStages.length - 1, (window.scrollY - sectionTop) / walkthroughStep));
}

function setWalkthroughHeight() {
  walkthroughStep = window.innerHeight * WALKTHROUGH_STEP_VH / 100;
  if (reduceMotion) {
    walkthroughSection.style.removeProperty("height");
    return;
  }
  walkthroughSection.style.height = `${window.innerHeight + walkthroughStep * (walkthroughStages.length - 1)}px`;
}

function setWalkthroughActiveStage(index) {
  if (index === walkthroughActiveIndex) return;

  if (walkthroughActiveIndex >= 0) {
    const previousLayer = walkthroughLayers[walkthroughActiveIndex];
    previousLayer.classList.remove("is-active");
    previousLayer.classList.add("is-leaving");
    window.clearTimeout(walkthroughLeaveTimers.get(previousLayer));
    walkthroughLeaveTimers.set(previousLayer, window.setTimeout(() => {
      previousLayer.classList.remove("is-leaving");
      walkthroughLeaveTimers.delete(previousLayer);
    }, 500));
  }

  walkthroughLayers.forEach((layer, layerIndex) => {
    const active = layerIndex === index;
    layer.setAttribute("aria-hidden", String(!active));
    layer.querySelector(".walkthrough-copy").style.pointerEvents = active ? "auto" : "none";
  });
  walkthroughLayers[index].classList.remove("is-leaving");
  window.clearTimeout(walkthroughLeaveTimers.get(walkthroughLayers[index]));
  walkthroughLayers[index].classList.add("is-active");
  if (index === 0) {
    walkthroughLayers[index].classList.remove("is-first-reveal");
    void walkthroughLayers[index].offsetWidth;
    walkthroughLayers[index].classList.add("is-first-reveal");
    window.setTimeout(() => {
      walkthroughLayers[index].classList.remove("is-first-reveal");
    }, 1500);
  } else {
    walkthroughLayers[index].classList.remove("is-first-reveal");
  }

  Array.from(walkthroughProgress.children).forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
    if (dotIndex === index) dot.setAttribute("aria-current", "step");
    else dot.removeAttribute("aria-current");
  });
  walkthroughHint.style.opacity = index === 0 && walkthroughPosition < 0.18 ? "1" : "0";
  walkthroughActiveIndex = index;
}

function renderWalkthrough() {
  if (reduceMotion) {
    const headerBounds = walkthroughSection.getBoundingClientRect();
    const sectionIsVisible = headerBounds.top < window.innerHeight && headerBounds.bottom > 0;
    siteHeader.classList.toggle("is-walkthrough", sectionIsVisible);
    walkthroughLayers.forEach((layer, index) => {
      layer.classList.remove("is-leaving");
      layer.classList.add("is-active");
      layer.setAttribute("aria-hidden", "false");
      layer.querySelector(".walkthrough-copy").style.pointerEvents = "auto";
      if (walkthroughImages[index]) {
        walkthroughImages[index].style.opacity = "1";
        walkthroughImages[index].style.transform = "none";
        walkthroughImages[index].style.zIndex = "1";
      }
    });
    walkthroughActiveIndex = 0;
    return;
  }

  const progress = walkthroughPosition;
  const activeIndex = Math.round(progress);
  const imageIndex = Math.floor(progress);
  const transitionProgress = Math.min(1, progress - imageIndex);
  const mobile = window.matchMedia("(max-width: 720px)").matches;
  const zoom = mobile ? 0.15 : 0.25;

  setWalkthroughActiveStage(activeIndex);
  walkthroughLayers.forEach((layer, index) => {
    const image = walkthroughImages[index];
    const isCurrent = index === imageIndex;
    const isNext = index === imageIndex + 1 && index < walkthroughStages.length;
    const opacity = isCurrent ? 1 - transitionProgress : isNext ? transitionProgress : 0;
    const scale = isCurrent ? 1 + transitionProgress * zoom : isNext ? .9 + transitionProgress * .1 : 1;

    if (isCurrent || isNext) loadWalkthroughImage(index);
    if (image) {
      image.style.opacity = String(opacity);
      image.style.transform = `scale(${scale})`;
      image.style.zIndex = isCurrent ? "2" : isNext ? "1" : "0";
    }
  });

  const headerBounds = walkthroughSection.getBoundingClientRect();
  const sectionIsVisible = headerBounds.top < window.innerHeight && headerBounds.bottom > 0;
  siteHeader.classList.toggle("is-walkthrough", sectionIsVisible && !reduceMotion);

  if (USE_VIDEO && walkthroughVideo.readyState >= 2 && Number.isFinite(walkthroughVideo.duration)) {
    const normalizedProgress = progress / (walkthroughStages.length - 1);
    const videoTime = normalizedProgress * walkthroughVideo.duration;
    if (Math.abs(walkthroughVideo.currentTime - videoTime) > .03) walkthroughVideo.currentTime = videoTime;
  }
}

function animateWalkthrough() {
  const difference = walkthroughTarget - walkthroughPosition;
  walkthroughPosition += difference * 0.08;
  if (Math.abs(difference) < .001) walkthroughPosition = walkthroughTarget;
  renderWalkthrough();

  if (Math.abs(walkthroughTarget - walkthroughPosition) >= .001) {
    walkthroughFrame = requestAnimationFrame(animateWalkthrough);
  } else {
    walkthroughFrame = 0;
  }
}

function updateWalkthroughTarget() {
  walkthroughTarget = reduceMotion ? 0 : getWalkthroughProgress();
  if (!walkthroughFrame) walkthroughFrame = requestAnimationFrame(animateWalkthrough);
}

function scrollToWalkthroughStage(index) {
  if (reduceMotion) {
    walkthroughLayers[index].scrollIntoView({ behavior: "auto", block: "start" });
    return;
  }
  const sectionTop = window.scrollY + walkthroughSection.getBoundingClientRect().top;
  window.scrollTo({
    top: sectionTop + index * walkthroughStep,
    behavior: "smooth"
  });
}

createWalkthroughScenes();
decorateButtons();

if (USE_VIDEO && !reduceMotion) {
  walkthroughSection.classList.add("is-video-mode");
  walkthroughVideo.addEventListener("loadedmetadata", renderWalkthrough);
  walkthroughVideo.src = walkthroughVideo.dataset.src;
  walkthroughVideo.load();
} else if (reduceMotion) {
  walkthroughImages.forEach((image, index) => {
    if (index > 1) image.loading = "lazy";
    loadWalkthroughImage(index);
  });
} else {
  loadWalkthroughImage(0);
  loadWalkthroughImage(1);
}

setWalkthroughHeight();
walkthroughTarget = reduceMotion ? 0 : getWalkthroughProgress();
walkthroughPosition = walkthroughTarget;
renderWalkthrough();

walkthroughSection.addEventListener("keydown", (event) => {
  if (reduceMotion || (event.target instanceof Element && event.target.closest("a, button, input, select, textarea"))) return;
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const direction = event.key === "ArrowDown" ? 1 : -1;
  const nextIndex = Math.max(0, Math.min(walkthroughStages.length - 1, Math.round(walkthroughTarget) + direction));
  scrollToWalkthroughStage(nextIndex);
});

window.addEventListener("scroll", updateWalkthroughTarget, { passive: true });

const textReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const textRevealTargets = document.querySelectorAll(
  "main h2, main h3, main p"
);

textRevealTargets.forEach((target) => {
  if (!target.closest(".hero")) target.classList.add("text-reveal-up");
});

if (textReduceMotion) {
  textRevealTargets.forEach((target) => target.classList.add("is-revealed"));
} else if ("IntersectionObserver" in window) {
  const textRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  textRevealTargets.forEach((target) => {
    if (!target.closest(".hero")) textRevealObserver.observe(target);
  });
}
