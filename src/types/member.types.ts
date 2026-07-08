// ============================================================
// APLIKASI ZIS — member.types.ts  (src/types/member.types.ts)
// ============================================================


export interface Member {
  id: number;
  noMember: string;
  nama: string;
  telepon: string | null;
  hp: string | null;
  instansi: string | null;
  alamatRumah: string | null;
  email: string | null;
  alamatPengambilan: string | null;
  cabang: string | null;
}

// Nilai form Tambah/Edit — semua string karena berasal dari <input>
export interface MemberFormValues {
  noMember: string;
  nama: string;
  telepon: string;
  hp: string;
  instansi: string;
  alamatRumah: string;
  email: string;
  alamatPengambilan: string;
  cabang: string;
}

// Bentuk mentah dari Laravel (snake_case, sesuai kolom database)
export interface MemberApiPayload {
  id: number;
  no_member: string;
  nama: string;
  telepon: string | null;
  hp: string | null;
  instansi: string | null;
  alamat_rumah: string | null;
  email: string | null;
  alamat_pengambilan: string | null;
  cabang: string | null;
}

export interface GetMembersParams {
  page: number;
  perPage: number;
  search: string;
}

// export interface Member {
//   id: string;
//   noMember: string;
//   nama: string;
//   telepon: string;
//   hp: string;
//   instansi: string;
//   alamatRumah: string;
//   email: string;
//   alamatPengambilan: string;
//   cabang: string;
// }

// export interface MemberTableProps {
//   data: Member[];
//   onEdit: (id: string) => void;
//   onDelete: (id: string) => void;
// }