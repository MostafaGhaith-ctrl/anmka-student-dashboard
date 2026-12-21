import { NAV_ITEMS } from '../navigation';
import type { StudentProfile, Subscription } from '../types';
import { describeDays } from '../utils/format';
import { Icon } from './icons';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeSection: string;
  student: StudentProfile;
  subscription: Subscription;
}

export function Sidebar({ activeSection, student, subscription }: SidebarProps) {
  return (
    <aside className={styles.sidebar} aria-label="الشريط الجانبي">
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">
          م
        </span>
        <div>
          <p className={styles.brandName}>منصتي التعليمية</p>
          <p className={styles.brandHint}>إعادة بناء بـ React</p>
        </div>
      </div>

      <nav className={styles.nav} aria-label="التنقل الرئيسي">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.link}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.studentCard}>
        <span className={styles.avatar} aria-hidden="true">
          {student.initials}
        </span>
        <div className={styles.studentText}>
          <p className={styles.name}>{student.fullName}</p>
          <p className={styles.meta}>{student.gradeLabel}</p>
        </div>
      </div>

      <p className={styles.note}>
        {subscription.state === 'expired'
          ? 'اشتراكك منتهي — جدد من الصفحة الرئيسية.'
          : `باقي ${describeDays(subscription.daysRemaining)} على انتهاء الاشتراك.`}
      </p>
    </aside>
  );
}
