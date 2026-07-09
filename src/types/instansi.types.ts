// ============================================================
// APLIKASI ZIS — instansi.types.ts (src/types/instansi.types.ts)
// ============================================================

export interface Instansi {
  id: number;
  nama: string;
  alamat: string | null;
  koordinator: string | null;
}

export interface InstansiFormValues {
  nama: string;
  alamat: string;
  koordinator: string;
}

// Bentuk mentah dari Laravel (kolom: nama, alamat, koordinator)
export interface InstansiApiPayload {
  id: number;
  nama: string;
  alamat: string | null;
  koordinator: string | null;
}

export interface GetInstansiParams {
  page: number;
  perPage: number;
  search: string;
}