import type { Subscription, SubscriptionState } from '../types';
import { describeDays, formatShortDate, toPercent } from '../utils/format';
import { ProgressBar } from './ProgressBar';
import styles from './SubscriptionCard.module.css';

const STATE_COPY: Record<SubscriptionState, string> = {
  active: 'اشتراك نشط',
  expiring: 'بينتهي قريب',
  expired: 'منتهي',
};

interface SubscriptionCardProps {
  subscription: Subscription;
  studentCode: string;
}

export function SubscriptionCard({ subscription, studentCode }: SubscriptionCardProps) {
  const { state, planLabel, totalDays, daysRemaining, expiresAt } = subscription;
  const usedPercent = toPercent(totalDays - daysRemaining, totalDays);

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <span className={styles.pill} data-state={state}>
          {STATE_COPY[state]}
        </span>
        <span className={styles.plan}>{planLabel}</span>
      </div>

      <h2 className={styles.title}>
        {state === 'expired' ? 'اشتراكك خلص' : `باقي ${describeDays(daysRemaining)}`}
      </h2>

      <p className={styles.hint}>
        {state === 'expired'
          ? `الاشتراك انتهى في ${formatShortDate(expiresAt)}. جدده عشان ترجع تكمل الدروس.`
          : `الاشتراك بينتهي في ${formatShortDate(expiresAt)} — جدده بدري عشان الدروس متتوقفش.`}
      </p>

      <ProgressBar
        value={usedPercent}
        label={`استهلكت ${usedPercent}% من مدة الاشتراك`}
        tone={state === 'expiring' ? 'warn' : 'accent'}
      />

      <div className={styles.progressRow}>
        <span>{usedPercent}% مستهلك</span>
        <span>كود الطالب: {studentCode}</span>
      </div>

      <button type="button" className={styles.cta}>
        {state === 'expired' ? 'جدّد الاشتراك' : 'جدّد بدري'}
      </button>
    </article>
  );
}
