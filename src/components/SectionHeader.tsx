import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  headingId: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeader({
  headingId,
  title,
  subtitle,
  actionLabel,
  actionHref,
}: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <div>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
      {actionLabel && actionHref ? (
        <a className={styles.action} href={actionHref}>
          {actionLabel}
        </a>
      ) : null}
    </div>
  );
}
