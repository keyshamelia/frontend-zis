// ============================================================
// APLIKASI ZIS — useMembers.ts (src/hooks/useMembers.ts)
// Mengelola state pagination, search, loading, dan error MemberPage
// ============================================================

import { useCallback, useEffect, useState } from 'react';
import type { Member } from '../types/member.types';
import type { PaginationMeta } from '../types/pagination.types';
import { getMembers } from '../services/member.service';
import { useDebounce } from './useDebounce';

interface UseMembersResult {
  members: Member[];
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

export function useMembers(): UseMembersResult {
  const [members, setMembers] = useState<Member[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>(DEFAULT_META);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPageState] = useState<number>(50);
  const [search, setSearchState] = useState<string>('');
  const [reloadToken, setReloadToken] = useState<number>(0);

  // Search di-debounce 400ms biar gak nembak API tiap ketikan huruf
  const debouncedSearch = useDebounce(search, 400);

  const setPerPage = useCallback((next: number) => {
    setPerPageState(next);
    setPage(1); // balik ke halaman 1 tiap ganti jumlah data per halaman
  }, []);

  const setSearch = useCallback((next: string) => {
    setSearchState(next);
    setPage(1); // balik ke halaman 1 tiap kali cari sesuatu yang baru
  }, []);

  const refetch = useCallback(() => {
    setReloadToken((t) => t + 1);
  }, []);

  useEffect(() => {
    let isCancelled = false;
    setLoading(true);
    setError(null);

    getMembers({ page, perPage, search: debouncedSearch })
      .then((result) => {
        if (isCancelled) return;
        setMembers(result.members);
        setMeta(result.meta);
      })
      .catch((err: unknown) => {
        if (isCancelled) return;
        const message = err instanceof Error ? err.message : 'Gagal memuat data member.';
        setError(message);
        setMembers([]);
      })
      .finally(() => {
        if (!isCancelled) setLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [page, perPage, debouncedSearch, reloadToken]);

  return {
    members,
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




// import { useState, useEffect } from 'react';
// import type { Member } from '../types/member.types';

// // INI DATA DUMMY 100 BIJI BIAR PAGINATION LO KELIATAN
// const dummyData: Member[] = Array.from({ length: 100 }, (_, i) => ({
//   id: `${i + 1}`,
//   noMember: `#MB-${String(i + 1).padStart(3, '0')}`,
//   nama: `User Test ${i + 1}`,
//   telepon: `031-5551234`,
//   hp: `0812-3456-7890`,
//   instansi: `Instansi ${i + 1}`,
//   alamatRumah: `Jl. Mulyosari No. ${i + 1}`,
//   email: `member${i + 1}@mail.com`,
//   alamatPengambilan: `Jl. Masjid Al-Akbar Timur No.1`,
//   cabang: 'Surabaya Pusat',
// }));

// export function useMembers() {
//   // KITA PAKE DATA DUMMY DULU YA, GAK USAH FETCHING DULU
//   const [members] = useState<Member[]>(dummyData);
//   const [loading] = useState<boolean>(false);
//   const [error] = useState<string | null>(null);

//   return { members, loading, error };
// }



// ============================================================
// APLIKASI ZIS — useMembers.ts (REFACTORED)
// ============================================================

// import { useEffect, useState } from 'react';
// import type { Member } from '../types/member.types';
// import { getMembers } from '../services/member.service';

// export function useMembers() {
//   const [members, setMembers] = useState<Member[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let isMounted = true; // BIAR GAK UPDATE STATE KALAU KOMPONEN UDAH DI-UNMOUNT

//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const data = await getMembers();
//         if (isMounted) {
//           setMembers(data);
//           setError(null);
//         }
//       } catch (err) {
//         if (isMounted) {
//           setError('Gagal Ambil Data Member, Cek Backend atau Jaringan');
//         }
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     };

//     fetchData();

//     return () => { isMounted = false; };
//   }, []);

//   return { members, loading, error };
// }




// // ============================================================
// // APLIKASI ZIS — useMembers.ts  (src/hooks/useMembers.ts)
// // ============================================================

// import { useEffect, useState } from 'react';
// import type { Member } from '../types/member.types';
// import { getMembers } from '../services/member.service';

// export function useMembers() {
//   const [members, setMembers] = useState<Member[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   useEffect(() => {
//     getMembers().then((data) => {
//       setMembers(data);
//       setLoading(false);
//     });
//   }, []);

//   return { members, loading };
// }