import type { Teacher } from '../types';
import { initialsFromName } from '../utils/format';
import styles from './TeacherCard.module.css';

interface TeacherCardProps {
  teacher: Teacher;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.avatar} aria-hidden="true">
        {initialsFromName(teacher.name)}
      </span>
      <div>
        <p className={styles.name}>{teacher.name}</p>
        <p className={styles.subject}>{teacher.subject}</p>
        <p className={styles.meta}>
          {teacher.coursesCount} كورسات · {teacher.subscribersCount} طالب
        </p>
      </div>
    </article>
  );
}
