import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Your Firebase configuration (e-larning-33091)
const firebaseConfig = {
  apiKey: "AIzaSyDiK4B9bVtjyjbeXFwJNYhcqqVW0rxoECQ",
  authDomain: "e-larning-33091.firebaseapp.com",
  projectId: "e-larning-33091",
  storageBucket: "e-larning-33091.firebasestorage.app",
  messagingSenderId: "494079358518",
  appId: "1:494079358518:web:7906df326b0cddc15fca97",
  measurementId: "G-K7D1EMGZW5",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();
isSupported().then((ok) => ok && getAnalytics(app)).catch(() => {});

const COUPONS = { WELCOME10: 10, SAVE20: 20 };

const SEED_COURSES = [
  {
    id: "design-systems-in-practice",
    title: "Design Systems in Practice",
    subtitle: "Build durable token architectures, accessible components, and clear documentation that teams actually adopt.",
    category: "Design",
    level: "Intermediate",
    price: 129,
    compareAtPrice: 179,
    instructor: "Hannah Lindholm",
    durationLabel: "6h 40m",
    enrolledCount: 1840,
    tone: "forest",
    edition: "Edition 01",
    outcomes: [
      "Architect a three-tier semantic color and spacing token system",
      "Design flexible component APIs across Figma and code",
      "Audit interfaces for contrast, focus rings, and keyboard usability",
    ],
    lessons: [
      { id: "ds-1", title: "Why most systems stall after month three", duration: 14, summary: "Structural differences between a UI kit and a living design system." },
      { id: "ds-2", title: "Building a neutral scale and contrast pairs", duration: 26, summary: "Guarantee WCAG AA legibility across every surface." },
      { id: "ds-3", title: "Type ramps and tabular numerals", duration: 22, summary: "Responsive type scales that read cleanly across breakpoints." },
    ],
  },
  {
    id: "full-stack-react-typescript",
    title: "Full-Stack React & TypeScript",
    subtitle: "Ship fast, maintainable web applications with modern React patterns, clean state modeling, and Firebase.",
    category: "Engineering",
    level: "Intermediate",
    price: 149,
    compareAtPrice: 199,
    instructor: "David Okafor",
    durationLabel: "9h 15m",
    enrolledCount: 2690,
    tone: "slate",
    edition: "Edition 02",
    outcomes: [
      "Model document data cleanly inside Cloud Firestore",
      "Write strict TypeScript service layers and validators",
      "Build authentication and resilient error handling",
    ],
    lessons: [
      { id: "fs-1", title: "Structuring features instead of dumping folders", duration: 21, summary: "Organize domain types and repositories cleanly." },
      { id: "fs-2", title: "Firestore security rules without guesswork", duration: 34, summary: "Write least-privilege rules validating ownership." },
    ],
  },
  {
    id: "focused-product-strategy",
    title: "Focused Product Strategy",
    subtitle: "Turn ambiguous customer research into sharp positioning, prioritized roadmaps, and measurable releases.",
    category: "Product",
    level: "Beginner",
    price: 99,
    instructor: "Nadia Benali",
    durationLabel: "4h 50m",
    enrolledCount: 1120,
    tone: "stone",
    edition: "Edition 03",
    outcomes: [
      "Run unbiased discovery interviews focused on past behavior",
      "Write one-page product briefs aligning engineering and leadership",
      "Sequence roadmaps around risk reduction",
    ],
    lessons: [
      { id: "ps-1", title: "Interviewing without leading the witness", duration: 20, summary: "Timeline walkthroughs of real customer workflows." },
      { id: "ps-2", title: "The one-page product brief", duration: 24, summary: "Scope, non-goals, and concrete success criteria." },
    ],
  },
  {
    id: "editorial-brand-marketing",
    title: "Editorial Brand & Launch Marketing",
    subtitle: "Sell digital products and courses with honest positioning, high-trust landing pages, and compounding email sequences.",
    category: "Marketing",
    level: "Beginner",
    price: 89,
    compareAtPrice: 120,
    instructor: "Claire Deschamps",
    durationLabel: "5h 10m",
    enrolledCount: 1530,
    tone: "moss",
    edition: "Edition 04",
    outcomes: [
      "Write sales pages that answer real buyer skepticism",
      "Sequence a calm five-part launch email cadence",
      "Repurpose lessons into search-friendly essays",
    ],
    lessons: [
      { id: "bm-1", title: "Clarity over cleverness on your sales page", duration: 18, summary: "Audit headlines, outcomes, and proof placement." },
      { id: "bm-2", title: "Building a calm five-email launch cadence", duration: 25, summary: "Teaching emails and honest FAQ follow-ups." },
    ],
  },
  {
    id: "producing-sharp-course-video",
    title: "Producing Sharp Course Video",
    subtitle: "Record, light, edit, and publish studio-quality educational lessons from a compact desk setup.",
    category: "Design",
    level: "Beginner",
    price: 109,
    instructor: "Tomasz Zielinski",
    durationLabel: "5h 35m",
    enrolledCount: 940,
    tone: "slate",
    edition: "Edition 05",
    outcomes: [
      "Dial in clean vocal audio in an ordinary room",
      "Light your desk with one diffused key light",
      "Script and pace screen recordings clearly",
    ],
    lessons: [
      { id: "vp-1", title: "Audio carries 80% of perceived video quality", duration: 19, summary: "Microphone selection and placement basics." },
      { id: "vp-2", title: "One-light desk cinematography", duration: 27, summary: "Shape flattering depth with minimal gear." },
    ],
  },
  {
    id: "pricing-and-selling-digital-products",
    title: "Pricing & Selling Digital Products",
    subtitle: "Structure tiers, bundles, purchasing-power discounts, and checkout flows that respect your buyers.",
    category: "Marketing",
    level: "Advanced",
    price: 79,
    instructor: "Kamruzzaman Riyad",
    durationLabel: "3h 45m",
    enrolledCount: 680,
    tone: "forest",
    edition: "Edition 06",
    outcomes: [
      "Select honest anchor pricing for courses and bundles",
      "Trim checkout friction to lift completion rates",
      "Onboard new students effectively in minute one",
    ],
    lessons: [
      { id: "dp-1", title: "Pricing anchored to the outcome", duration: 22, summary: "Why concise playbooks outperform bloated archives." },
      { id: "dp-2", title: "Friction-free purchase & first lesson", duration: 19, summary: "Keep momentum straight from receipt to lesson one." },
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
      allow update: if request.auth != null && resource.data.userId == request.auth.uid;
      allow delete: if false;
    }
  }
}`;

// Storage helpers
const readLS = (k, fallback) => {
  try {
    const raw = localStorage.getItem(k);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeLS = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
};

// App state
const state = {
  view: "home", // home | course | learning | manage
  selectedCourseId: null,
  learningCourseId: null,
  activeLessonId: null,
  category: "All",
  search: "",
  sort: "featured",
  manageTab: "courses",
  cartStep: "bag", // bag | checkout | confirmed
  coupon: null,
  lastOrder: null,
  user: null,
  catalogSource: "local",
  courses: readLS("fn_courses", SEED_COURSES),
  cart: readLS("fn_cart", []),
  orders: readLS("fn_orders", []),
  enrollments: readLS("fn_enrollments", []),
};

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

// Firestore sync (gracefully falls back to localStorage)
async function loadCourses() {
  try {
    const snap = await getDocs(query(collection(db, "courses"), limit(50)));
    if (!snap.empty) {
      state.courses = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      state.catalogSource = "firestore";
      writeLS("fn_courses", state.courses);
      render();
    }
  } catch {
    // Keep local starter catalog when Firestore rules are not yet published.
  }
}

async function syncUserRecords(uid) {
  try {
    const [oSnap, eSnap] = await Promise.all([
      getDocs(query(collection(db, "orders"), where("userId", "==", uid), limit(50))),
      getDocs(query(collection(db, "enrollments"), where("userId", "==", uid), limit(50))),
    ]);
    const oMap = new Map(state.orders.map((o) => [o.id, o]));
    oSnap.forEach((d) => oMap.set(d.id, { id: d.id, ...d.data() }));
    state.orders = [...oMap.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const eMap = new Map(state.enrollments.map((e) => [e.courseId, e]));
    eSnap.forEach((d) => eMap.set(d.data().courseId, { id: d.id, ...d.data() }));
    state.enrollments = [...eMap.values()];

    writeLS("fn_orders", state.orders);
    writeLS("fn_enrollments", state.enrollments);
    render();
  } catch {
    // Local fallback remains available.
  }
}

onAuthStateChanged(auth, (fbUser) => {
  if (fbUser) {
    state.user = {
      uid: fbUser.uid,
      name: fbUser.displayName || fbUser.email.split("@")[0],
      email: fbUser.email,
    };
    syncUserRecords(fbUser.uid);
  } else {
    state.user = null;
  }
  updateHeader();
  render();
});

function updateHeader() {
  $("#cart-count").textContent = String(state.cart.length);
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
    return (b.enrolledCount || 0) - (a.enrolledCount || 0);
  });
}

function isEnrolled(courseId) {
  return state.enrollments.some((e) => e.courseId === courseId);
}

// Renderers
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
            <p class="hero-text">Self-paced curricula across design, engineering, product, and marketing. Structured lessons, practical templates, and lifetime updates.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" id="hero-browse-btn">Browse Courses →</button>
              ${state.enrollments.length ? `<button class="btn-link" data-nav="learning">Go to My Learning</button>` : ""}
            </div>
          </div>
          <div class="hero-plate">
            <div class="cover-meta"><span>Fieldnote Academy</span><span>Self-Paced · Lifetime Access</span></div>
            <p class="hero-plate-quote">Focused curricula built like concise handbooks—zero filler, immediate application.</p>
            <div class="cover-meta"><span>Design · Engineering · Product · Marketing</span><span>30-Day Refund</span></div>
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
            <p class="small muted" style="margin-top:6px;">One-time purchase with lifetime access and downloadable worksheets.</p>
          </div>
          <div class="toolbar">
            <input type="search" id="search-input" placeholder="Search courses..." value="${esc(state.search)}" aria-label="Search courses" />
            <select id="sort-select" aria-label="Sort courses">
              <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Featured</option>
              <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div class="filter-tabs">
          ${cats.map((c) => `<button class="tab-btn ${state.category === c ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
        </div>

        <div class="course-grid">
          ${courses
            .map((c) => {
              const owned = isEnrolled(c.id);
              const inBag = state.cart.includes(c.id);
              const btnClass = owned ? "btn-tint" : inBag ? "btn-outline" : "btn-primary";
              const btnLabel = owned ? "Open Course" : inBag ? "In Bag" : "Add to Bag";
              return `
                <article class="course-card">
                  <div class="cover-plate tone-${esc(c.tone || "forest")}" data-open-course="${esc(c.id)}">
                    <div class="cover-meta"><span>${esc(c.category)}</span><span>${esc(c.edition || "Edition")}</span></div>
                    <p class="cover-title">${esc(c.title)}</p>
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
                        ${c.compareAtPrice ? `<span class="price-old tabular">$${c.compareAtPrice}</span>` : ""}
                      </div>
                      <button class="btn btn-sm ${btnClass}" data-add-cart="${esc(c.id)}">${btnLabel}</button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container story-grid">
        <div>
          <h2 class="section-title">Built for deep focus, not endless scrolling.</h2>
          <p class="small muted" style="margin-top:14px; line-height:1.7;">Every Fieldnote course is structured like a concise handbook with crisp chapters, key takeaways, and practical resources.</p>
        </div>
        <div class="principles-grid">
          <div><h3 class="small" style="font-weight:600;">01. Buy once, keep forever</h3><p class="small muted" style="margin-top:6px; line-height:1.6;">No monthly subscriptions. Receive every future update automatically.</p></div>
          <div><h3 class="small" style="font-weight:600;">02. Ready-to-use files</h3><p class="small muted" style="margin-top:6px; line-height:1.6;">Worksheets, templates, and starter guides included in your library.</p></div>
          <div><h3 class="small" style="font-weight:600;">03. Track progress & notes</h3><p class="small muted" style="margin-top:6px; line-height:1.6;">Check off completed lessons and save personal notes per chapter.</p></div>
          <div><h3 class="small" style="font-weight:600;">04. 30-day refund guarantee</h3><p class="small muted" style="margin-top:6px; line-height:1.6;">Request a full refund within 30 days if a course is not a fit.</p></div>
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

  return `
    <div class="container" style="padding:40px 24px 72px;">
      <button class="small muted" data-nav="home" style="margin-bottom:28px;">← Back to Courses</button>
      <div class="two-col">
        <div>
          <p class="xs subtle">${esc(course.category)} · ${esc(course.level)} · ${esc(course.durationLabel)}</p>
          <h1 class="hero-title" style="font-size:clamp(2rem,3.5vw,2.75rem);">${esc(course.title)}</h1>
          <p class="hero-text">${esc(course.subtitle)}</p>

          <div class="cover-plate tone-${esc(course.tone || "forest")}" style="margin-top:28px; aspect-ratio:16/9;">
            <div class="cover-meta"><span>${esc(course.instructor)}</span><span>${esc(course.edition || "")}</span></div>
            <p class="cover-title" style="font-size:28px; max-width:22ch;">${esc(course.title)}</p>
          </div>

          <div style="margin-top:36px; padding-top:28px; border-top:1px solid var(--line);">
            <h2 style="font-family:var(--font-display); font-size:24px;">What you will learn</h2>
            <ul style="margin-top:16px; display:flex; flex-direction:column; gap:10px;">
              ${(course.outcomes || []).map((o) => `<li class="small muted">✓ &nbsp;${esc(o)}</li>`).join("")}
            </ul>
          </div>

          <div style="margin-top:36px; padding-top:28px; border-top:1px solid var(--line);">
            <h2 style="font-family:var(--font-display); font-size:24px;">Curriculum</h2>
            <div style="margin-top:12px;">
              ${(course.lessons || [])
                .map(
                  (l, i) => `
                  <div class="module-item" style="display:flex; justify-content:space-between; gap:16px;">
                    <div>
                      <p class="small" style="font-weight:600;">${String(i + 1).padStart(2, "0")}. ${esc(l.title)}</p>
                      <p class="xs muted" style="margin-top:4px;">${esc(l.summary)}</p>
                    </div>
                    <span class="xs subtle tabular">${l.duration} min</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <aside class="panel sticky-panel">
          <p class="xs subtle">One-time enrollment</p>
          <p class="tabular" style="margin-top:8px; font-family:var(--font-display); font-size:40px; font-weight:600;">$${course.price}</p>
          <p class="xs muted tabular" style="margin-top:6px;">${(course.enrolledCount || 0).toLocaleString()} students enrolled</p>

          <div style="margin-top:22px; display:flex; flex-direction:column; gap:10px;">
            ${
              owned
                ? `<button class="btn btn-primary btn-full" data-start-learning="${esc(course.id)}">Continue Learning</button>`
                : `
                  <button class="btn btn-primary btn-full" data-buy-now="${esc(course.id)}">Enroll Now</button>
                  <button class="btn btn-outline btn-full" data-add-cart="${esc(course.id)}">${inBag ? "View in Bag" : "Add to Bag"}</button>
                `
            }
          </div>

          <dl style="margin-top:24px; padding-top:20px; border-top:1px solid var(--line); display:flex; flex-direction:column; gap:10px;" class="small">
            <div style="display:flex; justify-content:space-between;"><dt class="muted">Instructor</dt><dd>${esc(course.instructor)}</dd></div>
            <div style="display:flex; justify-content:space-between;"><dt class="muted">Access</dt><dd>Lifetime updates</dd></div>
            <div style="display:flex; justify-content:space-between;"><dt class="muted">Guarantee</dt><dd>30-day full refund</dd></div>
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
      <div class="container" style="padding:88px 24px; text-align:center;">
        <h1 class="section-title">Your learning library</h1>
        <p class="small muted" style="margin:12px auto 0; max-width:42ch; line-height:1.6;">Enroll in any course to unlock lessons, progress tracking, and notes here.</p>
        <button class="btn btn-primary" data-nav="home" style="margin-top:24px;">Explore Courses</button>
      </div>
    `;
  }

  const active = pairs.find((p) => p.course.id === state.learningCourseId);
  if (!active) {
    return `
      <div class="container" style="padding:48px 24px 72px;">
        <h1 class="section-title">My Learning</h1>
        <p class="small muted" style="margin-top:6px;">Continue your enrolled courses.</p>
        <div class="course-grid">
          ${pairs
            .map(({ course, en }) => {
              const total = (course.lessons || []).length || 1;
              const done = (en.completedLessonIds || []).length;
              const pct = Math.round((done / total) * 100);
              return `
                <article class="course-card">
                  <div class="cover-plate tone-${esc(course.tone || "forest")}" data-start-learning="${esc(course.id)}">
                    <div class="cover-meta"><span>${esc(course.category)}</span><span>${pct}%</span></div>
                    <p class="cover-title">${esc(course.title)}</p>
                  </div>
                  <div class="card-body">
                    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                    <p class="xs subtle tabular" style="margin-top:8px;">${done}/${total} lessons complete</p>
                    <button class="btn btn-outline btn-full" data-start-learning="${esc(course.id)}" style="margin-top:16px;">${pct === 100 ? "Review Course" : "Open Course"}</button>
                  </div>
                </article>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  const { course, en } = active;
  const lessons = course.lessons || [];
  const lesson = lessons.find((l) => l.id === state.activeLessonId) || lessons[0];
  const doneIds = en.completedLessonIds || [];
  const isDone = lesson && doneIds.includes(lesson.id);
  const pct = lessons.length ? Math.round((doneIds.length / lessons.length) * 100) : 0;

  return `
    <div class="container" style="padding:36px 24px 72px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:16px; padding-bottom:20px; border-bottom:1px solid var(--line); flex-wrap:wrap;">
        <button class="small muted" id="back-library-btn">← Library / <strong style="color:var(--ink);">${esc(course.title)}</strong></button>
        <span class="xs muted tabular">${pct}% complete (${doneIds.length}/${lessons.length})</span>
      </div>

      <div class="two-col" style="margin-top:28px;">
        <div>
          ${
            lesson
              ? `
            <div class="lesson-stage">
              <div class="cover-meta"><span>Lesson</span><span class="tabular">${lesson.duration}:00</span></div>
              <div>
                <h2 style="font-family:var(--font-display); font-size:28px; line-height:1.25;">${esc(lesson.title)}</h2>
                <p style="margin-top:10px; font-size:14px; color:rgba(255,255,255,0.78); max-width:52ch;">${esc(lesson.summary)}</p>
              </div>
              <button class="btn ${isDone ? "btn-tint" : "btn-primary"}" data-toggle-lesson="${esc(lesson.id)}" style="width:fit-content;">
                ${isDone ? "✓ Completed" : "Mark as Complete"}
              </button>
            </div>
            <div style="margin-top:24px;">
              <label class="field-label" for="lesson-note">Your notes (auto-saves)</label>
              <textarea id="lesson-note" rows="4" placeholder="Capture ideas or timestamps...">${esc((en.notes && en.notes[lesson.id]) || "")}</textarea>
            </div>`
              : ""
          }
        </div>

        <aside class="panel" style="padding:20px;">
          <p class="small" style="font-weight:600;">Course Syllabus</p>
          <div class="progress-track" style="margin:12px 0 16px;"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${lessons
              .map((l) => {
                const activeL = lesson && lesson.id === l.id;
                const doneL = doneIds.includes(l.id);
                return `
                  <button data-select-lesson="${esc(l.id)}" style="text-align:left; padding:10px 12px; display:flex; justify-content:space-between; gap:10px; background:${activeL ? "var(--accent-tint)" : "transparent"}; color:${activeL ? "var(--accent)" : "var(--ink)"};">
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
      <div class="section-head" style="padding-bottom:28px; border-bottom:1px solid var(--line);">
        <div>
          <h1 class="section-title">Storefront Management</h1>
          <p class="small muted" style="margin-top:6px;">Manage courses, orders, and your Firebase project (${firebaseConfig.projectId}).</p>
        </div>
        <button class="btn btn-primary" id="new-course-btn">+ New Course</button>
      </div>

      <dl class="kpi-strip" style="margin-top:0; padding:28px 0; border-top:none; border-bottom:1px solid var(--line);">
        <div><dt class="xs subtle">Order Revenue</dt><dd class="kpi-value tabular">$${revenue.toLocaleString()}</dd></div>
        <div><dt class="xs subtle">Orders</dt><dd class="kpi-value tabular">${state.orders.length}</dd></div>
        <div><dt class="xs subtle">Courses</dt><dd class="kpi-value tabular">${state.courses.length}</dd></div>
        <div><dt class="xs subtle">Students</dt><dd class="kpi-value tabular">${students.toLocaleString()}</dd></div>
      </dl>

      <div class="filter-tabs">
        <button class="tab-btn ${state.manageTab === "courses" ? "active" : ""}" data-mtab="courses">Courses</button>
        <button class="tab-btn ${state.manageTab === "orders" ? "active" : ""}" data-mtab="orders">Orders</button>
        <button class="tab-btn ${state.manageTab === "firebase" ? "active" : ""}" data-mtab="firebase">Firebase Setup</button>
      </div>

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
              ? `<p class="small muted" style="padding:36px; text-align:center;">No orders yet. Complete a checkout to preview orders here.</p>`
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
            <h2 style="font-family:var(--font-display); font-size:22px;">Connected Firebase Project</h2>
            <p class="small muted" style="line-height:1.6;">Project ID: <span class="mono">${firebaseConfig.projectId}</span></p>
            <p class="small muted">Active catalog source: <strong>${state.catalogSource === "firestore" ? "Cloud Firestore" : "Local starter catalog"}</strong></p>
            <button class="btn btn-primary" id="seed-firestore-btn">Sync Courses to Firestore</button>
            <p class="xs subtle" style="line-height:1.5;">Enable Firestore Database and Authentication in Firebase Console, add your GitHub Pages domain to Authorized domains, and publish the rules.</p>
          </div>
          <div class="panel" style="padding:0;">
            <div style="padding:12px 18px; border-bottom:1px solid var(--line); display:flex; justify-content:space-between; align-items:center;">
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
  const pct = state.coupon ? COUPONS[state.coupon] || 0 : 0;
  const discount = Math.round((subtotal * pct) / 100);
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
        ? `<div style="text-align:center; padding:48px 0;"><p style="font-family:var(--font-display); font-size:20px;">Your bag is empty</p><p class="small muted" style="margin-top:8px;">Add a course from the catalog to begin learning.</p></div>`
        : `<div class="form-stack">
            ${items
              .map(
                (c) => `
                <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:16px; border-bottom:1px solid var(--line);">
                  <div>
                    <p class="xs subtle">${esc(c.category)}</p>
                    <p class="small" style="font-weight:600; margin-top:2px;">${esc(c.title)}</p>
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
              <div style="display:flex; gap:8px;">
                <input id="coupon-input" placeholder="WELCOME10" value="${esc(state.coupon || "")}" />
                <button class="btn btn-outline" id="apply-coupon-btn">Apply</button>
              </div>
            </div>
          </div>`;

    $("#cart-foot").innerHTML =
      items.length === 0
        ? ""
        : `<div class="form-stack">
            <div style="display:flex; justify-content:space-between;" class="small muted"><span>Subtotal</span><span class="tabular">$${subtotal}</span></div>
            ${discount ? `<div style="display:flex; justify-content:space-between; color:var(--accent);" class="small"><span>Discount (${state.coupon})</span><span class="tabular">−$${discount}</span></div>` : ""}
            <div style="display:flex; justify-content:space-between; padding-top:10px; border-top:1px solid var(--line); font-weight:600;"><span>Total</span><span class="tabular">$${total}</span></div>
            <button class="btn btn-primary btn-full" id="go-checkout-btn">Proceed to Checkout →</button>
          </div>`;
  } else if (state.cartStep === "checkout") {
    $("#cart-body").innerHTML = `
      <form id="checkout-form" class="form-stack">
        <div><label class="field-label" for="co-name">Full Name</label><input id="co-name" required value="${esc(state.user?.name || "")}" /></div>
        <div><label class="field-label" for="co-email">Receipt Email</label><input id="co-email" type="email" required value="${esc(state.user?.email || "")}" /></div>
        <p class="xs subtle" style="line-height:1.5; background:var(--surface); padding:12px;">Preview checkout unlocks course access immediately. Connect a live payment provider before accepting real payments.</p>
      </form>`;
    $("#cart-foot").innerHTML = `
      <div class="form-stack">
        <div style="display:flex; justify-content:space-between; font-weight:600;" class="small"><span>Total due</span><span class="tabular">$${total}</span></div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline" id="back-bag-btn">Back</button>
          <button class="btn btn-primary" style="flex:1;" form="checkout-form" type="submit">Complete Order ($${total})</button>
        </div>
      </div>`;
  } else if (state.lastOrder) {
    $("#cart-body").innerHTML = `
      <div class="form-stack">
        <h3 style="font-family:var(--font-display); font-size:24px;">Thank you, ${esc(state.lastOrder.customerName.split(" ")[0])}</h3>
        <p class="small muted">Order <span class="mono">${esc(state.lastOrder.orderNumber)}</span> is confirmed. Your courses are ready in My Learning.</p>
        <div style="border-top:1px solid var(--line); padding-top:14px;">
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
      <h2 style="font-family:var(--font-display); font-size:26px; margin-top:6px;">${esc(state.user.name)}</h2>
      <p class="small muted" style="margin-top:4px;">${esc(state.user.email)}</p>
      <button class="btn btn-outline btn-full" id="signout-btn" style="margin-top:24px;">Sign Out</button>
    `;
  } else {
    el.innerHTML = `
      <h2 style="font-family:var(--font-display); font-size:26px;">Sign in to Fieldnote</h2>
      <p class="small muted" style="margin-top:8px;">Sync your course enrollments and progress with Firebase.</p>
      <button class="btn btn-outline btn-full" id="google-auth-btn" style="margin-top:20px;">Continue with Google</button>
      <div id="auth-err" class="alert hidden" style="margin-top:14px;"></div>
      <form id="email-auth-form" class="form-stack" style="margin-top:18px; padding-top:18px; border-top:1px solid var(--line);">
        <div><label class="field-label" for="au-name">Name (for new accounts)</label><input id="au-name" placeholder="Your name" /></div>
        <div><label class="field-label" for="au-email">Email</label><input id="au-email" type="email" required placeholder="you@example.com" /></div>
        <div><label class="field-label" for="au-pass">Password</label><input id="au-pass" type="password" required minlength="6" placeholder="At least 6 characters" /></div>
        <div style="display:flex; gap:8px;">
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
    <h2 style="font-family:var(--font-display); font-size:24px;">${c.id ? "Edit Course" : "Publish New Course"}</h2>
    <form id="course-editor-form" class="form-stack" style="margin-top:20px;" data-edit-id="${esc(c.id)}">
      <div><label class="field-label">Course Title</label><input id="ed-title" required value="${esc(c.title)}" /></div>
      <div><label class="field-label">Short Summary</label><input id="ed-subtitle" required value="${esc(c.subtitle)}" /></div>
      <div class="form-row">
        <div><label class="field-label">Category</label>
          <select id="ed-cat">
            ${["Design", "Engineering", "Product", "Marketing"].map((x) => `<option ${c.category === x ? "selected" : ""}>${x}</option>`).join("")}
          </select>
        </div>
        <div><label class="field-label">Level</label>
          <select id="ed-level">
            ${["Beginner", "Intermediate", "Advanced"].map((x) => `<option ${c.level === x ? "selected" : ""}>${x}</option>`).join("")}
          </select>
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

function render() {
  updateHeader();
  const main = $("#app-main");
  if (state.view === "home") main.innerHTML = renderHome();
  else if (state.view === "course") main.innerHTML = renderCourseDetail();
  else if (state.view === "learning") main.innerHTML = renderLearning();
  else if (state.view === "manage") main.innerHTML = renderManage();
  renderCartDrawer();
}

// Global event delegation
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
  if (t.closest("#auth-nav-btn") || t.closest("#mobile-auth-btn") || t.closest("#footer-auth-btn")) return openAuthModal();
  if (t.closest("#close-auth-btn") || t === $("#auth-overlay")) return $("#auth-overlay").classList.add("hidden");
  if (t.closest("#close-editor-btn") || t === $("#editor-overlay")) return $("#editor-overlay").classList.add("hidden");

  const catBtn = t.closest("[data-cat]");
  if (catBtn) { state.category = catBtn.getAttribute("data-cat"); return render(); }

  const mtab = t.closest("[data-mtab]");
  if (mtab) { state.manageTab = mtab.getAttribute("data-mtab"); return render(); }

  const openCourseBtn = t.closest("[data-open-course]");
  if (openCourseBtn) {
    state.selectedCourseId = openCourseBtn.getAttribute("data-open-course");
    state.view = "course";
    window.scrollTo({ top: 0, behavior: "smooth" });
    return render();
  }

  const addCartBtn = t.closest("[data-add-cart]");
  if (addCartBtn) {
    const id = addCartBtn.getAttribute("data-add-cart");
    if (isEnrolled(id)) {
      state.learningCourseId = id;
      state.view = "learning";
      return render();
    }
    if (!state.cart.includes(id)) {
      state.cart.push(id);
      writeLS("fn_cart", state.cart);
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
      writeLS("fn_cart", state.cart);
    }
    state.cartStep = "bag";
    render();
    return $("#cart-overlay").classList.remove("hidden");
  }

  const rmBtn = t.closest("[data-remove-cart]");
  if (rmBtn) {
    const id = rmBtn.getAttribute("data-remove-cart");
    state.cart = state.cart.filter((x) => x !== id);
    writeLS("fn_cart", state.cart);
    return render();
  }

  if (t.closest("#apply-coupon-btn")) {
    const code = ($("#coupon-input").value || "").trim().toUpperCase();
    if (COUPONS[code]) { state.coupon = code; toast(`Applied ${code} (${COUPONS[code]}% off).`); }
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
      writeLS("fn_enrollments", state.enrollments);
      if (state.user) {
        updateDoc(doc(db, "enrollments", en.id), { completedLessonIds: en.completedLessonIds }).catch(() => {});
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
    writeLS("fn_courses", state.courses);
    deleteDoc(doc(db, "courses", id)).catch(() => {});
    toast("Course deleted.");
    return render();
  }

  if (t.closest("#seed-firestore-btn")) {
    try {
      for (const c of state.courses.slice(0, 10)) {
        await setDoc(doc(db, "courses", c.id), c);
      }
      state.catalogSource = "firestore";
      toast("Courses synced to Firestore.");
      render();
    } catch (err) {
      toast("Enable Firestore and publish rules first.");
    }
  }

  if (t.closest("#copy-rules-btn")) {
    await navigator.clipboard.writeText(RULES_TEXT).catch(() => {});
    toast("Copied firestore.rules");
  }

  if (t.closest("#google-auth-btn")) {
    try {
      await signInWithPopup(auth, googleProvider);
      $("#auth-overlay").classList.add("hidden");
      toast("Signed in with Google.");
    } catch (err) {
      const box = $("#auth-err");
      box.textContent = err.message || "Google sign-in failed.";
      box.classList.remove("hidden");
    }
  }

  if (t.closest("#signout-btn")) {
    await signOut(auth);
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
    const lessonId = state.activeLessonId || course?.lessons?.[0]?.id;
    if (en && lessonId) {
      en.notes = en.notes || {};
      en.notes[lessonId] = e.target.value;
      writeLS("fn_enrollments", state.enrollments);
      if (state.user) updateDoc(doc(db, "enrollments", en.id), { notes: en.notes }).catch(() => {});
    }
  }
}, true);

document.addEventListener("submit", async (e) => {
  if (e.target.id === "checkout-form") {
    e.preventDefault();
    const items = state.cart.map((id) => state.courses.find((c) => c.id === id)).filter(Boolean);
    const subtotal = items.reduce((s, c) => s + c.price, 0);
    const discount = state.coupon ? Math.round((subtotal * COUPONS[state.coupon]) / 100) : 0;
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

    writeLS("fn_orders", state.orders);
    writeLS("fn_enrollments", state.enrollments);
    writeLS("fn_cart", state.cart);

    if (state.user) {
      setDoc(doc(db, "orders", order.id), order).catch(() => {});
      newEnrollments.forEach((en) => setDoc(doc(db, "enrollments", en.id), en).catch(() => {}));
    }
    toast(`Order ${order.orderNumber} confirmed.`);
    render();
  }

  if (e.target.id === "email-auth-form") {
    e.preventDefault();
    const mode = e.submitter?.getAttribute("data-auth-mode") || "signin";
    const email = $("#au-email").value.trim();
    const pass = $("#au-pass").value;
    const name = $("#au-name").value.trim();
    try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, pass);
        if (name) await updateProfile(cred.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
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
          category: $("#ed-cat").value,
          level: $("#ed-level").value,
          price: Number($("#ed-price").value) || 0,
          durationLabel: $("#ed-duration").value.trim() || "4h 00m",
          instructor: $("#ed-instructor").value.trim(),
          enrolledCount: 0,
          tone: "forest",
          edition: `Edition ${String(state.courses.length + 1).padStart(2, "0")}`,
          outcomes: ["Complete step-by-step practical workflow"],
          lessons: [{ id: `${id}-l1`, title: "Course overview", duration: 15, summary: "Set up and map your goals." }],
        };

    state.courses = existing
      ? state.courses.map((c) => (c.id === id ? course : c))
      : [course, ...state.courses];
    writeLS("fn_courses", state.courses);
    setDoc(doc(db, "courses", id), course).catch(() => {});
    $("#editor-overlay").classList.add("hidden");
    toast(`Saved "${title}".`);
    render();
  }
});

// Boot
$("#year").textContent = String(new Date().getFullYear());
render();
loadCourses();
