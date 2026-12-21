import { formatArabicDate } from '../utils/format';
import { Icon } from './icons';
import styles from './TopBar.module.css';

interface TopBarProps {
  name: string;
  initials: string;
  gradeLabel: string;
  today: string;
  unreadNotifications: number;
}

export function TopBar({ name, initials, gradeLabel, today, unreadNotifications }: TopBarProps) {
  const bellLabel =
    unreadNotifications > 0
      ? `الإشعارات، عندك ${unreadNotifications} إشعارات جديدة`
      : 'الإشعارات';

  return (
    <header className={styles.topbar}>
      <div>
        <p className={styles.date}>{formatArabicDate(today)}</p>
        <h1 className={styles.greeting}>أهلًا بيك، {name}</h1>
        <p className={styles.grade}>{gradeLabel}</p>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.bell} aria-label={bellLabel}>
          <Icon name="bell" size={19} />
          {unreadNotifications > 0 ? (
            <span className={styles.badge} aria-hidden="true">
              {unreadNotifications}
            </span>
          ) : null}
        </button>
        <span className={styles.avatar} aria-hidden="true">
          {initials}
        </span>
      </div>
    </header>
  );
}
