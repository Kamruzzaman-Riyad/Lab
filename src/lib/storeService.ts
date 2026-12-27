import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, formatFirestoreError, OperationType } from './firebase';
import { Course, Enrollment, Order, UserProfile } from '../types';
import { SEED_COURSES } from '../data/seedCourses';

const STORAGE_KEYS = {
  courses: 'fieldnote_courses_v1',
  orders: 'fieldnote_orders_v1',
  enrollments: 'fieldnote_enrollments_v1',
  cart: 'fieldnote_cart_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

export function loadLocalCourses(): Course[] {
  const stored = readStorage<Course[]>(STORAGE_KEYS.courses, []);
  if (stored.length > 0) return stored;
  writeStorage(STORAGE_KEYS.courses, SEED_COURSES);
  return SEED_COURSES;
}

export function saveLocalCourses(courses: Course[]): void {
  writeStorage(STORAGE_KEYS.courses, courses);
}

export function loadLocalCart(): string[] {
  return readStorage<string[]>(STORAGE_KEYS.cart, []);
}

export function saveLocalCart(courseIds: string[]): void {
  writeStorage(STORAGE_KEYS.cart, courseIds);
}

export function loadLocalOrders(): Order[] {
  return readStorage<Order[]>(STORAGE_KEYS.orders, []);
}

export function saveLocalOrders(orders: Order[]): void {
  writeStorage(STORAGE_KEYS.orders, orders);
}

export function loadLocalEnrollments(): Enrollment[] {
  return readStorage<Enrollment[]>(STORAGE_KEYS.enrollments, []);
}

export function saveLocalEnrollments(enrollments: Enrollment[]): void {
  writeStorage(STORAGE_KEYS.enrollments, enrollments);
}

export async function fetchCourses(): Promise<{ courses: Course[]; source: 'firestore' | 'local' }> {
  const local = loadLocalCourses();
  try {
    const q = query(collection(db, 'courses'), limit(50));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const remote = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Course, 'id'>) }));
      saveLocalCourses(remote);
      return { courses: remote, source: 'firestore' };
    }
    return { courses: local, source: 'local' };
  } catch (err) {
    console.warn('Courses read fell back to local catalog:', formatFirestoreError(err, OperationType.LIST, 'courses').error);
    return { courses: local, source: 'local' };
  }
}

export async function saveCourseRecord(course: Course): Promise<{ synced: boolean }> {
  const current = loadLocalCourses();
  const next = current.some((c) => c.id === course.id)
    ? current.map((c) => (c.id === course.id ? course : c))
    : [course, ...current];
  saveLocalCourses(next);

  try {
    const payload = { ...course, createdAt: course.createdAt || new Date().toISOString() };
    await setDoc(doc(db, 'courses', course.id), payload);
    return { synced: true };
  } catch (err) {
    console.warn('Course save fell back to local storage:', formatFirestoreError(err, OperationType.WRITE, `courses/${course.id}`).error);
    return { synced: false };
  }
}

export async function deleteCourseRecord(courseId: string): Promise<{ synced: boolean }> {
  const current = loadLocalCourses().filter((c) => c.id !== courseId);
  saveLocalCourses(current);

  try {
    await deleteDoc(doc(db, 'courses', courseId));
    return { synced: true };
  } catch (err) {
    console.warn('Course delete fell back to local storage:', formatFirestoreError(err, OperationType.DELETE, `courses/${courseId}`).error);
    return { synced: false };
  }
}

export async function seedCatalogToFirestore(courses: Course[]): Promise<{ synced: boolean; count: number; error?: string }> {
  try {
    for (const course of courses.slice(0, 10)) {
      await setDoc(doc(db, 'courses', course.id), {
        ...course,
        createdAt: course.createdAt || new Date().toISOString(),
      });
    }
    return { synced: true, count: Math.min(courses.length, 10) };
  } catch (err) {
    const info = formatFirestoreError(err, OperationType.WRITE, 'courses');
    return { synced: false, count: 0, error: info.error };
  }
}

export async function upsertUserProfile(profile: UserProfile): Promise<void> {
  try {
    await setDoc(
      doc(db, 'users', profile.uid),
      {
        uid: profile.uid,
        displayName: profile.displayName,
        email: profile.email,
        photoURL: profile.photoURL || null,
        provider: profile.provider,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('User profile sync skipped:', formatFirestoreError(err, OperationType.WRITE, `users/${profile.uid}`).error);
  }
}

export async function fetchUserOrdersAndEnrollments(
  userId: string
): Promise<{ orders: Order[]; enrollments: Enrollment[] }> {
  const localOrders = loadLocalOrders();
  const localEnrollments = loadLocalEnrollments();

  try {
    const [ordersSnap, enrollSnap] = await Promise.all([
      getDocs(query(collection(db, 'orders'), where('userId', '==', userId), limit(50))),
      getDocs(query(collection(db, 'enrollments'), where('userId', '==', userId), limit(50))),
    ]);

    const remoteOrders = ordersSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Order, 'id'>) }));
    const remoteEnrollments = enrollSnap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Enrollment, 'id'>),
    }));

    const mergedOrdersMap = new Map<string, Order>();
    [...localOrders, ...remoteOrders].forEach((o) => mergedOrdersMap.set(o.id, o));
    const mergedOrders = Array.from(mergedOrdersMap.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );

    const mergedEnrollMap = new Map<string, Enrollment>();
    [...localEnrollments, ...remoteEnrollments].forEach((e) => mergedEnrollMap.set(e.courseId, e));
    const mergedEnrollments = Array.from(mergedEnrollMap.values());

    saveLocalOrders(mergedOrders);
    saveLocalEnrollments(mergedEnrollments);

    return { orders: mergedOrders, enrollments: mergedEnrollments };
  } catch (err) {
    console.warn('Orders/enrollments read fell back to local storage:', formatFirestoreError(err, OperationType.LIST, 'enrollments').error);
    return { orders: localOrders, enrollments: localEnrollments };
  }
}

export async function createOrderAndEnrollments(
  order: Order,
  newEnrollments: Enrollment[]
): Promise<{ synced: boolean }> {
  const orders = [order, ...loadLocalOrders()];
  saveLocalOrders(orders);

  const existingEnrollments = loadLocalEnrollments();
  const enrollMap = new Map<string, Enrollment>();
  existingEnrollments.forEach((e) => enrollMap.set(e.courseId, e));
  newEnrollments.forEach((e) => enrollMap.set(e.courseId, e));
  saveLocalEnrollments(Array.from(enrollMap.values()));

  if (!auth.currentUser) {
    return { synced: false };
  }

  try {
    await setDoc(doc(db, 'orders', order.id), order);
    for (const enrollment of newEnrollments) {
      await setDoc(doc(db, 'enrollments', enrollment.id), enrollment);
    }
    return { synced: true };
  } catch (err) {
    console.warn('Checkout save fell back to local storage:', formatFirestoreError(err, OperationType.CREATE, `orders/${order.id}`).error);
    return { synced: false };
  }
}

export async function updateEnrollmentProgress(
  enrollment: Enrollment
): Promise<{ synced: boolean }> {
  const all = loadLocalEnrollments();
  const next = all.some((e) => e.id === enrollment.id || e.courseId === enrollment.courseId)
    ? all.map((e) => (e.courseId === enrollment.courseId ? enrollment : e))
    : [enrollment, ...all];
  saveLocalEnrollments(next);

  if (!auth.currentUser) {
    return { synced: false };
  }

  try {
    await updateDoc(doc(db, 'enrollments', enrollment.id), {
      completedLessonIds: enrollment.completedLessonIds,
      lastLessonId: enrollment.lastLessonId || null,
      notes: enrollment.notes || {},
    });
    return { synced: true };
  } catch (err) {
    console.warn('Progress update fell back to local storage:', formatFirestoreError(err, OperationType.UPDATE, `enrollments/${enrollment.id}`).error);
    return { synced: false };
  }
}
