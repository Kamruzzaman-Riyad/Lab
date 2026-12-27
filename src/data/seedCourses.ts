import { CouponCode, Course } from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_course_studio_1798364096165.jpg';

export const COUPON_CODES: CouponCode[] = [
  { code: 'WELCOME10', percentOff: 10, label: '10% off your first enrollment' },
  { code: 'SAVE20', percentOff: 20, label: '20% studio launch discount' },
];

export const SEED_COURSES: Course[] = [
  {
    id: 'design-systems-in-practice',
    slug: 'design-systems-in-practice',
    title: 'Design Systems in Practice',
    subtitle: 'Build durable token architectures, accessible components, and clear documentation that teams actually adopt.',
    description:
      'Most design systems fail not because of missing Figma variants, but because of weak governance and brittle handoffs. In this course you will construct a production-ready component library from first principles: spacing math, optical typography scales, WCAG AA contrast pairing, and automated Figma-to-CSS token sync.',
    category: 'Design',
    level: 'Intermediate',
    price: 129,
    compareAtPrice: 179,
    instructor: 'Hannah Lindholm',
    instructorRole: 'Principal Product Designer',
    instructorBio:
      'Previously led design systems at two European fintech companies, supporting over 90 engineers across web and native mobile products.',
    durationLabel: '6h 40m',
    lessonCount: 18,
    rating: 4.9,
    reviewCount: 284,
    enrolledCount: 1840,
    updatedLabel: 'Updated October 2026',
    imageUrl: '/src/assets/images/course_ui_design_1798364096993.jpg',
    featured: true,
    published: true,
    outcomes: [
      'Architect a three-tier semantic color and spacing token system',
      'Design flexible component APIs across Figma and React with zero drift',
      'Write concise adoption guides and run low-friction governance reviews',
      'Audit existing interfaces for contrast, focus rings, and keyboard usability',
    ],
    modules: [
      {
        id: 'ds-m1',
        title: 'Foundations & Token Architecture',
        lessons: [
          {
            id: 'ds-l1',
            title: 'Why most systems stall after month three',
            durationMinutes: 14,
            summary: 'Identify the structural differences between a component kit and an operational design system that scales with product teams.',
            keyTakeaways: [
              'Start with the three highest-churn UI primitives rather than designing 60 screens up front.',
              'Measure adoption by engineering PR reuse, not Figma library inserts.',
              'Keep naming tied to semantic intent rather than visual hex values.',
            ],
            resourceLabel: 'System Audit Worksheet (PDF)',
          },
          {
            id: 'ds-l2',
            title: 'Building a neutral scale and contrast pairs',
            durationMinutes: 26,
            summary: 'Create warm or cool neutral ramps under 5% saturation and guarantee WCAG AA legibility across light and dark surfaces.',
            keyTakeaways: [
              'Anchor canvas, surface, border, and ink steps using predictable luminance deltas.',
              'Pair semantic accent tokens with explicit hover and text-on-accent colors.',
              'Document surface elevation without stacking heavy borders and drop shadows.',
            ],
            resourceLabel: 'Token Starter JSON',
          },
          {
            id: 'ds-l3',
            title: 'Type ramps, line height, and tabular numerals',
            durationMinutes: 22,
            summary: 'Set up responsive display and body scales that read cleanly at 1440px and 375px without orphaned headlines.',
            keyTakeaways: [
              'Restrict active UI font weights to Regular and SemiBold/Bold.',
              'Enable tabular figures on every price, date, and metric column.',
              'Constrain body measure between 60 and 75 characters.',
            ],
          },
        ],
      },
      {
        id: 'ds-m2',
        title: 'Component APIs & Production Handoff',
        lessons: [
          {
            id: 'ds-l4',
            title: 'Designing resilient form inputs and states',
            durationMinutes: 31,
            summary: 'Map default, hover, focus-visible, disabled, and inline validation states into predictable props.',
            keyTakeaways: [
              'Never communicate error states through color alone; pair icon and copy.',
              'Keep minimum touch targets at 40px on desktop and 44px on mobile.',
              'Reserve helper text slots to avoid jarring vertical layout shift.',
            ],
          },
          {
            id: 'ds-l5',
            title: 'Documentation people actually read',
            durationMinutes: 19,
            summary: 'Write short usage guidelines with concrete do/don’t examples directly inside your repository.',
            keyTakeaways: [
              'Lead each component doc with a single sentence on when not to use it.',
              'Keep live code examples synced with automated visual regression checks.',
            ],
            resourceLabel: 'Component Spec Template',
          },
        ],
      },
    ],
  },
  {
    id: 'full-stack-react-typescript',
    slug: 'full-stack-react-typescript',
    title: 'Full-Stack React & TypeScript',
    subtitle: 'Ship fast, maintainable web applications with modern React patterns, clean state modeling, and Firebase.',
    description:
      'Go beyond toy tutorials and learn how senior engineers structure real production web apps. You will build end-to-end authentication, optimistic mutations, Firestore data modeling, strict TypeScript boundaries, and resilient error handling from scratch.',
    category: 'Engineering',
    level: 'Intermediate',
    price: 149,
    compareAtPrice: 199,
    instructor: 'David Okafor',
    instructorRole: 'Staff Frontend Engineer',
    instructorBio:
      'Twelve years shipping commercial SaaS products and developer platforms. Writes openly about React architecture and performance profiling.',
    durationLabel: '9h 15m',
    lessonCount: 24,
    rating: 4.9,
    reviewCount: 412,
    enrolledCount: 2690,
    updatedLabel: 'Updated November 2026',
    imageUrl: '/src/assets/images/course_web_engineering_1798364098198.jpg',
    featured: true,
    published: true,
    outcomes: [
      'Model relational and document data cleanly inside Cloud Firestore',
      'Eliminate fragile useEffect chains with predictable derived state',
      'Write strict TypeScript service layers and boundary validators',
      'Profile rendering performance and ship crisp, accessible interactions',
    ],
    modules: [
      {
        id: 'fs-m1',
        title: 'Clean Architecture & State Boundaries',
        lessons: [
          {
            id: 'fs-l1',
            title: 'Structuring features instead of dumping folders',
            durationMinutes: 21,
            summary: 'Organize components, domain types, and data repositories so small teams can move quickly without circular imports.',
            keyTakeaways: [
              'Isolate SDK calls behind repository functions for testability.',
              'Co-locate view-specific components until a second caller needs them.',
              'Prefer explicit discriminated unions over tangled boolean flags.',
            ],
            resourceLabel: 'Starter Repository Blueprint',
          },
          {
            id: 'fs-l2',
            title: 'Typed forms, optimistic updates, and rollbacks',
            durationMinutes: 29,
            summary: 'Give users immediate feedback while preserving data integrity when network requests fail.',
            keyTakeaways: [
              'Capture previous snapshot state before optimistic updates.',
              'Surface concise recovery actions rather than cryptic error codes.',
            ],
          },
        ],
      },
      {
        id: 'fs-m2',
        title: 'Firebase Auth, Security Rules & Launch',
        lessons: [
          {
            id: 'fs-l3',
            title: 'Firestore security rules without guesswork',
            durationMinutes: 34,
            summary: 'Write least-privilege rules validating ownership, schema keys, and immutable fields on every write.',
            keyTakeaways: [
              'Deny everything by default and open paths explicitly per collection.',
              'Bound list queries with limits to stay well inside free-tier quotas.',
              'Never trust client-supplied prices or roles in sensitive paths.',
            ],
            resourceLabel: 'Security Rules Checklist',
          },
          {
            id: 'fs-l4',
            title: 'Error boundaries and graceful degradation',
            durationMinutes: 18,
            summary: 'Prevent blank white screens by pairing typed error wrappers with recoverable UI fallbacks.',
            keyTakeaways: [
              'Log structured operation context during Firestore permission denials.',
              'Keep primary storefront browsing available even when writes are blocked.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'focused-product-strategy',
    slug: 'focused-product-strategy',
    title: 'Focused Product Strategy',
    subtitle: 'Turn ambiguous customer research into sharp positioning, prioritized roadmaps, and measurable releases.',
    description:
      'Learn how to run crisp discovery interviews, kill low-leverage feature requests, and write one-page product briefs that align engineering and leadership in half the meeting time.',
    category: 'Product',
    level: 'Beginner',
    price: 99,
    instructor: 'Nadia Benali',
    instructorRole: 'VP of Product',
    instructorBio:
      'Advises seed-to-Series B software teams on customer discovery, pricing models, and disciplined quarterly planning.',
    durationLabel: '4h 50m',
    lessonCount: 14,
    rating: 4.8,
    reviewCount: 169,
    enrolledCount: 1120,
    updatedLabel: 'Updated September 2026',
    imageUrl: '/src/assets/images/course_product_strategy_1798364098134.jpg',
    featured: true,
    published: true,
    outcomes: [
      'Conduct unbiased customer interviews focused on past behavior',
      'Write concise one-page briefs linking user problems to revenue impact',
      'Sequence roadmaps around risk reduction rather than wish lists',
      'Run lightweight post-launch reviews that sharpen future bets',
    ],
    modules: [
      {
        id: 'ps-m1',
        title: 'Discovery & Signal Extraction',
        lessons: [
          {
            id: 'ps-l1',
            title: 'Interviewing without leading the witness',
            durationMinutes: 20,
            summary: 'Replace hypothetical feature polls with timeline walkthroughs of how customers solve the problem today.',
            keyTakeaways: [
              'Ask about the last time the problem cost them real time or money.',
              'Distinguish polite enthusiasm from actual workflow workarounds.',
            ],
            resourceLabel: 'Interview Script Guide (PDF)',
          },
          {
            id: 'ps-l2',
            title: 'Choosing a single quarterly constraint',
            durationMinutes: 17,
            summary: 'Focus your team on the one metric holding back retention or activation instead of spreading bets thin.',
            keyTakeaways: [
              'Map acquisition, activation, and repeat purchase before proposing features.',
              'State explicitly what the team will say no to this quarter.',
            ],
          },
        ],
      },
      {
        id: 'ps-m2',
        title: 'Writing Briefs & Pricing Experiments',
        lessons: [
          {
            id: 'ps-l3',
            title: 'The one-page product brief',
            durationMinutes: 24,
            summary: 'Structure scope, non-goals, edge cases, and success criteria so engineers can build autonomously.',
            keyTakeaways: [
              'Non-goals prevent more deadline slippage than Gantt charts.',
              'Attach concrete customer quotes to every priority claim.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'editorial-brand-marketing',
    slug: 'editorial-brand-marketing',
    title: 'Editorial Brand & Launch Marketing',
    subtitle: 'Sell digital products and courses with honest positioning, high-trust landing pages, and compounding email sequences.',
    description:
      'Skip loud countdown timers and manipulative urgency. Build a durable marketing system grounded in crisp copywriting, clear proof, thoughtful content distribution, and launch emails subscribers genuinely appreciate receiving.',
    category: 'Marketing',
    level: 'Beginner',
    price: 89,
    compareAtPrice: 120,
    instructor: 'Claire Deschamps',
    instructorRole: 'Brand Strategist & Writer',
    instructorBio:
      'Built launch campaigns for independent publishers, software tools, and creator-led academies generating over $6M in course sales.',
    durationLabel: '5h 10m',
    lessonCount: 15,
    rating: 4.9,
    reviewCount: 205,
    enrolledCount: 1530,
    updatedLabel: 'Updated October 2026',
    imageUrl: '/src/assets/images/course_brand_marketing_1798364097783.jpg',
    featured: true,
    published: true,
    outcomes: [
      'Craft product pages that answer real buyer skepticism without hype',
      'Write a five-part welcome and launch email sequence that converts calmly',
      'Repurpose core lessons into practical search-friendly editorial essays',
      'Design simple referral and bundle offers that lift average order value',
    ],
    modules: [
      {
        id: 'bm-m1',
        title: 'Positioning & Storefront Copy',
        lessons: [
          {
            id: 'bm-l1',
            title: 'Clarity over cleverness on your sales page',
            durationMinutes: 18,
            summary: 'Audit headlines, outcomes, and proof placement so first-time visitors grasp the value in five seconds.',
            keyTakeaways: [
              'Lead with the specific transformation and who the course is built for.',
              'Place student testimonials immediately beside the claims they support.',
            ],
            resourceLabel: 'Sales Page Copy Template',
          },
          {
            id: 'bm-l2',
            title: 'Building a calm five-email launch cadence',
            durationMinutes: 25,
            summary: 'Sequence teaching emails, curriculum previews, and honest FAQ follow-ups across ten days.',
            keyTakeaways: [
              'Every email should stand on its own with a useful insight.',
              'Answer refund, time-commitment, and prerequisite questions plainly.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'producing-sharp-course-video',
    slug: 'producing-sharp-course-video',
    title: 'Producing Sharp Course Video',
    subtitle: 'Record, light, edit, and publish studio-quality educational lessons from a compact desk setup.',
    description:
      'Great online courses feel effortless to watch because audio, framing, and pacing are thoughtfully controlled. Learn how to turn an ordinary room into a crisp recording studio without buying thousands of dollars in cinema gear.',
    category: 'Design',
    level: 'Beginner',
    price: 109,
    instructor: 'Tomasz Zielinski',
    instructorRole: 'Director & Technical Educator',
    instructorBio:
      'Filmed and edited more than 400 technical tutorials and brand documentaries for software companies and independent instructors.',
    durationLabel: '5h 35m',
    lessonCount: 16,
    rating: 4.8,
    reviewCount: 138,
    enrolledCount: 940,
    updatedLabel: 'Updated August 2026',
    imageUrl: '/src/assets/images/course_video_production_1798364099167.jpg',
    featured: true,
    published: true,
    outcomes: [
      'Dial in clean vocal audio and gentle acoustic treatment on a modest budget',
      'Light your desk with one diffused key light and natural window fill',
      'Script and pace screen recordings so viewers stay engaged past minute ten',
      'Export crisp 4K masters and organized chapter markers for any LMS',
    ],
    modules: [
      {
        id: 'vp-m1',
        title: 'Audio, Lighting & Framing',
        lessons: [
          {
            id: 'vp-l1',
            title: 'Audio carries 80% of perceived video quality',
            durationMinutes: 19,
            summary: 'Compare dynamic and condenser mics in untreated rooms and eliminate echo with practical placement tricks.',
            keyTakeaways: [
              'Keep the microphone 10–15 cm off-axis to reduce plosives and room bounce.',
              'Record 15 seconds of room tone at the end of every session.',
            ],
            resourceLabel: 'Compact Studio Gear List',
          },
          {
            id: 'vp-l2',
            title: 'One-light desk cinematography',
            durationMinutes: 27,
            summary: 'Shape flattering depth using soft diffusion, negative fill, and consistent color temperature.',
            keyTakeaways: [
              'Turn off overhead ceiling bulbs to prevent mixed green color casts.',
              'Match monitor brightness so glasses and screens never blow out.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pricing-and-selling-digital-products',
    slug: 'pricing-and-selling-digital-products',
    title: 'Pricing & Selling Digital Products',
    subtitle: 'Structure tiers, bundles, purchasing-power discounts, and checkout flows that respect your buyers.',
    description:
      'A concise field guide for solo creators and small studios turning expertise into sustainable recurring and one-time revenue. Covers value-based pricing, coupon discipline, tax fundamentals, and post-purchase onboarding.',
    category: 'Marketing',
    level: 'Advanced',
    price: 79,
    instructor: 'Kamruzzaman Riyad',
    instructorRole: 'Founder & Course Creator',
    instructorBio:
      'Educator and independent product builder focused on practical digital storefronts, online academies, and modern web commerce.',
    durationLabel: '3h 45m',
    lessonCount: 11,
    rating: 4.9,
    reviewCount: 94,
    enrolledCount: 680,
    updatedLabel: 'Updated December 2026',
    specimenCode: 'Edition 06',
    featured: true,
    published: true,
    outcomes: [
      'Select honest anchor pricing for standalone courses vs. complete bundles',
      'Reduce checkout abandonment by trimming unnecessary form friction',
      'Onboard new students in the first five minutes to lower refund rates',
      'Track cohort revenue, net margins, and repeat student conversion cleanly',
    ],
    modules: [
      {
        id: 'dp-m1',
        title: 'Revenue Models & Checkout Craft',
        lessons: [
          {
            id: 'dp-l1',
            title: 'Pricing anchored to the outcome, not video hours',
            durationMinutes: 22,
            summary: 'Explain why a tight four-hour playbook often outperforms a bloated forty-hour course archive.',
            keyTakeaways: [
              'Buyers pay for time saved and mistakes avoided, not runtime.',
              'Offer a clear 30-day refund window to remove purchase hesitation.',
            ],
            resourceLabel: 'Course Pricing Calculator Sheet',
          },
          {
            id: 'dp-l2',
            title: 'Designing a friction-free purchase & first lesson',
            durationMinutes: 19,
            summary: 'Move students smoothly from order receipt straight into lesson one so momentum never drops.',
            keyTakeaways: [
              'Display a confirmation receipt with an immediate Start Learning link.',
              'Prompt students to save one concrete goal before watching module one.',
            ],
          },
        ],
      },
    ],
  },
];

export const RECOMMENDED_FIRESTORE_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public catalog: anyone can read published courses.
    // Restrict writes to verified instructor/admin UIDs before production launch.
    match /courses/{courseId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }

    // Orders: buyers can read their own orders; authenticated users can create valid orders.
    match /orders/{orderId} {
      allow read: if request.auth != null && (resource.data.userId == request.auth.uid);
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if false;
    }

    // Enrollments: users can only read and update progress on their own enrollments.
    match /enrollments/{enrollmentId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.courseId == resource.data.courseId;
      allow delete: if false;
    }

    // User profiles: private per user.
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}`;
