import { FormEvent, useState } from 'react';
import { Check, Copy, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { RECOMMENDED_FIRESTORE_RULES } from '../data/seedCourses';
import { firebaseConfig } from '../lib/firebase';
import { seedCatalogToFirestore } from '../lib/storeService';
import { Course, CourseCategory, CourseLevel, Order } from '../types';

interface ManageDashboardProps {
  courses: Course[];
  orders: Order[];
  catalogSource: 'firestore' | 'local';
  onSaveCourse: (course: Course) => Promise<void>;
  onDeleteCourse: (courseId: string) => Promise<void>;
  onRefreshCatalog: () => Promise<void>;
}

const EMPTY_FORM = {
  id: '',
  title: '',
  subtitle: '',
  description: '',
  category: 'Design' as CourseCategory,
  level: 'Beginner' as CourseLevel,
  price: 99,
  instructor: 'Kamruzzaman Riyad',
  instructorRole: 'Founder & Course Creator',
  durationLabel: '4h 00m',
  imageUrl: '',
};

export function ManageDashboard({
  courses,
  orders,
  catalogSource,
  onSaveCourse,
  onDeleteCourse,
  onRefreshCatalog,
}: ManageDashboardProps) {
  const [tab, setTab] = useState<'courses' | 'orders' | 'firebase'>('courses');
  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [copiedRules, setCopiedRules] = useState(false);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalStudents = courses.reduce((sum, c) => sum + c.enrolledCount, 0);

  const openNewCourse = () => {
    setForm(EMPTY_FORM);
    setEditorOpen(true);
    setFeedback('');
  };

  const openEditCourse = (course: Course) => {
    setForm({
      id: course.id,
      title: course.title,
      subtitle: course.subtitle,
      description: course.description,
      category: course.category,
      level: course.level,
      price: course.price,
      instructor: course.instructor,
      instructorRole: course.instructorRole,
      durationLabel: course.durationLabel,
      imageUrl: course.imageUrl || '',
    });
    setEditorOpen(true);
    setFeedback('');
  };

  const handleSubmitCourse = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const existing = courses.find((c) => c.id === form.id);
      const slug = form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const courseId = existing?.id || `${slug}-${Date.now().toString(36)}`;

      const nextCourse: Course = existing
        ? {
            ...existing,
            title: form.title.trim(),
            subtitle: form.subtitle.trim(),
            description: form.description.trim() || form.subtitle.trim(),
            category: form.category,
            level: form.level,
            price: Number(form.price) || 0,
            instructor: form.instructor.trim(),
            instructorRole: form.instructorRole.trim(),
            durationLabel: form.durationLabel.trim(),
            imageUrl: form.imageUrl.trim() || undefined,
          }
        : {
            id: courseId,
            slug: courseId,
            title: form.title.trim(),
            subtitle: form.subtitle.trim(),
            description: form.description.trim() || form.subtitle.trim(),
            category: form.category,
            level: form.level,
            price: Number(form.price) || 0,
            instructor: form.instructor.trim(),
            instructorRole: form.instructorRole.trim(),
            instructorBio: 'Independent educator sharing practical workflows on Fieldnote.',
            durationLabel: form.durationLabel.trim() || '4h 00m',
            lessonCount: 4,
            rating: 5.0,
            reviewCount: 0,
            enrolledCount: 0,
            updatedLabel: 'Published December 2026',
            imageUrl: form.imageUrl.trim() || undefined,
            specimenCode: `Edition ${String(courses.length + 1).padStart(2, '0')}`,
            published: true,
            outcomes: [
              'Follow a practical step-by-step workflow from foundation to finished output',
              'Apply reusable templates and checklists immediately to your own projects',
            ],
            modules: [
              {
                id: `${courseId}-m1`,
                title: 'Getting Started',
                lessons: [
                  {
                    id: `${courseId}-l1`,
                    title: 'Course overview and goals',
                    durationMinutes: 12,
                    summary: 'Set up your workspace and map out what you will build during the course.',
                    keyTakeaways: [
                      'Define one concrete project to complete before the final module.',
                      'Download the accompanying reference worksheet.',
                    ],
                    resourceLabel: 'Starter Guide (TXT)',
                  },
                  {
                    id: `${courseId}-l2`,
                    title: 'Core principles and first milestone',
                    durationMinutes: 24,
                    summary: 'Walk through the essential decisions that produce durable results.',
                    keyTakeaways: ['Keep scope focused until your core system works cleanly.'],
                  },
                ],
              },
            ],
          };

      await onSaveCourse(nextCourse);
      setEditorOpen(false);
      setFeedback(`Saved "${nextCourse.title}".`);
    } finally {
      setBusy(false);
    }
  };

  const handleSeedFirestore = async () => {
    setBusy(true);
    setFeedback('');
    try {
      const result = await seedCatalogToFirestore(courses);
      if (result.synced) {
        setFeedback(`Synced ${result.count} courses to Firestore project ${firebaseConfig.projectId}.`);
        await onRefreshCatalog();
      } else {
        setFeedback(
          `Could not write to Firestore yet (${result.error || 'permission denied'}). Create your Firestore database and publish the rules below first.`
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCopyRules = async () => {
    try {
      await navigator.clipboard.writeText(RECOMMENDED_FIRESTORE_RULES);
      setCopiedRules(true);
      window.setTimeout(() => setCopiedRules(false), 2000);
    } catch {
      setFeedback('Unable to copy automatically. Select and copy the rules text manually.');
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#E4E4E7]">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#18181B]">
            Storefront Management
          </h1>
          <p className="mt-2 text-sm text-[#52525B]">
            Publish courses, review incoming orders, and connect your Firebase project.
          </p>
        </div>
        <button
          onClick={openNewCourse}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Course</span>
        </button>
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-b border-[#E4E4E7]">
        <div>
          <dt className="text-xs text-[#71717A]">Order Revenue</dt>
          <dd className="mt-2 font-display text-3xl font-semibold text-[#18181B] tabular-nums">
            ${totalRevenue.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#71717A]">Completed Orders</dt>
          <dd className="mt-2 font-display text-3xl font-semibold text-[#18181B] tabular-nums">
            {orders.length}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#71717A]">Published Courses</dt>
          <dd className="mt-2 font-display text-3xl font-semibold text-[#18181B] tabular-nums">
            {courses.length}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#71717A]">Total Students</dt>
          <dd className="mt-2 font-display text-3xl font-semibold text-[#18181B] tabular-nums">
            {totalStudents.toLocaleString()}
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex items-center gap-1 p-1 bg-[#F4F4F5] w-fit">
        {(['courses', 'orders', 'firebase'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-xs font-medium capitalize cursor-pointer whitespace-nowrap shrink-0 ${
              tab === t ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#52525B] hover:text-[#18181B]'
            }`}
          >
            {t === 'firebase' ? 'Firebase Setup' : t}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="mt-6 px-4 py-3 border border-[#E4E4E7] bg-white text-sm text-[#18181B]">
          {feedback}
        </div>
      )}

      {tab === 'courses' && (
        <div className="mt-6 overflow-x-auto bg-white border border-[#E4E4E7]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E4E7] text-xs text-[#71717A] font-medium">
                <th className="py-3.5 px-5 font-medium">Course</th>
                <th className="py-3.5 px-4 font-medium">Category</th>
                <th className="py-3.5 px-4 font-medium">Instructor</th>
                <th className="py-3.5 px-4 font-medium text-right">Price</th>
                <th className="py-3.5 px-5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E7]">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-[#FAFAFA]">
                  <td className="py-4 px-5">
                    <p className="font-medium text-[#18181B]">{course.title}</p>
                    <p className="text-xs text-[#71717A] mt-0.5 tabular-nums">
                      {course.level} · {course.durationLabel}
                    </p>
                  </td>
                  <td className="py-4 px-4 text-[#52525B]">{course.category}</td>
                  <td className="py-4 px-4 text-[#52525B]">{course.instructor}</td>
                  <td className="py-4 px-4 text-right font-semibold text-[#18181B] tabular-nums">
                    ${course.price}
                  </td>
                  <td className="py-4 px-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditCourse(course)}
                        aria-label={`Edit ${course.title}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (courses.length > 1) {
                            onDeleteCourse(course.id);
                          }
                        }}
                        aria-label={`Delete ${course.title}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#52525B] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'orders' && (
        <div className="mt-6 bg-white border border-[#E4E4E7] overflow-x-auto">
          {orders.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <p className="font-display text-lg text-[#18181B]">No orders yet</p>
              <p className="mt-2 text-sm text-[#52525B]">
                Add a course to your bag and complete checkout to preview order records here.
              </p>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E4E7] text-xs text-[#71717A] font-medium">
                  <th className="py-3.5 px-5 font-medium">Order</th>
                  <th className="py-3.5 px-4 font-medium">Customer</th>
                  <th className="py-3.5 px-4 font-medium">Courses</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-5 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAFAFA]">
                    <td className="py-4 px-5">
                      <p className="font-mono text-xs font-medium text-[#18181B]">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-[#71717A] mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-[#18181B] font-medium">{order.customerName}</p>
                      <p className="text-xs text-[#71717A]">{order.customerEmail}</p>
                    </td>
                    <td className="py-4 px-4 text-[#52525B]">
                      {order.items.map((i) => i.title).join(', ')}
                    </td>
                    <td className="py-4 px-4 text-[#52525B]">{order.status}</td>
                    <td className="py-4 px-5 text-right font-semibold text-[#18181B] tabular-nums">
                      ${order.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'firebase' && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E4E4E7] p-6 space-y-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#18181B]">
                Connected Firebase Project
              </h2>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                This storefront uses the Firebase configuration you provided. Currently loading catalog from{' '}
                <span className="font-medium text-[#18181B]">
                  {catalogSource === 'firestore' ? 'Cloud Firestore' : 'local starter catalog'}
                </span>
                .
              </p>
            </div>

            <dl className="space-y-2.5 text-sm border-t border-[#E4E4E7] pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-[#71717A]">Project ID</dt>
                <dd className="font-mono text-xs text-[#18181B]">{firebaseConfig.projectId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#71717A]">Auth Domain</dt>
                <dd className="font-mono text-xs text-[#18181B] truncate">
                  {firebaseConfig.authDomain}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#71717A]">Storage Bucket</dt>
                <dd className="font-mono text-xs text-[#18181B] truncate">
                  {firebaseConfig.storageBucket}
                </dd>
              </div>
            </dl>

            <div className="pt-2 space-y-3">
              <button
                onClick={handleSeedFirestore}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer disabled:opacity-60"
              >
                <Upload className="w-4 h-4" />
                <span>{busy ? 'Syncing...' : 'Sync Courses to Firestore'}</span>
              </button>
              <p className="text-xs text-[#71717A] leading-relaxed">
                In Firebase Console, enable Firestore Database, turn on Google or Email/Password under Authentication, and paste the security rules shown on the right.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E4E4E7]">
            <div className="px-5 py-3.5 border-b border-[#E4E4E7] flex items-center justify-between">
              <span className="text-xs font-medium text-[#52525B]">firestore.rules</span>
              <button
                onClick={handleCopyRules}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F4C3A] cursor-pointer"
              >
                {copiedRules ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRules ? 'Copied' : 'Copy Rules'}</span>
              </button>
            </div>
            <pre className="p-5 text-xs font-mono text-[#18181B] overflow-x-auto leading-relaxed bg-[#FAFAFA]">
              {RECOMMENDED_FIRESTORE_RULES}
            </pre>
          </div>
        </div>
      )}

      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-[#E4E4E7] p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setEditorOpen(false)}
              aria-label="Close course editor"
              className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              {form.id ? 'Edit Course' : 'Publish New Course'}
            </h2>

            <form onSubmit={handleSubmitCourse} className="mt-6 space-y-4">
              <div>
                <label htmlFor="c-title" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Course Title
                </label>
                <input
                  id="c-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Mastering Practical Typography"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <label htmlFor="c-subtitle" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Short Summary
                </label>
                <input
                  id="c-subtitle"
                  type="text"
                  required
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  placeholder="One crisp sentence explaining the course outcome"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-cat" className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Category
                  </label>
                  <select
                    id="c-cat"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as CourseCategory })}
                    className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm bg-white focus:outline-none focus:border-[#0F4C3A]"
                  >
                    <option value="Design">Design</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-level" className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Level
                  </label>
                  <select
                    id="c-level"
                    value={form.level}
                    onChange={(e) => setForm({ ...form, level: e.target.value as CourseLevel })}
                    className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm bg-white focus:outline-none focus:border-[#0F4C3A]"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-price" className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Price (USD)
                  </label>
                  <input
                    id="c-price"
                    type="number"
                    min={0}
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm tabular-nums focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
                <div>
                  <label htmlFor="c-duration" className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Duration
                  </label>
                  <input
                    id="c-duration"
                    type="text"
                    value={form.durationLabel}
                    onChange={(e) => setForm({ ...form, durationLabel: e.target.value })}
                    placeholder="4h 30m"
                    className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-instructor" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Instructor Name
                </label>
                <input
                  id="c-instructor"
                  type="text"
                  required
                  value={form.instructor}
                  onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <label htmlFor="c-desc" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Full Description
                </label>
                <textarea
                  id="c-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe who this course is for and what students will build..."
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer disabled:opacity-60"
                >
                  {busy ? 'Saving...' : form.id ? 'Save Changes' : 'Publish Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
