// ============================================================
// APLIKASI ZIS — InstansiFormModal.tsx (src/components/ui/InstansiFormModal.tsx)
// Modal form Tambah & Edit Instansi — dipakai bareng untuk 2 mode
// ============================================================

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Instansi, InstansiFormValues } from '../../types/instansi.types';

interface InstansiFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData: Instansi | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (values: InstansiFormValues) => void;
}

const EMPTY_FORM: InstansiFormValues = {
  nama: '',
  alamat: '',
  koordinator: '',
};

function instansiToFormValues(instansi: Instansi): InstansiFormValues {
  return {
    nama: instansi.nama,
    alamat: instansi.alamat ?? '',
    koordinator: instansi.koordinator ?? '',
  };
}

interface FieldConfig {
  key: keyof InstansiFormValues;
  label: string;
  required?: boolean;
}

const FIELDS: FieldConfig[] = [
  { key: 'nama', label: 'Nama Instansi' },
  { key: 'alamat', label: 'Alamat' },
  { key: 'koordinator', label: 'Koordinator' },
];

export const InstansiFormModal: React.FC<InstansiFormModalProps> = ({
  open,
  mode,
  initialData,
  submitting,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<InstansiFormValues>(EMPTY_FORM);

  useEffect(() => {
    if (open) {
      setValues(initialData ? instansiToFormValues(initialData) : EMPTY_FORM);
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange =
    (field: keyof InstansiFormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-[#0D1B2A]">
            {mode === 'create' ? 'Tambah Instansi' : 'Edit Instansi'}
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
                type="text"
                value={values[field.key]}
                onChange={handleChange(field.key)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                           focus:border-[#008080] transition-all duration-150"
              />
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

export default InstansiFormModal;