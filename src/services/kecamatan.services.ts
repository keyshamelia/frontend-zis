// ============================================================
// APLIKASI ZIS — kecamatan.services.ts (src/services/kecamatan.services.ts)
// ============================================================

import api from './api';
import type {
  Kecamatan,
  KecamatanApiPayload,
  KecamatanFormValues,
  GetKecamatanParams,
  KecamatanResponse,
} from '../types/kecamatan.types';
import type { PaginationMeta } from '../types/pagination.types';

function toKecamatan(raw: KecamatanApiPayload): Kecamatan {
  return {
    id: raw.id,
    nama: raw.nama,
  };
}

function toApiPayload(values: KecamatanFormValues): Record<string, string> {
  return {
    nama: values.nama,
  };
}

interface RawSingleResponse {
  status: string;
  message: string;
  data: KecamatanApiPayload;
}

interface LaravelErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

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

export interface KecamatanResult {
  kecamatans: Kecamatan[];
  meta: PaginationMeta;
}

/** GET /kecamatans?search=&per_page=&page= */
export const getKecamatan = async (params: GetKecamatanParams): Promise<KecamatanResult> => {
  try {
    const { data } = await api.get<KecamatanResponse>('/kecamatans', {
      params: {
        page: params.page,
        per_page: params.perPage,
        search: params.search || undefined,
      },
    });

    return {
      kecamatans: data.data.map(toKecamatan),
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
    throw new Error(extractErrorMessage(error, 'Gagal mengambil data kecamatan dari server'));
  }
};

/** POST /kecamatans */
export const createKecamatan = async (values: KecamatanFormValues): Promise<Kecamatan> => {
  try {
    const { data } = await api.post<RawSingleResponse>('/kecamatans', toApiPayload(values));
    return toKecamatan(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menambahkan kecamatan baru'));
  }
};

/** PUT /kecamatans/{id} */
export const updateKecamatan = async (
  id: number,
  values: KecamatanFormValues
): Promise<Kecamatan> => {
  try {
    const { data } = await api.put<RawSingleResponse>(`/kecamatans/${id}`, toApiPayload(values));
    return toKecamatan(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal memperbarui data kecamatan'));
  }
};

/** DELETE /kecamatans/{id} */
export const deleteKecamatan = async (id: number): Promise<void> => {
  try {
    await api.delete(`/kecamatans/${id}`);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menghapus data kecamatan'));
  }
};