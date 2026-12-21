import { NAV_ITEMS } from '../navigation';
import { Icon } from './icons';
import styles from './BottomNav.module.css';

interface BottomNavProps {
  activeSection: string;
}

export function BottomNav({ activeSection }: BottomNavProps) {
  return (
    <nav className={styles.nav} aria-label="التنقل السريع">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={styles.link}
          aria-current={activeSection === item.id ? 'page' : undefined}
        >
          <Icon name={item.icon} size={20} />
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
