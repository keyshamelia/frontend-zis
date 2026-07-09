// ============================================================
// APLIKASI ZIS — instansi.service.ts (src/services/instansi.service.ts)
// ============================================================

import api from './api';
import type {
  Instansi,
  InstansiApiPayload,
  InstansiFormValues,
  GetInstansiParams,
} from '../types/instansi.types';
import type { PaginationMeta } from '../types/pagination.types';

function toInstansi(raw: InstansiApiPayload): Instansi {
  return {
    id: raw.id,
    nama: raw.nama,
    alamat: raw.alamat,
    koordinator: raw.koordinator,
  };
}

function toApiPayload(values: InstansiFormValues): Record<string, string | null> {
  return {
    nama: values.nama,
    alamat: values.alamat || null,
    koordinator: values.koordinator || null,
  };
}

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
  data: InstansiApiPayload[];
}

interface RawSingleResponse {
  status: string;
  message: string;
  data: InstansiApiPayload;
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

export interface InstansiResult {
  instansis: Instansi[];
  meta: PaginationMeta;
}

/** GET /instansis?search=&per_page=&page= */
export const getInstansis = async (params: GetInstansiParams): Promise<InstansiResult> => {
  try {
    const { data } = await api.get<RawIndexResponse>('/instansis', {
      params: {
        page: params.page,
        per_page: params.perPage,
        search: params.search || undefined,
      },
    });

    return {
      instansis: data.data.map(toInstansi),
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
    throw new Error(extractErrorMessage(error, 'Gagal mengambil data instansi dari server'));
  }
};

/** POST /instansis */
export const createInstansi = async (values: InstansiFormValues): Promise<Instansi> => {
  try {
    const { data } = await api.post<RawSingleResponse>('/instansis', toApiPayload(values));
    return toInstansi(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menambahkan instansi baru'));
  }
};

/** PUT /instansis/{id} */
export const updateInstansi = async (
  id: number,
  values: InstansiFormValues
): Promise<Instansi> => {
  try {
    const { data } = await api.put<RawSingleResponse>(`/instansis/${id}`, toApiPayload(values));
    return toInstansi(data.data);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal memperbarui data instansi'));
  }
};

/** DELETE /instansis/{id} */
export const deleteInstansi = async (id: number): Promise<void> => {
  try {
    await api.delete(`/instansis/${id}`);
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Gagal menghapus data instansi'));
  }
};