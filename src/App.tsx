import { BottomNav } from './components/BottomNav';
import { ContinueCard } from './components/ContinueCard';
import { CourseCard } from './components/CourseCard';
import { DemoBanner } from './components/DemoBanner';
import { ResultsTable } from './components/ResultsTable';
import { SectionHeader } from './components/SectionHeader';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { SubscriptionCard } from './components/SubscriptionCard';
import { TeacherCard } from './components/TeacherCard';
import { TopBar } from './components/TopBar';
import { dashboardData } from './data/mockData';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_ITEMS } from './navigation';
import styles from './App.module.css';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/** Frozen demo clock so the mock dates stay consistent with the mock data. */
const DEMO_TODAY = '2026-12-22';
const UNREAD_NOTIFICATIONS = 3;

export default function App() {
  const { student, subscription, stats, continueCourse, courses, teachers, results } = dashboardData;
  const activeSection = useActiveSection(SECTION_IDS);

  const subscribedCourses = courses.filter((course) => course.access === 'subscribed');
  const lockedCourses = courses.filter((course) => course.access === 'locked');

  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href="#main">
        تخطَّ إلى المحتوى
      </a>

      <Sidebar activeSection={activeSection} student={student} subscription={subscription} />

      <main id="main" className={styles.main}>
        <TopBar
          name={student.fullName}
          initials={student.initials}
          gradeLabel={student.gradeLabel}
          today={DEMO_TODAY}
          unreadNotifications={UNREAD_NOTIFICATIONS}
        />

        <DemoBanner />

        <section id="overview" className={styles.section} aria-labelledby="overview-title">
          <h2 id="overview-title" className="sr-only">
            نظرة عامة
          </h2>
          <div className={styles.overview}>
            <SubscriptionCard subscription={subscription} studentCode={student.studentCode} />
            <div className={styles.statsGrid}>
              {stats.map((stat) => (
                <StatCard key={stat.id} stat={stat} />
              ))}
            </div>
          </div>
          <ContinueCard course={continueCourse} />
        </section>

        <section id="courses" className={styles.section} aria-labelledby="courses-title">
          <SectionHeader
            headingId="courses-title"
            title="كورساتي"
            subtitle={`${subscribedCourses.length} كورسات مفتوحة، و${lockedCourses.length} محتاجين اشتراك`}
            actionLabel="كل الكورسات"
            actionHref="#courses"
          />
          <div className={styles.coursesGrid}>
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>

        <section id="teachers" className={styles.section} aria-labelledby="teachers-title">
          <SectionHeader
            headingId="teachers-title"
            title="المدرسين"
            subtitle="المدرسين اللي بتذاكر معاهم على المنصة"
            actionLabel="كل المدرسين"
            actionHref="#teachers"
          />
          <div className={styles.teachersGrid}>
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.id} teacher={teacher} />
            ))}
          </div>
        </section>

        <section id="results" className={styles.section} aria-labelledby="results-title">
          <SectionHeader
            headingId="results-title"
            title="آخر النتائج"
            subtitle="درجاتك في آخر امتحانات خلصتها"
          />
          <ResultsTable results={results} />
        </section>

        <footer className={styles.footer}>
          <p>
            الواجهة دي إعادة بناء بـ React وTypeScript لشاشة من منصة تعليمية عربية. كل الأسماء
            والأرقام هنا تجريبية، والمشروع مشروع بورتفوليو ومش تابع للمنصة الأصلية.
          </p>
        </footer>
      </main>

      <BottomNav activeSection={activeSection} />
    </div>
  );
}
