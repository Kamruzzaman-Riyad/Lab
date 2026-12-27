import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { ArrowRight, Check, Search } from 'lucide-react';
import { HERO_IMAGE_URL } from './data/seedCourses';
import { auth, initAnalytics, testConnection } from './lib/firebase';
import {
  createOrderAndEnrollments,
  deleteCourseRecord,
  fetchCourses,
  fetchUserOrdersAndEnrollments,
  loadLocalCart,
  loadLocalCourses,
  loadLocalEnrollments,
  loadLocalOrders,
  saveCourseRecord,
  saveLocalCart,
  updateEnrollmentProgress,
  upsertUserProfile,
} from './lib/storeService';
import {
  AppView,
  CartItem,
  Course,
  CourseCategory,
  Enrollment,
  Order,
  UserProfile,
} from './types';
import { Header } from './components/Header';
import { CourseCover } from './components/CourseCover';
import { CourseDetail } from './components/CourseDetail';
import { CartDrawer } from './components/CartDrawer';
import { LearningPortal } from './components/LearningPortal';
import { ManageDashboard } from './components/ManageDashboard';
import { AuthModal } from './components/AuthModal';

const CATEGORIES: Array<'All' | CourseCategory> = [
  'All',
  'Design',
  'Engineering',
  'Product',
  'Marketing',
];

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [courses, setCourses] = useState<Course[]>(() => loadLocalCourses());
  const [catalogSource, setCatalogSource] = useState<'firestore' | 'local'>('local');
  const [cartIds, setCartIds] = useState<string[]>(() => loadLocalCart());
  const [orders, setOrders] = useState<Order[]>(() => loadLocalOrders());
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => loadLocalEnrollments());
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [learningCourseId, setLearningCourseId] = useState<string | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<'All' | CourseCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [toast, setToast] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? '' : current));
    }, 2600);
  };

  const refreshCatalog = async () => {
    const result = await fetchCourses();
    setCourses(result.courses);
    setCatalogSource(result.source);
  };

  useEffect(() => {
    initAnalytics();
    testConnection();
    refreshCatalog();

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const profile: UserProfile = {
          uid: fbUser.uid,
          displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
          email: fbUser.email || '',
          photoURL: fbUser.photoURL,
          provider: fbUser.providerData[0]?.providerId || 'password',
        };
        setUser(profile);
        await upsertUserProfile(profile);
        const synced = await fetchUserOrdersAndEnrollments(fbUser.uid);
        setOrders(synced.orders);
        setEnrollments(synced.enrollments);
      } else {
        setUser(null);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    saveLocalCart(cartIds);
  }, [cartIds]);

  const enrolledCourseIds = useMemo(
    () => new Set(enrollments.map((e) => e.courseId)),
    [enrollments]
  );

  const cartItems: CartItem[] = useMemo(() => {
    return cartIds
      .map((id) => courses.find((c) => c.id === id))
      .filter((c): c is Course => Boolean(c))
      .map((c) => ({
        courseId: c.id,
        title: c.title,
        instructor: c.instructor,
        category: c.category,
        price: c.price,
        imageUrl: c.imageUrl,
        specimenCode: c.specimenCode,
      }));
  }, [cartIds, courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = courses.filter((course) => {
      const matchesCat = categoryFilter === 'All' || course.category === categoryFilter;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [courses, categoryFilter, searchQuery, sortBy]);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || null;

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (course: Course) => {
    if (enrolledCourseIds.has(course.id)) {
      setLearningCourseId(course.id);
      navigate('learning');
      return;
    }
    if (cartIds.includes(course.id)) {
      setCartOpen(true);
      return;
    }
    setCartIds((prev) => [...prev, course.id]);
    notify(`Added "${course.title}" to your bag.`);
  };

  const handleBuyNow = (course: Course) => {
    if (!cartIds.includes(course.id) && !enrolledCourseIds.has(course.id)) {
      setCartIds((prev) => [...prev, course.id]);
    }
    setCartOpen(true);
  };

  const handleRemoveFromCart = (courseId: string) => {
    setCartIds((prev) => prev.filter((id) => id !== courseId));
  };

  const handleCompleteCheckout = async (payload: {
    customerName: string;
    customerEmail: string;
    paymentMethod: 'card' | 'transfer';
    couponCode?: string;
    subtotal: number;
    discount: number;
    total: number;
  }): Promise<Order> => {
    const uid = user?.uid || 'guest';
    const orderId = `ord-${Date.now()}`;
    const orderNumber = `FN-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      userId: uid,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      paymentMethod: payload.paymentMethod,
      items: cartItems,
      subtotal: payload.subtotal,
      discount: payload.discount,
      couponCode: payload.couponCode,
      total: payload.total,
      status: payload.paymentMethod === 'card' ? 'Confirmed' : 'Pending Verification',
      createdAt: now,
    };

    const newEnrollments: Enrollment[] = cartItems.map((item) => ({
      id: `${uid}_${item.courseId}`,
      userId: uid,
      courseId: item.courseId,
      orderId,
      enrolledAt: now,
      completedLessonIds: [],
      notes: {},
    }));

    await createOrderAndEnrollments(newOrder, newEnrollments);

    setOrders((prev) => [newOrder, ...prev]);
    setEnrollments((prev) => {
      const map = new Map<string, Enrollment>();
      prev.forEach((e) => map.set(e.courseId, e));
      newEnrollments.forEach((e) => map.set(e.courseId, e));
      return Array.from(map.values());
    });
    setCartIds([]);
    notify(`Order ${orderNumber} confirmed.`);
    return newOrder;
  };

  const handleStartLearning = (courseId: string) => {
    setLearningCourseId(courseId);
    navigate('learning');
  };

  const handleUpdateEnrollment = (updated: Enrollment) => {
    setEnrollments((prev) => prev.map((e) => (e.courseId === updated.courseId ? updated : e)));
    updateEnrollmentProgress(updated);
  };

  const handleSaveCourse = async (course: Course) => {
    await saveCourseRecord(course);
    setCourses((prev) =>
      prev.some((c) => c.id === course.id)
        ? prev.map((c) => (c.id === course.id ? course : c))
        : [course, ...prev]
    );
    notify(`Saved "${course.title}".`);
  };

  const handleDeleteCourse = async (courseId: string) => {
    await deleteCourseRecord(courseId);
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    setCartIds((prev) => prev.filter((id) => id !== courseId));
    notify('Course removed.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
      <Header
        activeView={view}
        onNavigate={navigate}
        cartCount={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <>
            <section className="mx-auto max-w-[1200px] px-6 py-12 lg:py-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <p className="text-xs font-medium text-[#71717A] tracking-wide">
                    Independent Online Courses
                  </p>
                  <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.75rem)] font-semibold tracking-tight leading-[1.08] text-[#18181B]">
                    Practical courses for people who build things.
                  </h1>
                  <p className="mt-5 text-[16px] text-[#52525B] leading-relaxed max-w-[46ch]">
                    Self-paced curricula across design, engineering, product, and marketing. No filler lectures—just structured lessons, templates, and lifetime updates.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
                    >
                      <span>Browse Courses</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {enrollments.length > 0 && (
                      <button
                        onClick={() => navigate('learning')}
                        className="px-4 py-3 text-sm font-medium text-[#18181B] underline underline-offset-8 decoration-[#E4E4E7] hover:decoration-[#0F4C3A] cursor-pointer"
                      >
                        Go to My Learning
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 min-h-[300px] lg:min-h-[440px] border border-[#E4E4E7] bg-[#F4F4F5] overflow-hidden">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE_URL}
                      alt="Minimalist creative studio desk with laptop and open linen notebook"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#0F4C3A] flex items-end p-10 text-white">
                      <p className="font-display text-3xl max-w-sm">
                        Learn at your own pace with structured, craft-led courses.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <dl className="mt-12 pt-8 border-t border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <dt className="text-xs text-[#71717A]">Courses Available</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-[#18181B] tabular-nums">
                    {courses.length}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#71717A]">Enrolled Students</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-[#18181B] tabular-nums">
                    8,800+
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#71717A]">Average Rating</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-[#18181B] tabular-nums">
                    4.9 / 5
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#71717A]">Refund Window</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-[#18181B] tabular-nums">
                    30 days
                  </dd>
                </div>
              </dl>
            </section>

            <section
              ref={catalogRef}
              id="catalog"
              className="mx-auto max-w-[1200px] px-6 py-16 border-t border-[#E4E4E7]"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#18181B]">
                    Course Catalog
                  </h2>
                  <p className="mt-2 text-sm text-[#52525B]">
                    One-time purchase with lifetime access and downloadable project files.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search courses..."
                      aria-label="Search courses"
                      className="pl-9 pr-3.5 py-2 border border-[#E4E4E7] bg-white text-sm text-[#18181B] w-full sm:w-56 focus:outline-none focus:border-[#0F4C3A]"
                    />
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    aria-label="Sort courses"
                    className="px-3.5 py-2 border border-[#E4E4E7] bg-white text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-1 p-1 bg-[#F4F4F5] w-fit max-w-full overflow-x-auto">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setCategoryFilter(category)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === category
                        ? 'bg-white text-[#18181B] shadow-sm'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {filteredCourses.length === 0 ? (
                <div className="mt-12 py-16 border border-[#E4E4E7] bg-white text-center px-6">
                  <p className="font-display text-xl text-[#18181B]">No matching courses</p>
                  <p className="mt-2 text-sm text-[#52525B]">
                    Try clearing your search or selecting another category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('All');
                    }}
                    className="mt-5 px-5 py-2 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredCourses.map((course) => {
                    const inCart = cartIds.includes(course.id);
                    const enrolled = enrolledCourseIds.has(course.id);
                    return (
                      <article
                        key={course.id}
                        className="group bg-white border border-[#E4E4E7] flex flex-col hover:-translate-y-0.5 hover:shadow-sm transition-[transform,box-shadow]"
                      >
                        <div
                          onClick={() => openCourse(course.id)}
                          className="aspect-[4/3] w-full overflow-hidden cursor-pointer border-b border-[#E4E4E7]"
                        >
                          <CourseCover
                            title={course.title}
                            category={course.category}
                            imageUrl={course.imageUrl}
                            specimenCode={course.specimenCode}
                            className="w-full h-full"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#71717A] tabular-nums">
                              <span>{course.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{course.durationLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span>{course.level}</span>
                            </div>

                            <h3 className="mt-2">
                              <button
                                onClick={() => openCourse(course.id)}
                                className="text-left font-display text-lg font-semibold text-[#18181B] leading-snug hover:text-[#0F4C3A] cursor-pointer"
                              >
                                {course.title}
                              </button>
                            </h3>
                            <p className="mt-1 text-xs text-[#52525B]">{course.instructor}</p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-semibold text-[#18181B] tabular-nums">
                                ${course.price}
                              </span>
                              {course.compareAtPrice && course.compareAtPrice > course.price && (
                                <span className="text-xs text-[#71717A] line-through tabular-nums">
                                  ${course.compareAtPrice}
                                </span>
                              )}
                            </div>

                            <button
                              onClick={() => handleAddToCart(course)}
                              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                                enrolled
                                  ? 'bg-[#EEF5F2] text-[#0F4C3A] hover:bg-[#dcebe5]'
                                  : inCart
                                    ? 'border border-[#0F4C3A] text-[#0F4C3A] hover:bg-[#EEF5F2]'
                                    : 'bg-[#0F4C3A] text-white hover:bg-[#0A3629]'
                              }`}
                            >
                              {enrolled ? 'Open Course' : inCart ? 'In Bag' : 'Add to Bag'}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="mx-auto max-w-[1200px] px-6 py-20 border-t border-[#E4E4E7]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#18181B]">
                    Built for deep focus, not endless scrolling.
                  </h2>
                  <p className="mt-4 text-[15px] text-[#52525B] leading-relaxed max-w-[46ch]">
                    Every Fieldnote course is structured like a concise handbook: crisp chapters, clear takeaways, and working files you can adapt right away.
                  </p>
                  <p className="mt-6 text-sm text-[#18181B] leading-relaxed max-w-[46ch]">
                    “I finished Design Systems in Practice over two weekends and immediately rebuilt our component tokens at work. It saved our team months of guesswork.”
                  </p>
                  <p className="mt-2 text-xs text-[#71717A]">
                    Maya Patel, Senior Designer at Northbeam
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t lg:border-t-0 border-[#E4E4E7] pt-8 lg:pt-0">
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181B]">01. Buy once, keep forever</h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      No monthly subscription trap. Pay once per course and receive every future lesson update automatically.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181B]">02. Ready-to-use files</h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      Worksheets, checklists, starter repositories, and copy templates included directly inside your lesson player.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181B]">03. Track progress & notes</h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      Check off completed lessons, keep personal notes per chapter, and earn a completion certificate at 100%.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181B]">04. 30-day refund guarantee</h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      If a course is not the right fit for your workflow, request a full refund within 30 days of purchase.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {view === 'course' && selectedCourse && (
          <CourseDetail
            course={selectedCourse}
            isInCart={cartIds.includes(selectedCourse.id)}
            isEnrolled={enrolledCourseIds.has(selectedCourse.id)}
            onBack={() => navigate('home')}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onStartLearning={handleStartLearning}
          />
        )}

        {view === 'learning' && (
          <LearningPortal
            courses={courses}
            enrollments={enrollments}
            initialCourseId={learningCourseId}
            user={user}
            onBrowseCatalog={() => navigate('home')}
            onUpdateEnrollment={handleUpdateEnrollment}
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}

        {view === 'manage' && (
          <ManageDashboard
            courses={courses}
            orders={orders}
            catalogSource={catalogSource}
            onSaveCourse={handleSaveCourse}
            onDeleteCourse={handleDeleteCourse}
            onRefreshCatalog={refreshCatalog}
          />
        )}
      </main>

      <footer className="border-t border-[#E4E4E7] bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-[#18181B]">Fieldnote</p>
            <p className="mt-1 text-xs text-[#71717A]">
              © {new Date().getFullYear()} Fieldnote Academy. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B]">
            <button onClick={() => navigate('home')} className="hover:text-[#18181B] cursor-pointer">
              Courses
            </button>
            <button onClick={() => navigate('learning')} className="hover:text-[#18181B] cursor-pointer">
              My Learning
            </button>
            <button onClick={() => navigate('manage')} className="hover:text-[#18181B] cursor-pointer">
              Manage Store
            </button>
            <button onClick={() => setAuthOpen(true)} className="hover:text-[#18181B] cursor-pointer">
              {user ? 'Account' : 'Sign In'}
            </button>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        user={user}
        onCompleteCheckout={handleCompleteCheckout}
        onStartLearning={handleStartLearning}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} user={user} />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 bg-[#18181B] text-white px-4 py-3 text-sm flex items-center gap-2.5 shadow-lg"
        >
          <Check className="w-4 h-4 text-[#A7F3D0] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
