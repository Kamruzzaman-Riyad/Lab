// Fieldnote — Pure HTML, CSS & JS Online Course Storefront
// Connected to Firebase project: e-larning-33091 (loaded safely via dynamic CDN import)

const firebaseConfig = {
  apiKey: "AIzaSyDiK4B9bVtjyjbeXFwJNYhcqqVW0rxoECQ",
  authDomain: "e-larning-33091.firebaseapp.com",
  projectId: "e-larning-33091",
  storageBucket: "e-larning-33091.firebasestorage.app",
  messagingSenderId: "494079358518",
  appId: "1:494079358518:web:7906df326b0cddc15fca97",
  measurementId: "G-K7D1EMGZW5",
};

const COUPONS = {
  WELCOME10: { percent: 10, label: "10% off first enrollment" },
  SAVE20: { percent: 20, label: "20% launch discount" },
};

const SEED_COURSES = [
  {
    id: "design-systems-in-practice",
    title: "Design Systems in Practice",
    subtitle: "Build durable token architectures, accessible components, and clear documentation that teams actually adopt.",
    description: "Construct a production-ready component library from first principles: spacing math, optical typography scales, WCAG AA contrast pairing, and low-friction governance.",
    category: "Design",
    level: "Intermediate",
    price: 129,
    compareAtPrice: 179,
    instructor: "Hannah Lindholm",
    instructorRole: "Principal Product Designer",
    durationLabel: "6h 40m",
    rating: 4.9,
    reviewCount: 284,
    enrolledCount: 1840,
    updatedLabel: "Updated October 2026",
    imageUrl: "./images/ui-design.jpg",
    edition: "Edition 01",
    outcomes: [
      "Architect a three-tier semantic color and spacing token system",
      "Design flexible component APIs across Figma and code with zero drift",
      "Write concise adoption guides and run low-friction governance reviews",
      "Audit existing interfaces for contrast, focus rings, and keyboard usability",
    ],
    modules: [
      {
        id: "ds-m1",
        title: "Foundations & Token Architecture",
        lessons: [
          { id: "ds-l1", title: "Why most systems stall after month three", duration: 14, summary: "Structural differences between a component kit and an operational design system." },
          { id: "ds-l2", title: "Building a neutral scale and contrast pairs", duration: 26, summary: "Guarantee WCAG AA legibility across light and dark surfaces." },
          { id: "ds-l3", title: "Type ramps, line height, and tabular numerals", duration: 22, summary: "Responsive type scales that read cleanly across breakpoints." },
        ],
      },
      {
        id: "ds-m2",
        title: "Component APIs & Handoff",
        lessons: [
          { id: "ds-l4", title: "Designing resilient form inputs and states", duration: 31, summary: "Map default, hover, focus, disabled, and inline validation states." },
          { id: "ds-l5", title: "Documentation people actually read", duration: 19, summary: "Write crisp usage guidelines with concrete examples." },
        ],
      },
    ],
  },
  {
    id: "full-stack-react-typescript",
    title: "Full-Stack Web Engineering",
    subtitle: "Ship fast, maintainable web applications with clean architecture, state modeling, and Firebase.",
    description: "Learn how senior engineers structure production web apps: authentication, optimistic mutations, Firestore data modeling, and resilient error handling.",
    category: "Engineering",
    level: "Intermediate",
    price: 149,
    compareAtPrice: 199,
    instructor: "David Okafor",
    instructorRole: "Staff Frontend Engineer",
    durationLabel: "9h 15m",
    rating: 4.9,
    reviewCount: 412,
    enrolledCount: 2690,
    updatedLabel: "Updated November 2026",
    imageUrl: "./images/web-engineering.jpg",
    edition: "Edition 02",
    outcomes: [
      "Model document data cleanly inside Cloud Firestore",
      "Build authentication and resilient client-side fallbacks",
      "Write strict service boundaries and validation logic",
      "Profile performance and ship accessible interactions",
    ],
    modules: [
      {
        id: "fs-m1",
        title: "Clean Architecture & State Boundaries",
        lessons: [
          { id: "fs-l1", title: "Structuring features instead of dumping folders", duration: 21, summary: "Organize domain logic and repositories cleanly." },
          { id: "fs-l2", title: "Optimistic updates and rollbacks", duration: 29, summary: "Give immediate feedback while preserving data integrity." },
        ],
      },
      {
        id: "fs-m2",
        title: "Firebase Auth & Security Rules",
        lessons: [
          { id: "fs-l3", title: "Firestore security rules without guesswork", duration: 34, summary: "Write least-privilege rules validating ownership." },
          { id: "fs-l4", title: "Graceful degradation in production", duration: 18, summary: "Keep browsing available even if remote reads fail." },
        ],
      },
    ],
  },
  {
    id: "focused-product-strategy",
    title: "Focused Product Strategy",
    subtitle: "Turn ambiguous customer research into sharp positioning, prioritized roadmaps, and measurable releases.",
    description: "Run crisp discovery interviews, kill low-leverage feature requests, and write one-page product briefs that align engineering and leadership quickly.",
    category: "Product",
    level: "Beginner",
    price: 99,
    instructor: "Nadia Benali",
    instructorRole: "VP of Product",
    durationLabel: "4h 50m",
    rating: 4.8,
    reviewCount: 169,
    enrolledCount: 1120,
    updatedLabel: "Updated September 2026",
    imageUrl: "./images/product-strategy.jpg",
    edition: "Edition 03",
    outcomes: [
      "Conduct unbiased customer interviews focused on past behavior",
      "Write one-page briefs linking user problems to revenue impact",
      "Sequence roadmaps around risk reduction rather than wish lists",
      "Run lightweight post-launch reviews that sharpen future bets",
    ],
    modules: [
      {
        id: "ps-m1",
        title: "Discovery & Signal Extraction",
        lessons: [
          { id: "ps-l1", title: "Interviewing without leading the witness", duration: 20, summary: "Timeline walkthroughs of real customer workflows." },
          { id: "ps-l2", title: "Choosing a single quarterly constraint", duration: 17, summary: "Focus your team on the bottleneck that matters most." },
        ],
      },
      {
        id: "ps-m2",
        title: "Writing Briefs",
        lessons: [
          { id: "ps-l3", title: "The one-page product brief", duration: 24, summary: "Scope, non-goals, edge cases, and success criteria." },
        ],
      },
    ],
  },
  {
    id: "editorial-brand-marketing",
    title: "Editorial Brand & Launch Marketing",
    subtitle: "Sell digital products and courses with honest positioning, high-trust landing pages, and compounding email sequences.",
    description: "Skip loud countdown timers. Build a durable marketing system grounded in crisp copywriting, clear proof, and launch emails subscribers appreciate reading.",
    category: "Marketing",
    level: "Beginner",
    price: 89,
    compareAtPrice: 120,
    instructor: "Claire Deschamps",
    instructorRole: "Brand Strategist & Writer",
    durationLabel: "5h 10m",
    rating: 4.9,
    reviewCount: 205,
    enrolledCount: 1530,
    updatedLabel: "Updated October 2026",
    imageUrl: "./images/brand-marketing.jpg",
    edition: "Edition 04",
    outcomes: [
      "Craft product pages that answer real buyer skepticism without hype",
      "Write a five-part launch email sequence that converts calmly",
      "Repurpose core lessons into practical editorial essays",
      "Design simple bundle offers that lift average order value",
    ],
    modules: [
      {
        id: "bm-m1",
        title: "Positioning & Storefront Copy",
        lessons: [
          { id: "bm-l1", title: "Clarity over cleverness on your sales page", duration: 18, summary: "Audit headlines, outcomes, and proof placement." },
          { id: "bm-l2", title: "Building a calm five-email launch cadence", duration: 25, summary: "Teaching emails, previews, and honest FAQ follow-ups." },
        ],
      },
    ],
  },
  {
    id: "producing-sharp-course-video",
    title: "Producing Sharp Course Video",
    subtitle: "Record, light, edit, and publish studio-quality educational lessons from a compact desk setup.",
    description: "Turn an ordinary room into a crisp recording studio with clean vocal audio, diffused one-light framing, and tight screen-recording pacing.",
    category: "Design",
    level: "Beginner",
    price: 109,
    instructor: "Tomasz Zielinski",
    instructorRole: "Director & Technical Educator",
    durationLabel: "5h 35m",
    rating: 4.8,
    reviewCount: 138,
    enrolledCount: 940,
    updatedLabel: "Updated August 2026",
    imageUrl: "./images/video-production.jpg",
    edition: "Edition 05",
    outcomes: [
      "Dial in clean vocal audio on a modest budget",
      "Light your desk with one diffused key light and window fill",
      "Script and pace screen recordings for high retention",
      "Export crisp 4K masters with organized chapter markers",
    ],
    modules: [
      {
        id: "vp-m1",
        title: "Audio, Lighting & Framing",
        lessons: [
          { id: "vp-l1", title: "Audio carries 80% of perceived video quality", duration: 19, summary: "Microphone choice and placement in untreated rooms." },
          { id: "vp-l2", title: "One-light desk cinematography", duration: 27, summary: "Shape flattering depth with soft diffusion." },
        ],
      },
    ],
  },
  {
    id: "pricing-and-selling-digital-products",
    title: "Pricing & Selling Digital Products",
    subtitle: "Structure tiers, bundles, purchasing-power discounts, and checkout flows that respect your buyers.",
    description: "A concise field guide for independent creators turning expertise into sustainable digital product and course revenue.",
    category: "Marketing",
    level: "Advanced",
    price: 79,
    instructor: "Kamruzzaman Riyad",
    instructorRole: "Founder & Course Creator",
    durationLabel: "3h 45m",
    rating: 4.9,
    reviewCount: 94,
    enrolledCount: 680,
    updatedLabel: "Updated December 2026",
    edition: "Edition 06",
    outcomes: [
      "Select honest anchor pricing for courses vs. complete bundles",
      "Reduce checkout abandonment by trimming unnecessary friction",
      "Onboard new students smoothly in the first five minutes",
      "Track cohort revenue, net margins, and repeat conversion",
    ],
    modules: [
      {
        id: "dp-m1",
        title: "Revenue Models & Checkout Craft",
        lessons: [
          { id: "dp-l1", title: "Pricing anchored to outcome, not video hours", duration: 22, summary: "Why tight playbooks outperform bloated archives." },
          { id: "dp-l2", title: "Friction-free purchase & first lesson", duration: 19, summary: "Keep momentum straight from receipt to lesson one." },
        ],
      },
    ],
  },
];

const RULES_TEXT = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /courses/{courseId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /orders/{orderId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }
    match /enrollments/{enrollmentId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.courseId == resource.data.courseId;
      allow delete: if false;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}`;

// Safe localStorage helpers
const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeLS = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

// Firebase handles (loaded dynamically so CDN blocks never cause a blank screen)
let fb = null;

const state = {
  view: "home",
  selectedCourseId: null,
  openModuleId: null,
  learningCourseId: null,
  activeLessonId: null,
  category: "All",
  search: "",
  sort: "featured",
  manageTab: "courses",
  manageFeedback: "",
  cartStep: "bag",
  coupon: null,
  lastOrder: null,
  user: null,
  catalogSource: "local",
  courses: readLS("fn_courses_v2", SEED_COURSES),
  cart: readLS("fn_cart_v2", []),
  orders: readLS("fn_orders_v2", []),
  enrollments: readLS("fn_enrollments_v2", []),
};

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function allLessons(course) {
  return (course.modules || []).flatMap((m) => m.lessons || []);
}

let toastTimer;
function toast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

// Cover helper (photo with automatic styled plate fallback)
function renderCoverHTML(course, isDetail = false) {
  const plate = `
    <div class="cover-plate">
      <div class="cover-meta"><span>${esc(course.category)}</span><span>${esc(course.edition || "Fieldnote")}</span></div>
      <p class="cover-title" ${isDetail ? 'style="font-size:28px;max-width:22ch;"' : ""}>${esc(course.title)}</p>
    </div>`;
  if (!course.imageUrl) return plate;
  return `
    <img src="${esc(course.imageUrl)}" alt="${esc(course.title)}" referrerpolicy="no-referrer" loading="${isDetail ? "eager" : "lazy"}" onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');" />
    <div class="hidden" style="width:100%;height:100%;">${plate}</div>
  `;
}

// Initialize Firebase asynchronously without blocking first paint
async function initFirebase() {
  try {
    const [appMod, authMod, fsMod, analyticsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js"),
    ]);

    const app = appMod.initializeApp(firebaseConfig);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);
    const googleProvider = new authMod.GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });

    analyticsMod.isSupported().then((ok) => ok && analyticsMod.getAnalytics(app)).catch(() => {});

    fb = { app, auth, db, googleProvider, authMod, fsMod };

    authMod.onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        state.user = {
          uid: fbUser.uid,
          name: fbUser.displayName || (fbUser.email || "Student").split("@")[0],
          email: fbUser.email || "",
        };
        await syncUserRecords(fbUser.uid);
      } else {
        state.user = null;
      }
      updateHeader();
      if (state.view === "learning" || state.view === "manage") render();
    });

    await loadCoursesFromFirestore();
  } catch (err) {
    console.warn("Firebase CDN unavailable; running with localStorage fallback:", err);
  }
}

async function loadCoursesFromFirestore() {
  if (!fb) return;
  try {
    const { collection, getDocs, query, limit } = fb.fsMod;
    const snap = await getDocs(query(collection(fb.db, "courses"), limit(50)));
    if (!snap.empty) {
      state.courses = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      state.catalogSource = "firestore";
      writeLS("fn_courses_v2", state.courses);
      render();
    }
  } catch {
    // Keep starter catalog until Firestore rules allow reading.
  }
}

async function syncUserRecords(uid) {
  if (!fb) return;
  try {
    const { collection, getDocs, query, where, limit } = fb.fsMod;
    const [oSnap, eSnap] = await Promise.all([
      getDocs(query(collection(fb.db, "orders"), where("userId", "==", uid), limit(50))),
      getDocs(query(collection(fb.db, "enrollments"), where("userId", "==", uid), limit(50))),
    ]);
    const oMap = new Map(state.orders.map((o) => [o.id, o]));
    oSnap.forEach((d) => oMap.set(d.id, { id: d.id, ...d.data() }));
    state.orders = [...oMap.values()].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));

    const eMap = new Map(state.enrollments.map((e) => [e.courseId, e]));
    eSnap.forEach((d) => eMap.set(d.data().courseId, { id: d.id, ...d.data() }));
    state.enrollments = [...eMap.values()];

    writeLS("fn_orders_v2", state.orders);
    writeLS("fn_enrollments_v2", state.enrollments);
  } catch {
    // Local fallback remains active.
  }
}

function updateHeader() {
  const countEl = $("#cart-count");
  if (countEl) countEl.textContent = String(state.cart.length);
  const label = state.user ? state.user.name.split(" ")[0] : "Sign In";
  $("#auth-nav-btn").textContent = label;
  $("#mobile-auth-btn").textContent = label;
  $("#footer-auth-btn").textContent = state.user ? "Account" : "Sign In";

  document.querySelectorAll(".nav-link[data-nav]").forEach((btn) => {
    const target = btn.getAttribute("data-nav");
    const active = target === state.view || (target === "home" && state.view === "course");
    btn.classList.toggle("active", active);
  });
}

function isEnrolled(courseId) {
  return state.enrollments.some((e) => e.courseId === courseId);
}

function getFilteredCourses() {
  const q = state.search.trim().toLowerCase();
  const list = state.courses.filter((c) => {
    const catOk = state.category === "All" || c.category === state.category;
    const qOk =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return catOk && qOk;
  });
  return list.sort((a, b) => {
    if (state.sort === "price-asc") return a.price - b.price;
    if (state.sort === "price-desc") return b.price - a.price;
    if (state.sort === "rating") return (b.rating || 5) - (a.rating || 5);
    return (b.enrolledCount || 0) - (a.enrolledCount || 0);
  });
}

// Views
function renderHome() {
  const cats = ["All", "Design", "Engineering", "Product", "Marketing"];
  const courses = getFilteredCourses();

  return `
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-copy">
            <p class="xs subtle">Independent Online Courses</p>
            <h1 class="hero-title">Practical courses for people who build things.</h1>
            <p class="hero-text">Self-paced curricula across design, engineering, product, and marketing. Structured lessons, downloadable templates, and lifetime updates.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" id="hero-browse-btn">Browse Courses →</button>
              ${state.enrollments.length ? `<button class="btn-link" data-nav="learning">Go to My Learning</button>` : ""}
            </div>
          </div>

          <div class="hero-media">
            <img src="./images/hero.jpg" alt="Minimalist creative studio desk with laptop and open linen notebook" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');" />
            <div class="hero-fallback hidden">
              <span class="xs">Fieldnote Academy</span>
              <p style="font-family:var(--font-display);font-size:28px;max-width:18ch;">Learn at your own pace with structured, craft-led courses.</p>
            </div>
          </div>
        </div>

        <dl class="kpi-strip">
          <div><dt class="xs subtle">Courses Available</dt><dd class="kpi-value tabular">${state.courses.length}</dd></div>
          <div><dt class="xs subtle">Enrolled Students</dt><dd class="kpi-value tabular">8,800+</dd></div>
          <div><dt class="xs subtle">Average Rating</dt><dd class="kpi-value tabular">4.9 / 5</dd></div>
          <div><dt class="xs subtle">Refund Window</dt><dd class="kpi-value tabular">30 days</dd></div>
        </dl>
      </div>
    </section>

    <section class="section" id="catalog">
      <div class="container">
        <div class="section-head">
          <div>
            <h2 class="section-title">Course Catalog</h2>
            <p class="small muted" style="margin-top:6px;">One-time purchase with lifetime access and downloadable project files.</p>
          </div>
          <div class="toolbar">
            <input type="search" id="search-input" placeholder="Search courses..." value="${esc(state.search)}" aria-label="Search courses" />
            <select id="sort-select" aria-label="Sort courses">
              <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Featured</option>
              <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
              <option value="rating" ${state.sort === "rating" ? "selected" : ""}>Highest Rated</option>
            </select>
          </div>
        </div>

        <div class="filter-tabs">
          ${cats.map((c) => `<button class="tab-btn ${state.category === c ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
        </div>

        ${
          courses.length === 0
            ? `<div class="panel" style="margin-top:32px;text-align:center;padding:56px 24px;">
                <p style="font-family:var(--font-display);font-size:22px;">No matching courses</p>
                <p class="small muted" style="margin-top:8px;">Try clearing your search or selecting another category.</p>
                <button class="btn btn-outline" id="reset-filters-btn" style="margin-top:20px;">Reset Filters</button>
              </div>`
            : `<div class="course-grid">
                ${courses
                  .map((c) => {
                    const owned = isEnrolled(c.id);
                    const inBag = state.cart.includes(c.id);
                    const btnClass = owned ? "btn-tint" : inBag ? "btn-outline" : "btn-primary";
                    const btnLabel = owned ? "Open Course" : inBag ? "In Bag" : "Add to Bag";
                    return `
                      <article class="course-card">
                        <div class="cover-wrap" data-open-course="${esc(c.id)}">
                          ${renderCoverHTML(c)}
                        </div>
                        <div class="card-body">
                          <div>
                            <p class="xs subtle tabular">${esc(c.category)} · ${esc(c.durationLabel)} · ${esc(c.level)}</p>
                            <button class="card-title" data-open-course="${esc(c.id)}">${esc(c.title)}</button>
                            <p class="xs muted" style="margin-top:4px;">${esc(c.instructor)}</p>
                          </div>
                          <div class="card-foot">
                            <div>
                              <span class="price tabular">$${c.price}</span>
                              ${c.compareAtPrice && c.compareAtPrice > c.price ? `<span class="price-old tabular">$${c.compareAtPrice}</span>` : ""}
                            </div>
                            <button class="btn btn-sm ${btnClass}" data-add-cart="${esc(c.id)}">${btnLabel}</button>
                          </div>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>`
        }
      </div>
    </section>

    <section class="section">
      <div class="container story-grid">
        <div>
          <h2 class="section-title">Built for deep focus, not endless scrolling.</h2>
          <p class="small muted" style="margin-top:14px;line-height:1.7;">Every Fieldnote course is structured like a concise handbook: crisp chapters, clear takeaways, and working files you can adapt right away.</p>
          <p class="small" style="margin-top:20px;line-height:1.65;">“I finished Design Systems in Practice over two weekends and rebuilt our component tokens at work.”</p>
          <p class="xs subtle" style="margin-top:6px;">Maya Patel, Senior Designer at Northbeam</p>
        </div>
        <div class="principles-grid">
          <div><h3 class="small" style="font-weight:600;">01. Buy once, keep forever</h3><p class="small muted" style="margin-top:6px;line-height:1.6;">No monthly subscription. Receive every future lesson update automatically.</p></div>
          <div><h3 class="small" style="font-weight:600;">02. Ready-to-use files</h3><p class="small muted" style="margin-top:6px;line-height:1.6;">Worksheets, checklists, and starter templates included inside your library.</p></div>
          <div><h3 class="small" style="font-weight:600;">03. Track progress & notes</h3><p class="small muted" style="margin-top:6px;line-height:1.6;">Check off completed lessons, save personal notes, and earn a certificate.</p></div>
          <div><h3 class="small" style="font-weight:600;">04. 30-day refund guarantee</h3><p class="small muted" style="margin-top:6px;line-height:1.6;">Request a full refund within 30 days if a course is not the right fit.</p></div>
        </div>
      </div>
    </section>
  `;
}

function renderCourseDetail() {
  const course = state.courses.find((c) => c.id === state.selectedCourseId);
  if (!course) return renderHome();
  const owned = isEnrolled(course.id);
  const inBag = state.cart.includes(course.id);
  const modules = course.modules || [];
  const openMod = state.openModuleId ?? modules[0]?.id ?? "";
  const savings = course.compareAtPrice && course.compareAtPrice > course.price ? course.compareAtPrice - course.price : 0;

  return `
    <div class="container" style="padding:40px 24px 72px;">
      <button class="small muted" data-nav="home" style="margin-bottom:28px;">← Back to Courses</button>
      <div class="two-col">
        <div>
          <p class="xs subtle">${esc(course.category)} · ${esc(course.level)} · ${esc(course.durationLabel)} · ${esc(course.updatedLabel || "Updated 2026")}</p>
          <h1 class="hero-title" style="font-size:clamp(2rem,3.5vw,2.75rem);">${esc(course.title)}</h1>
          <p class="hero-text">${esc(course.subtitle)}</p>

          <div class="detail-cover">${renderCoverHTML(course, true)}</div>

          <div style="margin-top:36px;padding-top:28px;border-top:1px solid var(--line);">
            <h2 style="font-family:var(--font-display);font-size:24px;">About this course</h2>
            <p class="small muted" style="margin-top:12px;line-height:1.75;max-width:65ch;">${esc(course.description || course.subtitle)}</p>
            <h3 class="small" style="margin-top:24px;font-weight:600;">What you will learn</h3>
            <ul style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px 20px;">
              ${(course.outcomes || []).map((o) => `<li class="small muted">✓ &nbsp;${esc(o)}</li>`).join("")}
            </ul>
          </div>

          <div style="margin-top:36px;padding-top:28px;border-top:1px solid var(--line);">
            <h2 style="font-family:var(--font-display);font-size:24px;">Curriculum</h2>
            <div style="margin-top:14px;border-top:1px solid var(--line);">
              ${modules
                .map((m, idx) => {
                  const isOpen = openMod === m.id;
                  return `
                    <div class="module-item">
                      <button class="accordion-head" data-toggle-mod="${esc(m.id)}">
                        <div>
                          <span class="xs subtle tabular">Module ${String(idx + 1).padStart(2, "0")}</span>
                          <p class="small" style="font-weight:600;margin-top:2px;">${esc(m.title)}</p>
                        </div>
                        <span class="xs subtle">${isOpen ? "Hide" : "Show"}</span>
                      </button>
                      ${
                        isOpen
                          ? `<ul style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">
                              ${(m.lessons || [])
                                .map(
                                  (l) => `
                                  <li style="display:flex;justify-content:space-between;gap:16px;">
                                    <div>
                                      <p class="small" style="font-weight:500;">${esc(l.title)}</p>
                                      <p class="xs subtle" style="margin-top:2px;">${esc(l.summary)}</p>
                                    </div>
                                    <span class="xs subtle tabular">${l.duration} min</span>
                                  </li>`
                                )
                                .join("")}
                            </ul>`
                          : ""
                      }
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>

        <aside class="panel sticky-panel">
          <p class="xs subtle">One-time enrollment</p>
          <div style="margin-top:8px;display:flex;align-items:baseline;gap:10px;">
            <span class="tabular" style="font-family:var(--font-display);font-size:40px;font-weight:600;">$${course.price}</span>
            ${savings ? `<span class="price-old tabular" style="font-size:16px;margin:0;">$${course.compareAtPrice}</span><span class="xs tabular" style="color:var(--accent);font-weight:600;">Save $${savings}</span>` : ""}
          </div>
          <p class="xs muted tabular" style="margin-top:8px;">${(course.rating || 4.9).toFixed(1)} rating (${course.reviewCount || 0} reviews) · ${(course.enrolledCount || 0).toLocaleString()} students</p>

          <div style="margin-top:22px;display:flex;flex-direction:column;gap:10px;">
            ${
              owned
                ? `<button class="btn btn-primary btn-full" data-start-learning="${esc(course.id)}">Continue Learning</button>`
                : `
                  <button class="btn btn-primary btn-full" data-buy-now="${esc(course.id)}">Enroll Now</button>
                  <button class="btn btn-outline btn-full" data-add-cart="${esc(course.id)}">${inBag ? "View in Bag" : "Add to Bag"}</button>
                `
            }
          </div>

          <dl style="margin-top:24px;padding-top:20px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:10px;" class="small">
            <div style="display:flex;justify-content:space-between;"><dt class="muted">Instructor</dt><dd>${esc(course.instructor)}</dd></div>
            <div style="display:flex;justify-content:space-between;"><dt class="muted">Access</dt><dd>Lifetime updates</dd></div>
            <div style="display:flex;justify-content:space-between;"><dt class="muted">Certificate</dt><dd>Included on completion</dd></div>
            <div style="display:flex;justify-content:space-between;"><dt class="muted">Guarantee</dt><dd>30-day full refund</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  `;
}

function renderLearning() {
  const pairs = state.enrollments
    .map((en) => {
      const course = state.courses.find((c) => c.id === en.courseId);
      return course ? { course, en } : null;
    })
    .filter(Boolean);

  if (pairs.length === 0) {
    return `
      <div class="container" style="padding:88px 24px;text-align:center;">
        <h1 class="section-title">Your learning library</h1>
        <p class="small muted" style="margin:12px auto 0;max-width:44ch;line-height:1.6;">You have not enrolled in any courses yet. Once you complete an order, every lesson appears here.</p>
        <div style="margin-top:24px;display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-nav="home">Explore Courses</button>
          ${!state.user ? `<button class="btn btn-outline" id="learning-signin-btn">Sign In to Sync Purchases</button>` : ""}
        </div>
      </div>
    `;
  }

  const active = pairs.find((p) => p.course.id === state.learningCourseId);
  if (!active) {
    return `
      <div class="container" style="padding:48px 24px 72px;">
        <h1 class="section-title">My Learning</h1>
        <p class="small muted" style="margin-top:6px;">Continue across ${pairs.length} enrolled ${pairs.length === 1 ? "course" : "courses"}.</p>
        <div class="course-grid">
          ${pairs
            .map(({ course, en }) => {
              const lessons = allLessons(course);
              const done = (en.completedLessonIds || []).filter((id) => lessons.some((l) => l.id === id)).length;
              const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
              return `
                <article class="course-card">
                  <div class="cover-wrap" data-start-learning="${esc(course.id)}">${renderCoverHTML(course)}</div>
                  <div class="card-body">
                    <div>
                      <p class="xs subtle">${esc(course.category)} · ${esc(course.instructor)}</p>
                      <p class="card-title" style="margin-top:6px;">${esc(course.title)}</p>
                    </div>
                    <div style="margin-top:18px;">
                      <div style="display:flex;justify-content:space-between;" class="xs muted tabular"><span>${pct}% complete</span><span>${done}/${lessons.length} lessons</span></div>
                      <div class="progress-track" style="margin-top:6px;"><div class="progress-fill" style="width:${pct}%"></div></div>
                      <button class="btn btn-outline btn-full" data-start-learning="${esc(course.id)}" style="margin-top:14px;">${pct === 100 ? "Review Course" : "Open Course"}</button>
                    </div>
                  </div>
                </article>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  const { course, en } = active;
  const lessons = allLessons(course);
  const lesson = lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
  const lessonIdx = lesson ? lessons.findIndex((l) => l.id === lesson.id) : 0;
  const doneIds = (en.completedLessonIds || []).filter((id) => lessons.some((l) => l.id === id));
  const isDone = lesson && doneIds.includes(lesson.id);
  const pct = lessons.length ? Math.round((doneIds.length / lessons.length) * 100) : 0;

  return `
    <div class="container" style="padding:36px 24px 72px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;padding-bottom:20px;border-bottom:1px solid var(--line);flex-wrap:wrap;">
        <button class="small muted" id="back-library-btn">← Library / <strong style="color:var(--ink);">${esc(course.title)}</strong></button>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="xs muted tabular">${pct}% complete (${doneIds.length}/${lessons.length})</span>
          ${pct === 100 ? `<button class="btn btn-sm btn-primary" id="view-cert-btn">View Certificate</button>` : ""}
        </div>
      </div>

      <div class="two-col" style="margin-top:28px;">
        <div>
          ${
            lesson
              ? `
            <div class="lesson-stage">
              <div class="cover-meta"><span>Lesson ${lessonIdx + 1} of ${lessons.length}</span><span class="tabular">${lesson.duration}:00</span></div>
              <div>
                <h2 style="font-family:var(--font-display);font-size:28px;line-height:1.25;">${esc(lesson.title)}</h2>
                <p style="margin-top:10px;font-size:14px;color:rgba(255,255,255,0.78);max-width:52ch;line-height:1.6;">${esc(lesson.summary)}</p>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn ${isDone ? "btn-tint" : "btn-primary"}" data-toggle-lesson="${esc(lesson.id)}">${isDone ? "✓ Completed" : "Mark as Complete"}</button>
                ${lessonIdx < lessons.length - 1 ? `<button class="btn btn-outline" data-select-lesson="${esc(lessons[lessonIdx + 1].id)}">Next Lesson →</button>` : ""}
              </div>
            </div>
            <div style="margin-top:24px;">
              <label class="field-label" for="lesson-note">Your notes (saves automatically)</label>
              <textarea id="lesson-note" rows="4" placeholder="Capture ideas, timestamps, or action items...">${esc((en.notes && en.notes[lesson.id]) || "")}</textarea>
            </div>`
              : ""
          }
        </div>

        <aside class="panel" style="padding:20px;">
          <p class="small" style="font-weight:600;">Course Syllabus</p>
          <div class="progress-track" style="margin:12px 0 16px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${lessons
              .map((l) => {
                const activeL = lesson && lesson.id === l.id;
                const doneL = doneIds.includes(l.id);
                return `
                  <button data-select-lesson="${esc(l.id)}" style="text-align:left;padding:10px 12px;display:flex;justify-content:space-between;gap:10px;background:${activeL ? "var(--accent-tint)" : "transparent"};color:${activeL ? "var(--accent)" : "var(--ink)"};">
                    <span class="small" style="font-weight:500;">${doneL ? "✓ " : "○ "}${esc(l.title)}</span>
                    <span class="xs subtle tabular">${l.duration}m</span>
                  </button>`;
              })
              .join("")}
          </div>
        </aside>
      </div>
    </div>
  `;
}

function renderManage() {
  const revenue = state.orders.reduce((s, o) => s + (o.total || 0), 0);
  const students = state.courses.reduce((s, c) => s + (c.enrolledCount || 0), 0);

  return `
    <div class="container" style="padding:48px 24px 72px;">
      <div class="section-head" style="padding-bottom:28px;border-bottom:1px solid var(--line);">
        <div>
          <h1 class="section-title">Storefront Management</h1>
          <p class="small muted" style="margin-top:6px;">Publish courses, review incoming orders, and connect your Firebase project.</p>
        </div>
        <button class="btn btn-primary" id="new-course-btn">+ New Course</button>
      </div>

      <dl class="kpi-strip" style="margin-top:0;padding:28px 0;border-top:none;border-bottom:1px solid var(--line);">
        <div><dt class="xs subtle">Order Revenue</dt><dd class="kpi-value tabular">$${revenue.toLocaleString()}</dd></div>
        <div><dt class="xs subtle">Completed Orders</dt><dd class="kpi-value tabular">${state.orders.length}</dd></div>
        <div><dt class="xs subtle">Published Courses</dt><dd class="kpi-value tabular">${state.courses.length}</dd></div>
        <div><dt class="xs subtle">Total Students</dt><dd class="kpi-value tabular">${students.toLocaleString()}</dd></div>
      </dl>

      <div class="filter-tabs">
        <button class="tab-btn ${state.manageTab === "courses" ? "active" : ""}" data-mtab="courses">Courses</button>
        <button class="tab-btn ${state.manageTab === "orders" ? "active" : ""}" data-mtab="orders">Orders</button>
        <button class="tab-btn ${state.manageTab === "firebase" ? "active" : ""}" data-mtab="firebase">Firebase Setup</button>
      </div>

      ${state.manageFeedback ? `<div class="notice">${esc(state.manageFeedback)}</div>` : ""}

      ${
        state.manageTab === "courses"
          ? `
        <div class="table-wrap">
          <table>
            <thead><tr><th>Course</th><th>Category</th><th>Instructor</th><th class="text-right">Price</th><th class="text-right">Actions</th></tr></thead>
            <tbody>
              ${state.courses
                .map(
                  (c) => `
                  <tr>
                    <td><strong>${esc(c.title)}</strong><div class="xs subtle">${esc(c.level)} · ${esc(c.durationLabel)}</div></td>
                    <td class="muted">${esc(c.category)}</td>
                    <td class="muted">${esc(c.instructor)}</td>
                    <td class="text-right tabular"><strong>$${c.price}</strong></td>
                    <td class="text-right">
                      <button class="xs btn-link" data-edit-course="${esc(c.id)}" style="margin-right:12px;">Edit</button>
                      <button class="xs" style="color:var(--danger);" data-delete-course="${esc(c.id)}">Delete</button>
                    </td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`
          : state.manageTab === "orders"
          ? `
        <div class="table-wrap">
          ${
            state.orders.length === 0
              ? `<p class="small muted" style="padding:40px;text-align:center;">No orders yet. Add a course to your bag and complete checkout to preview orders here.</p>`
              : `<table>
                  <thead><tr><th>Order</th><th>Customer</th><th>Courses</th><th class="text-right">Total</th></tr></thead>
                  <tbody>
                    ${state.orders
                      .map(
                        (o) => `
                        <tr>
                          <td class="mono xs">${esc(o.orderNumber)}</td>
                          <td>${esc(o.customerName)}<div class="xs subtle">${esc(o.customerEmail)}</div></td>
                          <td class="muted">${esc((o.items || []).map((i) => i.title).join(", "))}</td>
                          <td class="text-right tabular"><strong>$${o.total}</strong></td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>`
          }
        </div>`
          : `
        <div class="two-col" style="margin-top:24px;">
          <div class="panel form-stack">
            <h2 style="font-family:var(--font-display);font-size:22px;">Connected Firebase Project</h2>
            <p class="small muted" style="line-height:1.6;">Project ID: <span class="mono">${firebaseConfig.projectId}</span></p>
            <p class="small muted">Catalog source: <strong>${state.catalogSource === "firestore" ? "Cloud Firestore" : "Local starter catalog"}</strong></p>
            <button class="btn btn-primary" id="seed-firestore-btn">Sync Courses to Firestore</button>
            <p class="xs subtle" style="line-height:1.5;">In Firebase Console, enable Firestore Database and Authentication, add <span class="mono">kamruzzaman-riyad.github.io</span> to Authorized domains, and publish the rules.</p>
          </div>
          <div class="panel" style="padding:0;">
            <div style="padding:12px 18px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">
              <span class="xs muted">firestore.rules</span>
              <button class="xs btn-link" id="copy-rules-btn">Copy Rules</button>
            </div>
            <pre class="rules-box">${esc(RULES_TEXT)}</pre>
          </div>
        </div>`
      }
    </div>
  `;
}

function renderCartDrawer() {
  const items = state.cart.map((id) => state.courses.find((c) => c.id === id)).filter(Boolean);
  const subtotal = items.reduce((s, c) => s + c.price, 0);
  const couponObj = state.coupon ? COUPONS[state.coupon] : null;
  const discount = couponObj ? Math.round((subtotal * couponObj.percent) / 100) : 0;
  const total = Math.max(0, subtotal - discount);

  $("#cart-title").textContent =
    state.cartStep === "bag"
      ? `Your Bag (${items.length})`
      : state.cartStep === "checkout"
      ? "Checkout"
      : "Order Confirmed";

  if (state.cartStep === "bag") {
    $("#cart-body").innerHTML =
      items.length === 0
        ? `<div style="text-align:center;padding:56px 0;"><p style="font-family:var(--font-display);font-size:20px;">Your bag is empty</p><p class="small muted" style="margin-top:8px;">Add a course from the catalog to begin learning.</p></div>`
        : `<div class="form-stack">
            ${items
              .map(
                (c) => `
                <div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:16px;border-bottom:1px solid var(--line);">
                  <div>
                    <p class="xs subtle">${esc(c.category)}</p>
                    <p class="small" style="font-weight:600;margin-top:2px;">${esc(c.title)}</p>
                    <p class="xs muted">${esc(c.instructor)}</p>
                  </div>
                  <div style="text-align:right;">
                    <p class="small tabular" style="font-weight:600;">$${c.price}</p>
                    <button class="xs subtle" data-remove-cart="${esc(c.id)}" style="margin-top:6px;">Remove</button>
                  </div>
                </div>`
              )
              .join("")}
            <div>
              <label class="field-label" for="coupon-input">Promo code (WELCOME10 or SAVE20)</label>
              <div style="display:flex;gap:8px;">
                <input id="coupon-input" placeholder="WELCOME10" value="${esc(state.coupon || "")}" />
                <button class="btn btn-outline" id="apply-coupon-btn">Apply</button>
              </div>
            </div>
          </div>`;

    $("#cart-foot").innerHTML =
      items.length === 0
        ? ""
        : `<div class="form-stack">
            <div style="display:flex;justify-content:space-between;" class="small muted"><span>Subtotal</span><span class="tabular">$${subtotal}</span></div>
            ${discount ? `<div style="display:flex;justify-content:space-between;color:var(--accent);" class="small"><span>Discount (${state.coupon})</span><span class="tabular">−$${discount}</span></div>` : ""}
            <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--line);font-weight:600;"><span>Total</span><span class="tabular">$${total}</span></div>
            <button class="btn btn-primary btn-full" id="go-checkout-btn">Proceed to Checkout →</button>
          </div>`;
  } else if (state.cartStep === "checkout") {
    $("#cart-body").innerHTML = `
      <form id="checkout-form" class="form-stack">
        <div><label class="field-label" for="co-name">Full Name</label><input id="co-name" required value="${esc(state.user?.name || "")}" placeholder="Your name" /></div>
        <div><label class="field-label" for="co-email">Receipt Email</label><input id="co-email" type="email" required value="${esc(state.user?.email || "")}" placeholder="you@example.com" /></div>
        <p class="xs subtle" style="line-height:1.5;background:var(--surface);padding:12px;">Preview checkout unlocks course access immediately. Connect a payment gateway before accepting real payments.</p>
      </form>`;
    $("#cart-foot").innerHTML = `
      <div class="form-stack">
        <div style="display:flex;justify-content:space-between;font-weight:600;" class="small"><span>Total due</span><span class="tabular">$${total}</span></div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline" id="back-bag-btn">Back</button>
          <button class="btn btn-primary" style="flex:1;" form="checkout-form" type="submit">Complete Order ($${total})</button>
        </div>
      </div>`;
  } else if (state.lastOrder) {
    $("#cart-body").innerHTML = `
      <div class="form-stack">
        <h3 style="font-family:var(--font-display);font-size:24px;">Thank you, ${esc(state.lastOrder.customerName.split(" ")[0])}</h3>
        <p class="small muted">Order <span class="mono">${esc(state.lastOrder.orderNumber)}</span> is confirmed. Your courses are ready in My Learning.</p>
        <div style="border-top:1px solid var(--line);padding-top:14px;">
          ${state.lastOrder.items.map((i) => `<p class="small" style="margin-bottom:6px;">• ${esc(i.title)}</p>`).join("")}
        </div>
      </div>`;
    $("#cart-foot").innerHTML = `<button class="btn btn-primary btn-full" id="after-order-btn">Go to My Learning</button>`;
  }
}

function openAuthModal() {
  const el = $("#auth-content");
  if (state.user) {
    el.innerHTML = `
      <p class="xs subtle">Signed in</p>
      <h2 style="font-family:var(--font-display);font-size:26px;margin-top:6px;">${esc(state.user.name)}</h2>
      <p class="small muted" style="margin-top:4px;">${esc(state.user.email)}</p>
      <button class="btn btn-outline btn-full" id="signout-btn" style="margin-top:24px;">Sign Out</button>
    `;
  } else {
    el.innerHTML = `
      <h2 style="font-family:var(--font-display);font-size:26px;">Sign in to Fieldnote</h2>
      <p class="small muted" style="margin-top:8px;">Sync your course enrollments and lesson progress with Firebase.</p>
      <button class="btn btn-outline btn-full" id="google-auth-btn" style="margin-top:20px;">Continue with Google</button>
      <div id="auth-err" class="alert hidden" style="margin-top:14px;"></div>
      <form id="email-auth-form" class="form-stack" style="margin-top:18px;padding-top:18px;border-top:1px solid var(--line);">
        <div><label class="field-label" for="au-name">Name (for new accounts)</label><input id="au-name" placeholder="Your name" /></div>
        <div><label class="field-label" for="au-email">Email</label><input id="au-email" type="email" required placeholder="you@example.com" /></div>
        <div><label class="field-label" for="au-pass">Password</label><input id="au-pass" type="password" required minlength="6" placeholder="At least 6 characters" /></div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary" style="flex:1;" type="submit" data-auth-mode="signin">Sign In</button>
          <button class="btn btn-outline" style="flex:1;" type="submit" data-auth-mode="signup">Create Account</button>
        </div>
      </form>
    `;
  }
  $("#auth-overlay").classList.remove("hidden");
}

function openCourseEditor(course = null) {
  const c = course || {
    id: "",
    title: "",
    subtitle: "",
    category: "Design",
    level: "Beginner",
    price: 99,
    instructor: "Kamruzzaman Riyad",
    durationLabel: "4h 00m",
  };
  $("#editor-content").innerHTML = `
    <h2 style="font-family:var(--font-display);font-size:24px;">${c.id ? "Edit Course" : "Publish New Course"}</h2>
    <form id="course-editor-form" class="form-stack" style="margin-top:20px;" data-edit-id="${esc(c.id)}">
      <div><label class="field-label">Course Title</label><input id="ed-title" required value="${esc(c.title)}" /></div>
      <div><label class="field-label">Short Summary</label><input id="ed-subtitle" required value="${esc(c.subtitle)}" /></div>
      <div class="form-row">
        <div><label class="field-label">Category</label>
          <select id="ed-cat">${["Design", "Engineering", "Product", "Marketing"].map((x) => `<option ${c.category === x ? "selected" : ""}>${x}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Level</label>
          <select id="ed-level">${["Beginner", "Intermediate", "Advanced"].map((x) => `<option ${c.level === x ? "selected" : ""}>${x}</option>`).join("")}</select>
        </div>
      </div>
      <div class="form-row">
        <div><label class="field-label">Price (USD)</label><input id="ed-price" type="number" min="0" required value="${esc(c.price)}" /></div>
        <div><label class="field-label">Duration</label><input id="ed-duration" value="${esc(c.durationLabel)}" /></div>
      </div>
      <div><label class="field-label">Instructor</label><input id="ed-instructor" required value="${esc(c.instructor)}" /></div>
      <button class="btn btn-primary btn-full" type="submit">${c.id ? "Save Changes" : "Publish Course"}</button>
    </form>
  `;
  $("#editor-overlay").classList.remove("hidden");
}

function openCertificate(course) {
  $("#cert-content").innerHTML = `
    <div style="text-align:center;padding:12px 0;">
      <p class="xs subtle">Fieldnote · Certificate of Completion</p>
      <h2 style="font-family:var(--font-display);font-size:32px;margin-top:22px;">${esc(state.user?.name || "Fieldnote Student")}</h2>
      <p class="small muted" style="margin-top:12px;">has successfully completed all lessons in</p>
      <p style="font-family:var(--font-display);font-size:24px;color:var(--accent);margin-top:8px;">${esc(course.title)}</p>
      <p class="xs subtle" style="margin-top:20px;">Instructed by ${esc(course.instructor)} · ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
      <div style="margin-top:28px;display:flex;justify-content:center;gap:10px;">
        <button class="btn btn-primary" id="print-cert-btn">Print Certificate</button>
        <button class="btn btn-outline" id="close-cert-btn">Close</button>
      </div>
    </div>
  `;
  $("#cert-overlay").classList.remove("hidden");
}

function render() {
  updateHeader();
  const main = $("#app-main");
  if (state.view === "home") main.innerHTML = renderHome();
  else if (state.view === "course") main.innerHTML = renderCourseDetail();
  else if (state.view === "learning") main.innerHTML = renderLearning();
  else if (state.view === "manage") main.innerHTML = renderManage();
  renderCartDrawer();
}

// Event delegation
document.addEventListener("click", async (e) => {
  const t = e.target;

  const nav = t.closest("[data-nav]");
  if (nav) {
    state.view = nav.getAttribute("data-nav");
    $("#mobile-nav").classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return render();
  }

  if (t.closest("#menu-toggle")) return $("#mobile-nav").classList.toggle("hidden");
  if (t.closest("#hero-browse-btn")) return $("#catalog")?.scrollIntoView({ behavior: "smooth" });
  if (t.closest("#open-cart-btn")) { state.cartStep = "bag"; renderCartDrawer(); return $("#cart-overlay").classList.remove("hidden"); }
  if (t.closest("#close-cart-btn") || t === $("#cart-overlay")) return $("#cart-overlay").classList.add("hidden");
  if (t.closest("#auth-nav-btn") || t.closest("#mobile-auth-btn") || t.closest("#footer-auth-btn") || t.closest("#learning-signin-btn")) return openAuthModal();
  if (t.closest("#close-auth-btn") || t === $("#auth-overlay")) return $("#auth-overlay").classList.add("hidden");
  if (t.closest("#close-editor-btn") || t === $("#editor-overlay")) return $("#editor-overlay").classList.add("hidden");
  if (t.closest("#close-cert-btn") || t === $("#cert-overlay")) return $("#cert-overlay").classList.add("hidden");
  if (t.closest("#print-cert-btn")) return window.print();

  const catBtn = t.closest("[data-cat]");
  if (catBtn) { state.category = catBtn.getAttribute("data-cat"); return render(); }

  if (t.closest("#reset-filters-btn")) { state.category = "All"; state.search = ""; return render(); }

  const mtab = t.closest("[data-mtab]");
  if (mtab) { state.manageTab = mtab.getAttribute("data-mtab"); state.manageFeedback = ""; return render(); }

  const openCourseBtn = t.closest("[data-open-course]");
  if (openCourseBtn) {
    state.selectedCourseId = openCourseBtn.getAttribute("data-open-course");
    state.openModuleId = null;
    state.view = "course";
    window.scrollTo({ top: 0, behavior: "smooth" });
    return render();
  }

  const toggleMod = t.closest("[data-toggle-mod]");
  if (toggleMod) {
    const id = toggleMod.getAttribute("data-toggle-mod");
    state.openModuleId = state.openModuleId === id ? "" : id;
    return render();
  }

  const addCartBtn = t.closest("[data-add-cart]");
  if (addCartBtn) {
    const id = addCartBtn.getAttribute("data-add-cart");
    if (isEnrolled(id)) { state.learningCourseId = id; state.view = "learning"; return render(); }
    if (!state.cart.includes(id)) {
      state.cart.push(id);
      writeLS("fn_cart_v2", state.cart);
      toast("Added to your bag.");
    } else {
      state.cartStep = "bag";
      $("#cart-overlay").classList.remove("hidden");
    }
    return render();
  }

  const buyNowBtn = t.closest("[data-buy-now]");
  if (buyNowBtn) {
    const id = buyNowBtn.getAttribute("data-buy-now");
    if (!state.cart.includes(id)) {
      state.cart.push(id);
      writeLS("fn_cart_v2", state.cart);
    }
    state.cartStep = "bag";
    render();
    return $("#cart-overlay").classList.remove("hidden");
  }

  const rmBtn = t.closest("[data-remove-cart]");
  if (rmBtn) {
    const id = rmBtn.getAttribute("data-remove-cart");
    state.cart = state.cart.filter((x) => x !== id);
    writeLS("fn_cart_v2", state.cart);
    return render();
  }

  if (t.closest("#apply-coupon-btn")) {
    const code = ($("#coupon-input").value || "").trim().toUpperCase();
    if (COUPONS[code]) { state.coupon = code; toast(`Applied ${code} (${COUPONS[code].percent}% off).`); }
    else { state.coupon = null; toast("Code not found. Try WELCOME10 or SAVE20."); }
    return renderCartDrawer();
  }

  if (t.closest("#go-checkout-btn")) { state.cartStep = "checkout"; return renderCartDrawer(); }
  if (t.closest("#back-bag-btn")) { state.cartStep = "bag"; return renderCartDrawer(); }
  if (t.closest("#after-order-btn")) {
    $("#cart-overlay").classList.add("hidden");
    state.learningCourseId = state.lastOrder?.items[0]?.courseId || null;
    state.cartStep = "bag";
    state.view = "learning";
    return render();
  }

  const learnBtn = t.closest("[data-start-learning]");
  if (learnBtn) {
    state.learningCourseId = learnBtn.getAttribute("data-start-learning");
    state.activeLessonId = null;
    state.view = "learning";
    return render();
  }

  if (t.closest("#back-library-btn")) { state.learningCourseId = null; return render(); }

  if (t.closest("#view-cert-btn")) {
    const course = state.courses.find((c) => c.id === state.learningCourseId);
    if (course) openCertificate(course);
    return;
  }

  const selLesson = t.closest("[data-select-lesson]");
  if (selLesson) { state.activeLessonId = selLesson.getAttribute("data-select-lesson"); return render(); }

  const toggleLesson = t.closest("[data-toggle-lesson]");
  if (toggleLesson) {
    const lessonId = toggleLesson.getAttribute("data-toggle-lesson");
    const en = state.enrollments.find((x) => x.courseId === state.learningCourseId);
    if (en) {
      en.completedLessonIds = en.completedLessonIds || [];
      en.completedLessonIds = en.completedLessonIds.includes(lessonId)
        ? en.completedLessonIds.filter((x) => x !== lessonId)
        : [...en.completedLessonIds, lessonId];
      writeLS("fn_enrollments_v2", state.enrollments);
      if (fb && state.user) {
        fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "enrollments", en.id), { completedLessonIds: en.completedLessonIds }).catch(() => {});
      }
      render();
    }
  }

  if (t.closest("#new-course-btn")) return openCourseEditor();

  const editBtn = t.closest("[data-edit-course]");
  if (editBtn) {
    const course = state.courses.find((c) => c.id === editBtn.getAttribute("data-edit-course"));
    return openCourseEditor(course);
  }

  const delBtn = t.closest("[data-delete-course]");
  if (delBtn && state.courses.length > 1) {
    const id = delBtn.getAttribute("data-delete-course");
    state.courses = state.courses.filter((c) => c.id !== id);
    writeLS("fn_courses_v2", state.courses);
    if (fb) fb.fsMod.deleteDoc(fb.fsMod.doc(fb.db, "courses", id)).catch(() => {});
    toast("Course deleted.");
    return render();
  }

  if (t.closest("#seed-firestore-btn")) {
    if (!fb) {
      state.manageFeedback = "Firebase SDK is still loading or blocked. Check your connection and retry.";
      return render();
    }
    try {
      for (const c of state.courses.slice(0, 10)) {
        await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "courses", c.id), c);
      }
      state.catalogSource = "firestore";
      state.manageFeedback = `Synced ${Math.min(state.courses.length, 10)} courses to Firestore (${firebaseConfig.projectId}).`;
      render();
    } catch (err) {
      state.manageFeedback = `Could not write to Firestore yet (${err.message}). Enable Firestore Database and publish the rules first.`;
      render();
    }
  }

  if (t.closest("#copy-rules-btn")) {
    await navigator.clipboard.writeText(RULES_TEXT).catch(() => {});
    toast("Copied firestore.rules");
  }

  if (t.closest("#google-auth-btn")) {
    if (!fb) {
      const box = $("#auth-err");
      box.textContent = "Firebase is unavailable right now. Please try again.";
      return box.classList.remove("hidden");
    }
    try {
      await fb.authMod.signInWithPopup(fb.auth, fb.googleProvider);
      $("#auth-overlay").classList.add("hidden");
      toast("Signed in with Google.");
    } catch (err) {
      const box = $("#auth-err");
      box.textContent = err.message || "Google sign-in failed.";
      box.classList.remove("hidden");
    }
  }

  if (t.closest("#signout-btn") && fb) {
    await fb.authMod.signOut(fb.auth);
    $("#auth-overlay").classList.add("hidden");
    toast("Signed out.");
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "search-input") {
    state.search = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = $("#search-input");
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "sort-select") { state.sort = e.target.value; render(); }
});

document.addEventListener("blur", (e) => {
  if (e.target.id === "lesson-note") {
    const en = state.enrollments.find((x) => x.courseId === state.learningCourseId);
    const course = state.courses.find((c) => c.id === state.learningCourseId);
    const lessonId = state.activeLessonId || allLessons(course || {})[0]?.id;
    if (en && lessonId) {
      en.notes = en.notes || {};
      en.notes[lessonId] = e.target.value;
      writeLS("fn_enrollments_v2", state.enrollments);
      if (fb && state.user) {
        fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, "enrollments", en.id), { notes: en.notes }).catch(() => {});
      }
    }
  }
}, true);

document.addEventListener("submit", async (e) => {
  if (e.target.id === "checkout-form") {
    e.preventDefault();
    const items = state.cart.map((id) => state.courses.find((c) => c.id === id)).filter(Boolean);
    const subtotal = items.reduce((s, c) => s + c.price, 0);
    const couponObj = state.coupon ? COUPONS[state.coupon] : null;
    const discount = couponObj ? Math.round((subtotal * couponObj.percent) / 100) : 0;
    const uid = state.user?.uid || "guest";
    const order = {
      id: `ord-${Date.now()}`,
      orderNumber: `FN-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: uid,
      customerName: $("#co-name").value.trim(),
      customerEmail: $("#co-email").value.trim(),
      items: items.map((c) => ({ courseId: c.id, title: c.title, price: c.price })),
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount),
      createdAt: new Date().toISOString(),
    };

    const newEnrollments = items.map((c) => ({
      id: `${uid}_${c.id}`,
      userId: uid,
      courseId: c.id,
      orderId: order.id,
      completedLessonIds: [],
      notes: {},
    }));

    state.orders.unshift(order);
    const eMap = new Map(state.enrollments.map((x) => [x.courseId, x]));
    newEnrollments.forEach((x) => eMap.set(x.courseId, x));
    state.enrollments = [...eMap.values()];
    state.cart = [];
    state.coupon = null;
    state.lastOrder = order;
    state.cartStep = "confirmed";

    writeLS("fn_orders_v2", state.orders);
    writeLS("fn_enrollments_v2", state.enrollments);
    writeLS("fn_cart_v2", state.cart);

    if (fb && state.user) {
      fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "orders", order.id), order).catch(() => {});
      newEnrollments.forEach((en) => fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "enrollments", en.id), en).catch(() => {}));
    }
    toast(`Order ${order.orderNumber} confirmed.`);
    render();
  }

  if (e.target.id === "email-auth-form") {
    e.preventDefault();
    if (!fb) {
      const box = $("#auth-err");
      box.textContent = "Firebase is unavailable right now.";
      return box.classList.remove("hidden");
    }
    const mode = e.submitter?.getAttribute("data-auth-mode") || "signin";
    const email = $("#au-email").value.trim();
    const pass = $("#au-pass").value;
    const name = $("#au-name").value.trim();
    try {
      if (mode === "signup") {
        const cred = await fb.authMod.createUserWithEmailAndPassword(fb.auth, email, pass);
        if (name) await fb.authMod.updateProfile(cred.user, { displayName: name });
      } else {
        await fb.authMod.signInWithEmailAndPassword(fb.auth, email, pass);
      }
      $("#auth-overlay").classList.add("hidden");
      toast("Signed in.");
    } catch (err) {
      const box = $("#auth-err");
      box.textContent = err.message || "Authentication failed.";
      box.classList.remove("hidden");
    }
  }

  if (e.target.id === "course-editor-form") {
    e.preventDefault();
    const editId = e.target.getAttribute("data-edit-id");
    const existing = state.courses.find((c) => c.id === editId);
    const title = $("#ed-title").value.trim();
    const id = existing?.id || `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;
    const course = existing
      ? {
          ...existing,
          title,
          subtitle: $("#ed-subtitle").value.trim(),
          category: $("#ed-cat").value,
          level: $("#ed-level").value,
          price: Number($("#ed-price").value) || 0,
          durationLabel: $("#ed-duration").value.trim(),
          instructor: $("#ed-instructor").value.trim(),
        }
      : {
          id,
          title,
          subtitle: $("#ed-subtitle").value.trim(),
          description: $("#ed-subtitle").value.trim(),
          category: $("#ed-cat").value,
          level: $("#ed-level").value,
          price: Number($("#ed-price").value) || 0,
          durationLabel: $("#ed-duration").value.trim() || "4h 00m",
          instructor: $("#ed-instructor").value.trim(),
          instructorRole: "Course Creator",
          rating: 5.0,
          reviewCount: 0,
          enrolledCount: 0,
          updatedLabel: "Published December 2026",
          edition: `Edition ${String(state.courses.length + 1).padStart(2, "0")}`,
          outcomes: ["Complete step-by-step practical workflow"],
          modules: [
            {
              id: `${id}-m1`,
              title: "Getting Started",
              lessons: [{ id: `${id}-l1`, title: "Course overview", duration: 15, summary: "Set up and map your goals." }],
            },
          ],
        };

    state.courses = existing
      ? state.courses.map((c) => (c.id === id ? course : c))
      : [course, ...state.courses];
    writeLS("fn_courses_v2", state.courses);
    if (fb) fb.fsMod.setDoc(fb.fsMod.doc(fb.db, "courses", id), course).catch(() => {});
    $("#editor-overlay").classList.add("hidden");
    state.manageFeedback = `Saved "${title}".`;
    toast(`Saved "${title}".`);
    render();
  }
});

// Boot immediately (never waits on external CDN)
$("#year").textContent = String(new Date().getFullYear());
render();
initFirebase();
