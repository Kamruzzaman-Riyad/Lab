export type CourseCategory = 'Design' | 'Engineering' | 'Product' | 'Marketing';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type AppView = 'home' | 'course' | 'learning' | 'manage';

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  keyTakeaways: string[];
  resourceLabel?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: CourseCategory;
  level: CourseLevel;
  price: number;
  compareAtPrice?: number;
  instructor: string;
  instructorRole: string;
  instructorBio: string;
  durationLabel: string;
  lessonCount: number;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  updatedLabel: string;
  imageUrl?: string;
  specimenCode?: string;
  featured?: boolean;
  published: boolean;
  outcomes: string[];
  modules: CourseModule[];
  createdAt?: string;
}

export interface CartItem {
  courseId: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  price: number;
  imageUrl?: string;
  specimenCode?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  paymentMethod: 'card' | 'transfer';
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: 'Confirmed' | 'Pending Verification';
  createdAt: string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  orderId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  lastLessonId?: string;
  notes?: Record<string, string>;
}

export interface CouponCode {
  code: string;
  percentOff: number;
  label: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string | null;
  provider: string;
}
