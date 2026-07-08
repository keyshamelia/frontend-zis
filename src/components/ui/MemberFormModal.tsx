// ============================================================
// APLIKASI ZIS — MemberFormModal.tsx (src/components/ui/MemberFormModal.tsx)
// Modal form Tambah & Edit Member — dipakai bareng untuk 2 mode
// ============================================================

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Member, MemberFormValues } from '../../types/member.types';

interface MemberFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData: Member | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (values: MemberFormValues) => void;
}

const EMPTY_FORM: MemberFormValues = {
  noMember: '',
  nama: '',
  telepon: '',
  hp: '',
  instansi: '',
  alamatRumah: '',
  email: '',
  alamatPengambilan: '',
  cabang: '',
};

function memberToFormValues(member: Member): MemberFormValues {
  return {
    noMember: member.noMember,
    nama: member.nama,
    telepon: member.telepon ?? '',
    hp: member.hp ?? '',
    instansi: member.instansi ?? '',
    alamatRumah: member.alamatRumah ?? '',
    email: member.email ?? '',
    alamatPengambilan: member.alamatPengambilan ?? '',
    cabang: member.cabang ?? '',
  };
}

interface FieldConfig {
  key: keyof MemberFormValues;
  label: string;
  required?: boolean;
  type?: 'text' | 'email' | 'tel';
}

const FIELDS: FieldConfig[] = [
  { key: 'noMember', label: 'No Member', required: true },
  { key: 'nama', label: 'Nama', required: true },
  { key: 'telepon', label: 'Telepon', type: 'tel' },
  { key: 'hp', label: 'HP', type: 'tel' },
  { key: 'instansi', label: 'Instansi' },
  { key: 'alamatRumah', label: 'Alamat Rumah' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'alamatPengambilan', label: 'Alamat Pengambilan' },
  { key: 'cabang', label: 'Cabang' },
];

export const MemberFormModal: React.FC<MemberFormModalProps> = ({
  open,
  mode,
  initialData,
  submitting,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<MemberFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof MemberFormValues, string>>>({});

  useEffect(() => {
    if (open) {
      setValues(initialData ? memberToFormValues(initialData) : EMPTY_FORM);
      setErrors({});
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange =
    (field: keyof MemberFormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof MemberFormValues, string>> = {};
    if (!values.noMember.trim()) nextErrors.noMember = 'No Member wajib diisi';
    if (!values.nama.trim()) nextErrors.nama = 'Nama wajib diisi';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-[#0D1B2A]">
            {mode === 'create' ? 'Tambah Data Member' : 'Edit Data Member'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors duration-150"
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">
                {field.label}
                {field.required && <span className="text-red-500 ml-0.5">*</span>}
              </label>
              <input
                type={field.type ?? 'text'}
                value={values[field.key]}
                onChange={handleChange(field.key)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                           focus:border-[#008080] transition-all duration-150"
              />
              {errors[field.key] && (
                <p className="text-xs text-red-500 mt-1">{errors[field.key]}</p>
              )}
            </div>
          ))}
        </form>

        <div className="flex items-center gap-2.5 px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium
                       text-gray-600 hover:bg-gray-50 transition-colors duration-150 disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={submitting}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#008080] text-white text-sm font-semibold
                       hover:bg-[#006666] transition-colors duration-150 disabled:opacity-50"
          >
            {submitting ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemberFormModal;