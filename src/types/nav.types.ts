// ============================================================
// APLIKASI ZIS — nav.types.ts  (src/types/nav.types.ts)
// ============================================================

import type { LucideIcon } from 'lucide-react';

export interface NavChildItem {
  label: string;
  path: string;
  active?: boolean;
}

export interface NavItem {
  label: string;
  icon: LucideIcon;
  path?: string;
  children?: NavChildItem[];
  defaultOpen?: boolean;
}