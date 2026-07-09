// ============================================================
// APLIKASI ZIS — PasswordInput.tsx (src/components/ui/PasswordInput.tsx)
// Input password reusable dengan tombol show/hide
// ============================================================

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string | null;
  disabled?: boolean;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  id,
  value,
  onChange,
  placeholder = 'Min. 8 karakter',
  error,
  disabled,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full pl-4 pr-11 py-2.5 text-sm bg-gray-50 border rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                     focus:border-[#008080] focus:bg-white transition-all duration-150
                     placeholder:text-gray-400 text-[#0D1B2A] disabled:opacity-60 ${
                       error ? 'border-red-300' : 'border-gray-200'
                     }`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          tabIndex={-1}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                     hover:text-[#008080] transition-colors duration-150"
          aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <p className="text-xs text-red-500 mt-1.5">{error}</p>}
    </div>
  );
};

export default PasswordInput;