import type { IconName } from './components/icons';

export type NavKey = 'overview' | 'courses' | 'teachers' | 'results';

export interface NavItem {
  id: NavKey;
  label: string;
  icon: IconName;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'overview', label: 'الرئيسية', icon: 'home' },
  { id: 'courses', label: 'كورساتي', icon: 'book' },
  { id: 'teachers', label: 'المدرسين', icon: 'users' },
  { id: 'results', label: 'النتائج', icon: 'chart' },
];
