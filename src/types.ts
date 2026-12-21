import type { IconName } from './components/icons';

export type SubscriptionState = 'active' | 'expiring' | 'expired';

export type CourseTheme = 'violet' | 'teal' | 'amber' | 'rose' | 'blue';

export interface StudentProfile {
  fullName: string;
  gradeLabel: string;
  studentCode: string;
  initials: string;
}

export interface Subscription {
  state: SubscriptionState;
  planLabel: string;
  totalDays: number;
  daysRemaining: number;
  /** ISO date (yyyy-mm-dd) the current subscription ends on. */
  expiresAt: string;
}

export interface Course {
  id: string;
  title: string;
  subject: string;
  teacherName: string;
  unitsTotal: number;
  lessonsTotal: number;
  lessonsCompleted: number;
  nextLessonTitle: string;
  access: 'subscribed' | 'locked';
  theme: CourseTheme;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  coursesCount: number;
  subscribersCount: number;
}

export interface ExamResult {
  id: string;
  courseTitle: string;
  examTitle: string;
  score: number;
  maxScore: number;
  /** ISO date (yyyy-mm-dd) the exam was submitted. */
  takenAt: string;
}

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: IconName;
}

export interface DashboardData {
  student: StudentProfile;
  subscription: Subscription;
  stats: DashboardStat[];
  continueCourse: Course;
  courses: Course[];
  teachers: Teacher[];
  results: ExamResult[];
}
