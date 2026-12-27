import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Download,
  Pause,
  Play,
} from 'lucide-react';
import { Course, Enrollment, Lesson, UserProfile } from '../types';
import { CourseCover } from './CourseCover';

interface LearningPortalProps {
  courses: Course[];
  enrollments: Enrollment[];
  initialCourseId: string | null;
  user: UserProfile | null;
  onBrowseCatalog: () => void;
  onUpdateEnrollment: (enrollment: Enrollment) => void;
  onOpenAuth: () => void;
}

export function LearningPortal({
  courses,
  enrollments,
  initialCourseId,
  user,
  onBrowseCatalog,
  onUpdateEnrollment,
  onOpenAuth,
}: LearningPortalProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(initialCourseId);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [noteDraft, setNoteDraft] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
    }
  }, [initialCourseId]);

  const enrolledPairs = useMemo(() => {
    return enrollments
      .map((enrollment) => {
        const course = courses.find((c) => c.id === enrollment.courseId);
        return course ? { course, enrollment } : null;
      })
      .filter((item): item is { course: Course; enrollment: Enrollment } => item !== null);
  }, [courses, enrollments]);

  const activePair = enrolledPairs.find((p) => p.course.id === selectedCourseId) || null;

  const flatLessons: Lesson[] = useMemo(() => {
    if (!activePair) return [];
    return activePair.course.modules.flatMap((m) => m.lessons);
  }, [activePair]);

  useEffect(() => {
    if (!activePair || flatLessons.length === 0) {
      setActiveLessonId(null);
      return;
    }
    const preferred =
      activePair.enrollment.lastLessonId &&
      flatLessons.some((l) => l.id === activePair.enrollment.lastLessonId)
        ? activePair.enrollment.lastLessonId
        : flatLessons[0].id;
    setActiveLessonId(preferred);
    setIsPlaying(false);
    setElapsedSec(0);
  }, [activePair?.course.id]);

  const activeLesson = flatLessons.find((l) => l.id === activeLessonId) || flatLessons[0] || null;
  const activeLessonIndex = activeLesson
    ? flatLessons.findIndex((l) => l.id === activeLesson.id)
    : -1;

  useEffect(() => {
    if (!activePair || !activeLesson) return;
    setNoteDraft(activePair.enrollment.notes?.[activeLesson.id] || '');
    setIsPlaying(false);
    setElapsedSec(0);
  }, [activeLesson?.id, activePair?.course.id]);

  useEffect(() => {
    if (!isPlaying || !activeLesson) return;
    const totalSec = activeLesson.durationMinutes * 60;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeLesson]);

  if (enrolledPairs.length === 0) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#18181B]">
          Your learning library
        </h1>
        <p className="mt-3 text-sm text-[#52525B] max-w-md mx-auto leading-relaxed">
          You have not enrolled in any courses yet. Once you complete an order, every lesson and downloadable worksheet appears here.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onBrowseCatalog}
            className="px-6 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
          >
            Explore Courses
          </button>
          {!user && (
            <button
              onClick={onOpenAuth}
              className="px-6 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
            >
              Sign In to Sync Purchases
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!activePair) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#E4E4E7]">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[#18181B]">
              My Learning
            </h1>
            <p className="mt-2 text-sm text-[#52525B]">
              Continue where you left off across {enrolledPairs.length}{' '}
              {enrolledPairs.length === 1 ? 'course' : 'courses'}.
            </p>
          </div>
          {!user && (
            <button
              onClick={onOpenAuth}
              className="text-sm font-medium text-[#0F4C3A] underline underline-offset-4 cursor-pointer"
            >
              Sign in to back up progress
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {enrolledPairs.map(({ course, enrollment }) => {
            const total = course.modules.reduce((s, m) => s + m.lessons.length, 0);
            const done = enrollment.completedLessonIds.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <article
                key={course.id}
                className="group bg-white border border-[#E4E4E7] flex flex-col cursor-pointer hover:-translate-y-0.5 transition-transform"
                onClick={() => setSelectedCourseId(course.id)}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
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
                    <p className="text-xs text-[#71717A]">
                      {course.category} · {course.instructor}
                    </p>
                    <h2 className="mt-1.5 text-base font-semibold text-[#18181B]">
                      {course.title}
                    </h2>
                  </div>

                  <div className="mt-5">
                    <div className="flex justify-between text-xs text-[#52525B] tabular-nums mb-2">
                      <span>{pct}% complete</span>
                      <span>
                        {done}/{total} lessons
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#F4F4F5] overflow-hidden">
                      <div
                        className="h-full bg-[#0F4C3A] transition-transform duration-300 origin-left"
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCourseId(course.id);
                      }}
                      className="mt-4 w-full py-2 border border-[#E4E4E7] text-sm font-medium text-[#18181B] group-hover:border-[#0F4C3A] group-hover:text-[#0F4C3A] cursor-pointer"
                    >
                      {pct === 100 ? 'Review Course' : pct > 0 ? 'Continue Learning' : 'Start Course'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  const { course, enrollment } = activePair;
  const totalLessons = flatLessons.length;
  const completedCount = enrollment.completedLessonIds.filter((id) =>
    flatLessons.some((l) => l.id === id)
  ).length;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const isLessonComplete = activeLesson
    ? enrollment.completedLessonIds.includes(activeLesson.id)
    : false;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const toggleLessonComplete = (lessonId: string) => {
    const exists = enrollment.completedLessonIds.includes(lessonId);
    const completedLessonIds = exists
      ? enrollment.completedLessonIds.filter((id) => id !== lessonId)
      : [...enrollment.completedLessonIds, lessonId];
    onUpdateEnrollment({
      ...enrollment,
      completedLessonIds,
      lastLessonId: lessonId,
    });
  };

  const saveLessonNote = () => {
    if (!activeLesson) return;
    if ((enrollment.notes?.[activeLesson.id] || '') === noteDraft) return;
    onUpdateEnrollment({
      ...enrollment,
      notes: {
        ...(enrollment.notes || {}),
        [activeLesson.id]: noteDraft,
      },
      lastLessonId: activeLesson.id,
    });
  };

  const selectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    onUpdateEnrollment({ ...enrollment, lastLessonId: lessonId });
  };

  const handleDownloadResource = (label: string) => {
    if (!activeLesson) return;
    const content = `${course.title}\nLesson: ${activeLesson.title}\nResource: ${label}\n\nKey Takeaways:\n${activeLesson.keyTakeaways.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${course.slug}-${activeLesson.id}.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
        <div className="flex items-center gap-4 min-w-0">
          <button
            onClick={() => setSelectedCourseId(null)}
            className="inline-flex items-center gap-1.5 text-sm text-[#52525B] hover:text-[#18181B] shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Library</span>
          </button>
          <span className="text-[#E4E4E7]" aria-hidden="true">
            /
          </span>
          <h1 className="font-display text-lg sm:text-xl font-semibold text-[#18181B] truncate">
            {course.title}
          </h1>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="text-xs text-[#52525B] tabular-nums">
            {completedCount}/{totalLessons} complete ({progressPct}%)
          </span>
          {progressPct === 100 && (
            <button
              onClick={() => setShowCertificate(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F4C3A] text-white text-xs font-medium hover:bg-[#0A3629] cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-8">
          {activeLesson && (
            <>
              <div className="relative aspect-[16/9] w-full bg-[#18181B] text-white overflow-hidden flex flex-col justify-between p-6 sm:p-10">
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span>
                    Lesson {activeLessonIndex + 1} of {totalLessons}
                  </span>
                  <span className="tabular-nums">{activeLesson.durationMinutes}:00</span>
                </div>

                <div className="max-w-xl">
                  <p className="font-display text-2xl sm:text-3xl leading-snug text-white">
                    {activeLesson.title}
                  </p>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    {activeLesson.summary}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="h-1 w-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-white origin-left transition-transform duration-300"
                      style={{
                        transform: `scaleX(${Math.min(1, elapsedSec / (activeLesson.durationMinutes * 60))})`,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#18181B] text-xs font-semibold hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isPlaying ? 'Pause Lesson' : 'Play Lesson'}</span>
                    </button>
                    <span className="font-mono text-xs text-white/75 tabular-nums">
                      {formatTimer(elapsedSec)} / {String(activeLesson.durationMinutes).padStart(2, '0')}:00
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border cursor-pointer ${
                      isLessonComplete
                        ? 'bg-[#EEF5F2] border-[#0F4C3A] text-[#0F4C3A]'
                        : 'bg-[#0F4C3A] border-[#0F4C3A] text-white hover:bg-[#0A3629]'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{isLessonComplete ? 'Completed' : 'Mark as Complete'}</span>
                  </button>

                  {activeLesson.resourceLabel && (
                    <button
                      onClick={() => handleDownloadResource(activeLesson.resourceLabel!)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{activeLesson.resourceLabel}</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={activeLessonIndex <= 0}
                    onClick={() => selectLesson(flatLessons[activeLessonIndex - 1].id)}
                    className="px-3 py-2 border border-[#E4E4E7] text-xs font-medium text-[#18181B] hover:bg-[#F4F4F5] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    disabled={activeLessonIndex >= flatLessons.length - 1}
                    onClick={() => selectLesson(flatLessons[activeLessonIndex + 1].id)}
                    className="inline-flex items-center gap-1 px-3 py-2 border border-[#E4E4E7] text-xs font-medium text-[#18181B] hover:bg-[#F4F4F5] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-sm font-semibold text-[#18181B]">Key takeaways</h2>
                  <ul className="mt-3 space-y-2.5">
                    {activeLesson.keyTakeaways.map((point) => (
                      <li key={point} className="text-sm text-[#52525B] leading-relaxed flex gap-2.5">
                        <span className="text-[#0F4C3A] shrink-0">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <label htmlFor="lesson-notes" className="block text-sm font-semibold text-[#18181B]">
                    Your notes
                  </label>
                  <textarea
                    id="lesson-notes"
                    rows={5}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    onBlur={saveLessonNote}
                    placeholder="Capture timestamps, questions, or ideas to apply..."
                    className="mt-3 w-full px-3.5 py-2.5 border border-[#E4E4E7] bg-white text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A] resize-y"
                  />
                  <p className="mt-1.5 text-xs text-[#71717A]">
                    Notes save automatically when you leave the field.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="lg:col-span-4 border border-[#E4E4E7] bg-white">
          <div className="px-5 py-4 border-b border-[#E4E4E7]">
            <p className="text-sm font-semibold text-[#18181B]">Course Syllabus</p>
            <div className="mt-2 h-1.5 w-full bg-[#F4F4F5] overflow-hidden">
              <div
                className="h-full bg-[#0F4C3A] origin-left transition-transform duration-300"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>

          <div className="divide-y divide-[#E4E4E7]">
            {course.modules.map((mod, mIdx) => (
              <div key={mod.id} className="p-4">
                <p className="text-xs text-[#71717A] tabular-nums mb-2">
                  Module {String(mIdx + 1).padStart(2, '0')} · {mod.title}
                </p>
                <div className="space-y-1">
                  {mod.lessons.map((lesson) => {
                    const active = activeLesson?.id === lesson.id;
                    const done = enrollment.completedLessonIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => selectLesson(lesson.id)}
                        className={`w-full text-left px-3 py-2.5 flex items-start justify-between gap-3 cursor-pointer ${
                          active ? 'bg-[#EEF5F2] text-[#0F4C3A]' : 'hover:bg-[#F4F4F5] text-[#18181B]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`mt-0.5 w-4 h-4 shrink-0 border flex items-center justify-center ${
                              done
                                ? 'bg-[#0F4C3A] border-[#0F4C3A] text-white'
                                : 'border-[#D4D4D8] bg-white'
                            }`}
                          >
                            {done && <Check className="w-2.5 h-2.5" />}
                          </span>
                          <span className="text-xs font-medium leading-snug">{lesson.title}</span>
                        </div>
                        <span className="text-[11px] text-[#71717A] tabular-nums shrink-0 mt-0.5">
                          {lesson.durationMinutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {showCertificate && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowCertificate(false)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#E4E4E7] p-10 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs text-[#71717A] tracking-wide">Fieldnote · Certificate of Completion</p>
            <h2 className="mt-6 font-display text-3xl font-semibold text-[#18181B]">
              {user?.displayName || 'Fieldnote Student'}
            </h2>
            <p className="mt-4 text-sm text-[#52525B]">
              has successfully completed all lessons in
            </p>
            <p className="mt-2 font-display text-2xl text-[#0F4C3A]">{course.title}</p>
            <p className="mt-6 text-xs text-[#71717A] tabular-nums">
              Instructed by {course.instructor} · Issued{' '}
              {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
              >
                Print Certificate
              </button>
              <button
                onClick={() => setShowCertificate(false)}
                className="px-5 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
