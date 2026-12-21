import type { Course } from '../types';
import { toPercent } from '../utils/format';
import { Icon } from './icons';
import { ProgressBar } from './ProgressBar';
import styles from './CourseCard.module.css';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const isLocked = course.access === 'locked';
  const percent = toPercent(course.lessonsCompleted, course.lessonsTotal);

  return (
    <article className={styles.card}>
      <div className={styles.cover} data-theme={course.theme}>
        <span className={styles.subject}>{course.subject}</span>
        {isLocked ? (
          <span className={styles.lock}>
            <Icon name="lock" size={13} />
            محتاج اشتراك
          </span>
        ) : (
          <span className={styles.percent}>{percent}%</span>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.meta}>
          {course.teacherName} · {course.unitsTotal} وحدات · {course.lessonsTotal} درس
        </p>

        <ProgressBar
          value={percent}
          label={`تقدّمك في ${course.title}`}
          tone={isLocked ? 'muted' : 'accent'}
        />

        <div className={styles.footer}>
          <span>
            {course.lessonsCompleted} من {course.lessonsTotal} دروس
          </span>
          <span className={styles.next}>
            {isLocked ? 'مقفول لحد ما تشترك' : `التالي: ${course.nextLessonTitle}`}
          </span>
        </div>
      </div>
    </article>
  );
}
