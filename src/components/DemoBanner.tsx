import { Icon } from './icons';
import styles from './DemoBanner.module.css';

export function DemoBanner() {
  return (
    <div className={styles.banner} role="note">
      <span className={styles.icon} aria-hidden="true">
        <Icon name="spark" size={15} />
      </span>
      <p>
        <strong>نسخة تجريبية.</strong> كل الأسماء والدرجات والتواريخ في الشاشة دي وهمية، معمولة
        لعرض الواجهة والكود بس.
      </p>
    </div>
  );
}
