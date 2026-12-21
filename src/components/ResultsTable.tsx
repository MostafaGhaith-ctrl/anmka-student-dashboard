import type { ExamResult } from '../types';
import { formatShortDate, scoreTone, toPercent } from '../utils/format';
import styles from './ResultsTable.module.css';

interface ResultsTableProps {
  results: ExamResult[];
}

export function ResultsTable({ results }: ResultsTableProps) {
  if (results.length === 0) {
    return <p className={styles.empty}>لسه مفيش امتحانات خلصتها.</p>;
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className="sr-only">آخر نتائجك في الامتحانات</caption>
        <thead>
          <tr>
            <th scope="col">الامتحان</th>
            <th scope="col">الكورس</th>
            <th scope="col">الدرجة</th>
            <th scope="col">التاريخ</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => {
            const percent = toPercent(result.score, result.maxScore);
            return (
              <tr key={result.id}>
                <th scope="row" data-label="الامتحان">
                  {result.examTitle}
                </th>
                <td data-label="الكورس">{result.courseTitle}</td>
                <td data-label="الدرجة">
                  <span className={styles.score} data-tone={scoreTone(result.score, result.maxScore)}>
                    {result.score} / {result.maxScore}
                    <span className={styles.percent}>{percent}%</span>
                  </span>
                </td>
                <td data-label="التاريخ">{formatShortDate(result.takenAt)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
