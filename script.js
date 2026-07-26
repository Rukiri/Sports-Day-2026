/* ==========================================================================
   UGANDANS IN ITALY — SITE DATA
   --------------------------------------------------------------------------
   Everything in this file that leadership needs to update lives in the
   three arrays below (EVENTS, BUSINESSES, LEADERS) plus COMMUNITY_STATS.
   Edit the values, save the file, refresh the page — no build step needed.
   ========================================================================== */

/* ---- 1. EVENTS -----------------------------------------------------------
   This is the calendar. Add a new event by copying a block and editing it.
   date  : "YYYY-MM-DD"  (used to sort + decide upcoming vs past)
   time  : free text, e.g. "3:00 PM" or "All day"
   title : event name
   city  : city or venue, e.g. "Turin" or "Casa Africa, Milan"
   tag   : short category label, e.g. "Cultural", "Faith", "Sports", "Meeting"
   link  : optional URL for more info ("" if none)
--------------------------------------------------------------------------- */
const EVENTS = [
  {
    date: "2026-08-15",
    time: "12:00 PM",
    title: "Uganda Martyrs' Day Pilgrimage & Picnic",
    city: "Turin",
    tag: "Faith",
    link: ""
  },
  {
    date: "2026-09-06",
    time: "10:00 AM",
    title: "Back-to-School Orientation for New Students",
    city: "Milan",
    tag: "Students",
    link: ""
  },
  {
    date: "2026-10-09",
    time: "6:00 PM",
    title: "Uganda@64 Independence Anniversary Gala",
    city: "Casa Africa, Milan",
    tag: "Cultural",
    link: ""
  },
  {
    date: "2026-11-01",
    time: "2:00 PM",
    title: "Community General Assembly & Elections Update",
    city: "Bologna",
    tag: "Meeting",
    link: ""
  },
  {
    date: "2026-12-13",
    time: "5:00 PM",
    title: "End of Year Carols & Potluck",
    city: "Rome",
    tag: "Social",
    link: ""
  },
  {
    date: "2026-06-20",
    time: "1:00 PM",
    title: "Kampala-Turin Friendship Football Tournament",
    city: "Turin",
    tag: "Sports",
    link: ""
  }
];

/* ---- 2. BUSINESSES --------------------------------------------------------
   name     : business name
   category : e.g. "Restaurant", "Salon", "Transport", "Tour Operator", "Retail"
   desc     : one short sentence
   city     : city / region
   contact  : phone, whatsapp link, or website — shown as the card's link text
   href     : the actual link (tel:, https:, wa.me, etc.) — "#" if none yet
--------------------------------------------------------------------------- */
const BUSINESSES = [
  {
    name: "Kampala Kitchen",
    category: "Restaurant",
    desc: "Home-style Ugandan food — matoke, luwombo and rolex, made fresh every day.",
    city: "Milan",
    contact: "View menu",
    href: "#"
  },
  {
    name: "Nalongo Braids & Beauty",
    category: "Salon",
    desc: "Braiding, weaves and natural hair care for the whole community.",
    city: "Turin",
    contact: "Book on WhatsApp",
    href: "#"
  },
  {
    name: "NextStop Africa Tours",
    category: "Tour Operator",
    desc: "Safaris and heritage tours across Uganda and East Africa, run by Ugandans who know the roads.",
    city: "Serving all of Italy",
    contact: "Plan a trip",
    href: "#"
  },
  {
    name: "Ssenyonjo Transport & Cargo",
    category: "Transport",
    desc: "Airport runs, moving help, and Italy-to-Uganda barrel shipping.",
    city: "Bologna",
    contact: "Get a quote",
    href: "#"
  },
  {
    name: "Mama Betty's Tailoring",
    category: "Tailoring",
    desc: "Gomesi, kanzu and custom fits for weddings, graduations and Sunday best.",
    city: "Rome",
    contact: "Message on WhatsApp",
    href: "#"
  },
  {
    name: "Kireka Grocers",
    category: "Retail",
    desc: "Posho, matoke, dried fish and the spices that make it taste like home.",
    city: "Naples",
    contact: "Store hours",
    href: "#"
  }
];

/* ---- 3. LEADERSHIP ---------------------------------------------------------
   name  : full name
   role  : "Chairman", "Vice Chairperson", "Student Leader", etc.
   bio   : one short sentence
   photo : path to a photo, e.g. "assets/chairman.jpg" — leave "" for a
           placeholder with initials until a real photo is provided.
--------------------------------------------------------------------------- */
const LEADERS = [
  {
    name: "To be announced",
    role: "Chairman",
    bio: "Leads the community, represents it to Ugandan and Italian institutions, and chairs the general assembly.",
    photo: ""
  },
  {
    name: "To be announced",
    role: "Vice Chairperson",
    bio: "Supports the Chairman, leads on welfare matters, and steps in whenever needed.",
    photo: ""
  },
  {
    name: "To be announced",
    role: "Student Leader",
    bio: "Represents students across Italian universities and runs orientation for newcomers.",
    photo: ""
  }
];

/* ---- 4. COMMUNITY STATS (shown under the hero) ---------------------------- */
const COMMUNITY_STATS = [
  { num: "6,000+", label: "Ugandans across Italy" },
  { num: "14", label: "Cities with active groups" },
  { num: "1,000+", label: "Student members" },
  { num: "2011", label: "Community founded" }
];

/* ==========================================================================
   RENDERING — you shouldn't need to touch anything below this line.
   ========================================================================== */

const CRANE_BULLET = `<svg class="crane-bullet" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M6 40c8-2 14-8 16-16 1 6 5 11 10 13-3 1-5 4-5 7 4-2 9-2 13 1-2 3-6 4-9 3 2 3 6 4 10 3-4 4-10 6-16 5-7-1-13-6-16-13z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

function initials(name){
  if(!name || name.toLowerCase().includes("announced")) return "?";
  return name.split(" ").filter(Boolean).slice(0,2).map(w => w[0].toUpperCase()).join("");
}

function renderStats(){
  const row = document.getElementById("statsRow");
  row.innerHTML = COMMUNITY_STATS.map(s => `
    <div class="stat">
      <span class="stat-num">${s.num}</span>
      <span class="stat-label">${s.label}</span>
    </div>
  `).join("");
}

function renderEvents(filter = "upcoming"){
  const list = document.getElementById("eventList");
  const today = new Date(); today.setHours(0,0,0,0);

  let items = [...EVENTS].sort((a,b) => new Date(a.date) - new Date(b.date));

  items = items.filter(ev => {
    const d = new Date(ev.date + "T00:00:00");
    if(filter === "upcoming") return d >= today;
    if(filter === "past") return d < today;
    return true;
  });

  if(items.length === 0){
    list.innerHTML = `<div class="event-empty">No ${filter === "past" ? "past" : "upcoming"} events right now — check back soon.</div>`;
    return;
  }

  list.innerHTML = items.map(ev => {
    const d = new Date(ev.date + "T00:00:00");
    const isPast = d < today;
    const linkAttr = ev.link ? `href="${ev.link}" target="_blank" rel="noopener"` : "";
    const wrapTag = ev.link ? "a" : "div";
    return `
      <${wrapTag} class="event-card${isPast ? " is-past" : ""}" ${linkAttr}>
        <div class="event-date">
          <span class="day">${String(d.getDate()).padStart(2,"0")}</span>
          <span class="month">${MONTHS[d.getMonth()]} '${String(d.getFullYear()).slice(2)}</span>
        </div>
        <div class="event-body">
          <div class="event-title">${CRANE_BULLET}${ev.title}</div>
          <div class="event-meta"><span>${ev.time}</span><span>${ev.city}</span></div>
        </div>
        <span class="event-tag">${ev.tag}</span>
      </${wrapTag}>
    `;
  }).join("");
}

function renderBusinesses(){
  const grid = document.getElementById("businessGrid");
  grid.innerHTML = BUSINESSES.map(b => `
    <div class="biz-card">
      <div class="biz-top">
        <div class="biz-mark">${initials(b.name)}</div>
        <div>
          <div class="biz-name">${b.name}</div>
          <div class="biz-category">${b.category}</div>
        </div>
      </div>
      <p class="biz-desc">${b.desc}</p>
      <p class="biz-loc">📍 ${b.city}</p>
      <a class="biz-link" href="${b.href}" ${b.href && b.href !== "#" ? 'target="_blank" rel="noopener"' : ""}>${b.contact} →</a>
    </div>
  `).join("");
}

function renderLeaders(){
  const grid = document.getElementById("leaderGrid");
  grid.innerHTML = LEADERS.map(l => `
    <div class="leader-card">
      <div class="leader-photo">
        <span class="leader-role-ribbon">${l.role}</span>
        ${l.photo
          ? `<img src="${l.photo}" alt="${l.name}, ${l.role}">`
          : `<span class="leader-initials">${initials(l.name)}</span>`}
      </div>
      <h3 class="leader-name">${l.name}</h3>
      <p class="leader-title">${l.role}</p>
      <p class="leader-bio">${l.bio}</p>
    </div>
  `).join("");
}

function initFilters(){
  const chips = document.querySelectorAll(".chip");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-selected","false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected","true");
      renderEvents(chip.dataset.filter);
    });
  });
}

function initNav(){
  const toggle = document.getElementById("navToggle");
  const nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded","false");
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderStats();
  renderEvents("upcoming");
  renderBusinesses();
  renderLeaders();
  initFilters();
  initNav();
  document.getElementById("year").textContent = new Date().getFullYear();
});
