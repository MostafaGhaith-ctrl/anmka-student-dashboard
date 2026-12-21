import styles from './ProgressBar.module.css';

export type ProgressTone = 'accent' | 'ok' | 'warn' | 'muted';

interface ProgressBarProps {
  value: number;
  label: string;
  tone?: ProgressTone;
}

export function ProgressBar({ value, label, tone = 'accent' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      className={`${styles.track} ${styles[tone]}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span className={styles.fill} style={{ width: `${clamped}%` }} />
    </div>
  );
}
