// ============================================================
// APLIKASI ZIS — pagination.types.ts (src/types/pagination.types.ts)
// ============================================================

export interface PaginationMeta {
  total: number;
  from: number | null;
  to: number | null;
  perPage: number;
  currentPage: number;
  lastPage: number;
}