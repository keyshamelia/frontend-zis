// ============================================================
// APLIKASI ZIS — useKecamatan.ts (src/hooks/useKecamatan.ts)
// ============================================================

import { useCallback, useEffect, useState } from 'react';
import type { Kecamatan } from '../types/kecamatan.types';
import type { PaginationMeta } from '../types/pagination.types';
import { getKecamatan } from '../services/kecamatan.services';
import { useDebounce } from './useDebounce';

interface UseKecamatanResult {
  kecamatans: Kecamatan[];
  meta: PaginationMeta;
  loading: boolean;
  error: string | null;
  page: number;
  perPage: number;
  search: string;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setSearch: (search: string) => void;
  refetch: () => void;
}

const DEFAULT_META: PaginationMeta = {
  total: 0,
  from: null,
  to: null,
  perPage: 50,
  currentPage: 1,
  lastPage: 1,
};

export function useKecamatan(): UseKecamatanResult {
  const [kecamatans, setKecamatans] = useState<Kecamatan[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(DEFAULT_META);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPageState] = useState<number>(50);
  const [search, setSearchState] = useState<string>('');
  const [reloadToken, setReloadToken] = useState<number>(0);

  const debouncedSearch = useDebounce(search, 400);

  const setPerPage = useCallback((next: number) => {
    setPerPageState(next);
    setPage(1);
  }, []);

  const setSearch = useCallback((next: string) => {
    setSearchState(next);
    setPage(1);
  }, []);

  const refetch = useCallback(() => {
    setReloadToken((t) => t + 1);
  }, []);

  useEffect(() => {
    let isCancelled = false;
    setLoading(true);
    setError(null);

    getKecamatan({ page, perPage, search: debouncedSearch })
      .then((result) => {
        if (isCancelled) return;
        setKecamatans(result.kecamatans);
        setMeta(result.meta);
      })
      .catch((err: unknown) => {
        if (isCancelled) return;
        const message = err instanceof Error ? err.message : 'Gagal memuat data kecamatan.';
        setError(message);
        setKecamatans([]);
      })
      .finally(() => {
        if (!isCancelled) setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [page, perPage, debouncedSearch, reloadToken]);

  return {
    kecamatans,
    meta,
    loading,
    error,
    page,
    perPage,
    search,
    setPage,
    setPerPage,
    setSearch,
    refetch,
  };
}