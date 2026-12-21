import type { DashboardStat } from '../types';
import { Icon } from './icons';
import styles from './StatCard.module.css';

interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.label}>{stat.label}</span>
        <span className={styles.icon} aria-hidden="true">
          <Icon name={stat.icon} size={16} />
        </span>
      </div>
      <p className={styles.value}>{stat.value}</p>
      <p className={styles.hint}>{stat.hint}</p>
    </article>
  );
}
