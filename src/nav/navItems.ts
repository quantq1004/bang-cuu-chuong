import {
  Home,
  Table2,
  Eye,
  PencilLine,
  Gamepad2,
  Trophy,
  Medal,
  type LucideIcon,
} from 'lucide-react';
import type { PageId } from '@/nav/NavContext';

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  color: string; // tailwind gradient classes
  ring: string; // active ring/border color
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Trang chủ', shortLabel: 'Trang chủ', icon: Home, color: 'from-sky-400 to-sky-500', ring: 'ring-sky-400' },
  { id: 'tables', label: 'Học bảng nhân', shortLabel: 'Bảng nhân', icon: Table2, color: 'from-sunshine-400 to-sunshine-500', ring: 'ring-sunshine-400' },
  { id: 'visual', label: 'Học bằng hình', shortLabel: 'Học bằng hình', icon: Eye, color: 'from-leaf-400 to-leaf-500', ring: 'ring-leaf-400' },
  { id: 'practice', label: 'Luyện tập', shortLabel: 'Luyện tập', icon: PencilLine, color: 'from-tangerine-400 to-tangerine-500', ring: 'ring-tangerine-400' },
  { id: 'games', label: 'Trò chơi nhỏ', shortLabel: 'Trò chơi', icon: Gamepad2, color: 'from-berry-400 to-berry-500', ring: 'ring-berry-400' },
  { id: 'challenges', label: 'Thử thách', shortLabel: 'Thử thách', icon: Trophy, color: 'from-sunshine-500 to-tangerine-500', ring: 'ring-sunshine-500' },
  { id: 'achievements', label: 'Thành tích', shortLabel: 'Thành tích', icon: Medal, color: 'from-leaf-500 to-sky-500', ring: 'ring-leaf-500' },
];

export const NAV_MAP: Record<PageId, NavItem> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.id, item]),
) as Record<PageId, NavItem>;
