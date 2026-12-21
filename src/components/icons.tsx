import type { ReactElement, SVGProps } from 'react';

export type IconName =
  | 'home'
  | 'book'
  | 'users'
  | 'chart'
  | 'bell'
  | 'clock'
  | 'play'
  | 'lock'
  | 'flame'
  | 'check'
  | 'spark';

const PATHS: Record<IconName, ReactElement> = {
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6 10v9h12v-9" />
      <path d="M10 19v-5h4v5" />
    </>
  ),
  book: (
    <>
      <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5z" />
      <path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v2H6.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6.5a3 3 0 0 1 0 5.8" />
      <path d="M17.5 19a5.4 5.4 0 0 0-2-4.2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19h16" />
      <path d="M7 19V11" />
      <path d="M12 19V6" />
      <path d="M17 19v-5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9.5a6 6 0 0 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13.5 6 9.5z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l3 1.8" />
    </>
  ),
  play: <path d="M9 6.5 18 12l-9 5.5z" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3.5s5 4.2 5 8.5a5 5 0 0 1-10 0c0-1.9 1-3.4 1-3.4S9 11 10.5 11c1.6 0 1.5-4.2 1.5-7.5z" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  spark: (
    <>
      <path d="M12 4v4" />
      <path d="M12 16v4" />
      <path d="M4 12h4" />
      <path d="M16 12h4" />
      <path d="m6.5 6.5 2.5 2.5" />
      <path d="m15 15 2.5 2.5" />
    </>
  ),
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
