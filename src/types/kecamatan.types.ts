// ============================================================
// APLIKASI ZIS — kecamatan.types.ts (src/types/kecamatan.types.ts)
// ============================================================

export interface Kecamatan {
  id: number;
  nama: string;
}

export interface KecamatanFormValues {
  nama: string;
}

// Bentuk mentah dari Laravel (kolom: nama)
export interface KecamatanApiPayload {
  id: number;
  nama: string;
}

export interface GetKecamatanParams {
  page: number;
  perPage: number;
  search: string;
}

export interface KecamatanMeta {
  total: number;
  from: number | null;
  to: number | null;
  perPage: number;
  currentPage: number;
  lastPage: number;
}

export interface KecamatanResponse {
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
  data: KecamatanApiPayload[];
}