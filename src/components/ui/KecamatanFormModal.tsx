// ============================================================
// APLIKASI ZIS — KecamatanFormModal.tsx (src/components/ui/KecamatanFormModal.tsx)
// Modal form Tambah & Edit Kecamatan — dipakai bareng untuk 2 mode
// ============================================================

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Kecamatan, KecamatanFormValues } from '../../types/kecamatan.types';

interface KecamatanFormModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData: Kecamatan | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (values: KecamatanFormValues) => void;
}

const EMPTY_FORM: KecamatanFormValues = {
  nama: '',
};

const NAMA_MAX_LENGTH = 100;

function kecamatanToFormValues(kecamatan: Kecamatan): KecamatanFormValues {
  return {
    nama: kecamatan.nama,
  };
}

export const KecamatanFormModal: React.FC<KecamatanFormModalProps> = ({
  open,
  mode,
  initialData,
  submitting,
  onClose,
  onSubmit,
}) => {
  const [values, setValues] = useState<KecamatanFormValues>(EMPTY_FORM);
  const [fieldError, setFieldError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setValues(initialData ? kecamatanToFormValues(initialData) : EMPTY_FORM);
      setFieldError(null);
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ nama: e.target.value });
    if (fieldError) setFieldError(null);
  };

  const validate = (): boolean => {
    const trimmed = values.nama.trim();

    if (!trimmed) {
      setFieldError('Nama kecamatan wajib diisi');
      return false;
    }
    if (trimmed.length > NAMA_MAX_LENGTH) {
      setFieldError(`Nama kecamatan maksimal ${NAMA_MAX_LENGTH} karakter`);
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ nama: values.nama.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-base font-semibold text-[#0D1B2A]">
            {mode === 'create' ? 'Tambah Kecamatan' : 'Edit Kecamatan'}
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
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">
              Nama Kecamatan
              <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              type="text"
              value={values.nama}
              onChange={handleChange}
              maxLength={NAMA_MAX_LENGTH}
              className={`w-full px-3 py-2 text-sm border rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                         focus:border-[#008080] transition-all duration-150 ${
                           fieldError ? 'border-red-300' : 'border-gray-200'
                         }`}
            />
            {fieldError && (
              <p className="text-xs text-red-500 mt-1.5">{fieldError}</p>
            )}
          </div>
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

export default KecamatanFormModal;