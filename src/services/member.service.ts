// ============================================================
// APLIKASI ZIS — member.service.ts (src/services/member.service.ts)
// Service layer: satu-satunya tempat yang boleh manggil endpoint /members
// ============================================================

import api from './api.ts';
import type {
  Member,
  MemberApiPayload,
  MemberFormValues,
  GetMembersParams,
} from '../types/member.types';
import type { PaginationMeta } from '../types/pagination.types';

// -------------------- Mapper: backend (snake_case) -> frontend (camelCase) --------------------
function toMember(raw: MemberApiPayload): Member {
  return {
    id: raw.id,
    noMember: raw.no_member,
    nama: raw.nama,
    telepon: raw.telepon,
    hp: raw.hp,
    instansi: raw.instansi,
    alamatRumah: raw.alamat_rumah,
    email: raw.email,
    alamatPengambilan: raw.alamat_pengambilan,
    cabang: raw.cabang,
  };
}

// -------------------- Mapper: frontend (camelCase) -> backend (snake_case) --------------------
function toApiPayload(values: MemberFormValues): Record<string, string | null> {
  return {
    no_member: values.noMember,
    nama: values.nama,
    telepon: values.telepon || null,
    hp: values.hp || null,
    instansi: values.instansi || null,
    alamat_rumah: values.alamatRumah || null,
    email: values.email || null,
    alamat_pengambilan: values.alamatPengambilan || null,
    cabang: values.cabang || null,
  };
}

// Bentuk response index() persis seperti MemberController->index()
interface RawIndexResponse {
  status: string;
  message: string;
  meta: {
    total: number;
    from: number | null;
    to: number | null;
    per_page: number;
    current_page: number;
    last_page: number;
  };
  data: MemberApiPayload[];
}

interface RawSingleResponse {
  status: string;
  message: string;
  data: MemberApiPayload;
}

interface LaravelErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

// Ambil pesan error yang enak dibaca dari response Laravel (422 / 500 / dsb)
function extractErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const response = (error as { response?: { data?: LaravelErrorResponse } }).response;
    const data = response?.data;

    if (data?.errors) {
      const firstError = Object.values(data.errors)[0]?.[0];
      if (firstError) return firstError;
    }
    if (data?.message) return data.message;
  }
  if (error instanceof Error) return error.message;
  return fallback;
}

export interface MembersResult {
  members: Member[];
  meta: PaginationMeta;
}

/**
 * GET /members?search=&per_page=&page=
 * Server-side pagination + search — TIDAK PERNAH narik seluruh data.
 */
export const getMembers = async (params: GetMembersParams): Promise<MembersResult> => {
  try {
    const { data } = await api.get<RawIndexResponse>('/members', {
      params: {
        page: params.page,
        per_page: params.perPage,
        search: params.search || undefined,
      },
    });

    return {
      members: data.data.map(toMember),
      meta: {
        total: data.meta.total,
        from: data.meta.from,
        to: data.meta.to,
        perPage: data.meta.per_page,
        currentPage: data.meta.current_page,
        lastPage: data.meta.last_page,
      },
    };
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal mengambil data member dari server'));
  }
};

/** POST /members */
export const createMember = async (values: MemberFormValues): Promise<Member> => {
  try {
    const { data } = await api.post<RawSingleResponse>('/members', toApiPayload(values));
    return toMember(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menambahkan member baru'));
  }
};

/** PUT /members/{id} */
export const updateMember = async (id: number, values: MemberFormValues): Promise<Member> => {
  try {
    const { data } = await api.put<RawSingleResponse>(`/members/${id}`, toApiPayload(values));
    return toMember(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal memperbarui data member'));
  }
};

/** DELETE /members/{id} */
export const deleteMember = async (id: number): Promise<void> => {
  try {
    await api.delete(`/members/${id}`);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menghapus data member'));
  }
};




// INI DUMMY 
// // ============================================================
// // APLIKASI ZIS — member.service.ts (REFACTORED)
// // ============================================================

// import api from './srcServicesApi';
// import type { Member } from '../types/member.types';

// export const getMembers = async (): Promise<Member[]> => {
//   try {
//     const { data } = await api.get<Member[]>('/members');
//     return data;
//   } catch (error) {
//     console.error('ERROR FETCHING MEMBERS:', error);
//     // DI SINI BISA TAMBAHIN LOGIKA ERROR HANDLING LAIN
//     throw new Error('FAILED TO FETCH MEMBERS');
//   }
// };

// ============================================================
// APLIKASI ZIS — member.service.ts  (src/services/member.service.ts)
// ============================================================

// import type { Member } from '../types/member.types';

// export const dummyMembers: Member[] = [
//   {
//     id: '1',
//     noMember: '#MB-001',
//     nama: 'H. Ahmad Fauzi',
//     telepon: '031-5551234',
//     hp: '0812-3456-7890',
//     instansi: 'Masjid Al-Akbar Surabaya',
//     alamatRumah: 'Jl. Mulyosari No. 22, Surabaya',
//     email: 'ahmad.fauzi@mail.com',
//     alamatPengambilan: 'Jl. Masjid Al-Akbar Timur No.1',
//     cabang: 'Surabaya Pusat',
//   },
//   {
//     id: '2',
//     noMember: '#MB-002',
//     nama: 'Siti Maryam',
//     telepon: '031-5559876',
//     hp: '0813-9988-7766',
//     instansi: 'Sekolah Islam Al-Azhar 13',
//     alamatRumah: 'Jl. Pakuwon Indah, Lontar, Surabaya',
//     email: 'siti.maryam@mail.com',
//     alamatPengambilan: 'Jl. Pakuwon Indah No.5',
//     cabang: 'Surabaya Barat',
//   },
//   {
// id: '3',
// noMember: '#mb-003',
// nama: 'Dewantara Saputra',
// telepon: '031-5551122',
// hp: '0812-9988-1122',
// instansi: 'kantor pos surabaya',
// alamatRumah: 'jl. darmo permai no. 10, surabaya',
// email: 'dewantara.s@mail.com',
// alamatPengambilan: 'jl. darmo no. 1',
// cabang: 'surabaya pusat',
// },
// {
// id: '4',
// noMember: '#mb-004',
// nama: 'Keysha Amelia',
// telepon: '031-5553344',
// hp: '0813-1122-3344',
// instansi: 'universitas airlangga',
// alamatRumah: 'jl. dharmahusada no. 55, surabaya',
// email: 'keysha.a@mail.com',
// alamatPengambilan: 'jl. dharmahusada no. 5',
// cabang: 'surabaya timur',
// },
// {
// id: '5',
// noMember: '#mb-005',
// nama: 'Didan Arya',
// telepon: '031-5555566',
// hp: '0852-5566-7788',
// instansi: 'rsud dr. soetomo',
// alamatRumah: 'jl. kertajaya no. 88, surabaya',
// email: 'didan.a@mail.com',
// alamatPengambilan: 'jl. kertajaya no. 8',
// cabang: 'surabaya timur',
// },
// {
// id: '6',
// noMember: '#mb-006',
// nama: 'Leroy Adam',
// telepon: '031-5557788',
// hp: '0812-6677-8899',
// instansi: 'sma negeri 5 surabaya',
// alamatRumah: 'jl. ngagel no. 12, surabaya',
// email: 'leroy.a@mail.com',
// alamatPengambilan: 'jl. ngagel no. 1',
// cabang: 'surabaya pusat',
// },
// {
// id: '7',
// noMember: '#mb-007',
// nama: 'Agnes Jelta',
// telepon: '031-5559900',
// hp: '0813-7788-9900',
// instansi: 'pemkot surabaya',
// alamatRumah: 'jl. walikota mustajab no. 1, surabaya',
// email: 'agnes.j@mail.com',
// alamatPengambilan: 'jl. walikota mustajab no. 1',
// cabang: 'surabaya pusat',
// },
// ];

// export async function getMembers(): Promise<Member[]> {
//   return Promise.resolve(dummyMembers);
// }