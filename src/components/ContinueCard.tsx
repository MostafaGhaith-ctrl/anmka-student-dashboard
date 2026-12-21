import type { Course } from '../types';
import { toPercent } from '../utils/format';
import { Icon } from './icons';
import { ProgressBar } from './ProgressBar';
import styles from './ContinueCard.module.css';

interface ContinueCardProps {
  course: Course;
}

export function ContinueCard({ course }: ContinueCardProps) {
  const percent = toPercent(course.lessonsCompleted, course.lessonsTotal);

  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <span className={styles.coverLabel}>كمّل من حيث وقفت</span>
        <p className={styles.coverTitle}>{course.subject}</p>
        <p className={styles.coverMeta}>
          {course.unitsTotal} وحدات · {course.lessonsTotal} دروس
        </p>
      </div>

      <div className={styles.body}>
        <p className={styles.kicker}>الدرس الجاي</p>
        <h2 className={styles.title}>{course.nextLessonTitle}</h2>
        <p className={styles.next}>{course.title}</p>

        <div className={styles.actions}>
          <button type="button" className={styles.play}>
            <Icon name="play" size={15} />
            كمّل الدرس
          </button>
          <div className={styles.progressWrap}>
            <div className={styles.progressLabel}>
              <span>تقدّمك في الكورس</span>
              <span>
                {course.lessonsCompleted} / {course.lessonsTotal} دروس
              </span>
            </div>
            <ProgressBar value={percent} label={`تقدّمك في ${course.title}`} />
          </div>
        </div>
      </div>
    </article>
  );
}
