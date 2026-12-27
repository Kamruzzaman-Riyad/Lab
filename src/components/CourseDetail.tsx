import { useState } from 'react';
import { ArrowLeft, Check, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { Course } from '../types';
import { CourseCover } from './CourseCover';

interface CourseDetailProps {
  course: Course;
  isInCart: boolean;
  isEnrolled: boolean;
  onBack: () => void;
  onAddToCart: (course: Course) => void;
  onBuyNow: (course: Course) => void;
  onStartLearning: (courseId: string) => void;
}

export function CourseDetail({
  course,
  isInCart,
  isEnrolled,
  onBack,
  onAddToCart,
  onBuyNow,
  onStartLearning,
}: CourseDetailProps) {
  const [openModuleId, setOpenModuleId] = useState<string>(course.modules[0]?.id || '');

  const savings =
    course.compareAtPrice && course.compareAtPrice > course.price
      ? course.compareAtPrice - course.price
      : 0;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 pb-28 lg:pb-16">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-[#52525B] hover:text-[#18181B] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Courses</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-12">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
              <span>{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>{course.level}</span>
              <span aria-hidden="true">·</span>
              <span>{course.durationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{course.updatedLabel}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#18181B] leading-tight">
              {course.title}
            </h1>
            <p className="mt-4 text-base text-[#52525B] leading-relaxed max-w-[62ch]">
              {course.subtitle}
            </p>

            <div className="mt-8 aspect-[16/10] w-full overflow-hidden border border-[#E4E4E7]">
              <CourseCover
                title={course.title}
                category={course.category}
                imageUrl={course.imageUrl}
                specimenCode={course.specimenCode}
                className="w-full h-full"
                priority
              />
            </div>
          </div>

          <section className="pt-8 border-t border-[#E4E4E7]">
            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              About this course
            </h2>
            <p className="mt-4 text-[15px] text-[#52525B] leading-7 max-w-[65ch]">
              {course.description}
            </p>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-[#18181B]">What you will learn</h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#52525B] leading-relaxed">
                    <Check className="w-4 h-4 text-[#0F4C3A] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="pt-8 border-t border-[#E4E4E7]">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-[#18181B]">
                Curriculum
              </h2>
              <p className="text-xs text-[#71717A] tabular-nums">
                {course.modules.length} modules · {course.lessonCount} lessons · {course.durationLabel}
              </p>
            </div>

            <div className="mt-6 border-t border-[#E4E4E7]">
              {course.modules.map((mod, idx) => {
                const isOpen = openModuleId === mod.id;
                const modDuration = mod.lessons.reduce((s, l) => s + l.durationMinutes, 0);
                return (
                  <div key={mod.id} className="border-b border-[#E4E4E7]">
                    <button
                      onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div>
                        <span className="text-xs text-[#71717A] tabular-nums">
                          Module {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-base font-semibold text-[#18181B] mt-0.5">
                          {mod.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-4 shrink-0 text-xs text-[#71717A] tabular-nums">
                        <span className="hidden sm:inline">{modDuration} min</span>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {isOpen && (
                      <ul className="pb-5 space-y-3">
                        {mod.lessons.map((lesson) => (
                          <li
                            key={lesson.id}
                            className="flex items-start justify-between gap-4 pl-1"
                          >
                            <div className="flex items-start gap-3">
                              <Play className="w-3.5 h-3.5 text-[#71717A] mt-1 shrink-0" />
                              <div>
                                <p className="text-sm font-medium text-[#18181B]">
                                  {lesson.title}
                                </p>
                                <p className="text-xs text-[#71717A] mt-0.5 leading-relaxed">
                                  {lesson.summary}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs text-[#71717A] tabular-nums shrink-0 mt-0.5">
                              {lesson.durationMinutes} min
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="pt-8 border-t border-[#E4E4E7]">
            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              Instructor
            </h2>
            <div className="mt-4">
              <p className="text-base font-semibold text-[#18181B]">{course.instructor}</p>
              <p className="text-xs text-[#71717A] mt-0.5">{course.instructorRole}</p>
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed max-w-[60ch]">
                {course.instructorBio}
              </p>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E4E4E7] p-8">
            <p className="text-xs text-[#71717A]">One-time enrollment</p>

            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-4xl font-semibold text-[#18181B] tabular-nums">
                ${course.price}
              </span>
              {savings > 0 && course.compareAtPrice && (
                <>
                  <span className="text-base text-[#71717A] line-through tabular-nums">
                    ${course.compareAtPrice}
                  </span>
                  <span className="text-xs font-medium text-[#0F4C3A] tabular-nums">
                    Save ${savings}
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-[#52525B] tabular-nums">
              <span>{course.rating.toFixed(1)} rating ({course.reviewCount} reviews)</span>
              <span aria-hidden="true">·</span>
              <span>{course.enrolledCount.toLocaleString()} students</span>
            </div>

            <div className="mt-6 space-y-3">
              {isEnrolled ? (
                <button
                  onClick={() => onStartLearning(course.id)}
                  className="w-full py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
                >
                  Continue Learning
                </button>
              ) : (
                <>
                  <button
                    onClick={() => onBuyNow(course)}
                    className="w-full py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
                  >
                    Enroll Now
                  </button>
                  <button
                    onClick={() => onAddToCart(course)}
                    className="w-full py-3 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    {isInCart ? 'View in Bag' : 'Add to Bag'}
                  </button>
                </>
              )}
            </div>

            <dl className="mt-8 pt-6 border-t border-[#E4E4E7] space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Access</dt>
                <dd className="font-medium text-[#18181B]">Lifetime updates</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Runtime</dt>
                <dd className="font-medium text-[#18181B] tabular-nums">{course.durationLabel}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Resources</dt>
                <dd className="font-medium text-[#18181B]">Worksheets & templates</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Certificate</dt>
                <dd className="font-medium text-[#18181B]">Included on completion</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#52525B]">Guarantee</dt>
                <dd className="font-medium text-[#18181B]">30-day full refund</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {!isEnrolled && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E4E4E7] px-6 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#71717A] truncate max-w-[180px]">{course.title}</p>
            <p className="text-base font-semibold text-[#18181B] tabular-nums">${course.price}</p>
          </div>
          <button
            onClick={() => onBuyNow(course)}
            className="px-5 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enroll Now
          </button>
        </div>
      )}
    </div>
  );
}
