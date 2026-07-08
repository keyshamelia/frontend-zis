// ============================================================
// APLIKASI ZIS — UnderConstructionPage.tsx  (src/pages/UnderConstructionPage.tsx)
// Halaman default untuk menu yang belum dibuatkan halamannya
// ============================================================

import React from 'react';
import { Construction } from 'lucide-react';

export const UnderConstructionPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-full">
      <div
        className="bg-white rounded-2xl border border-gray-100 shadow-sm
                   flex flex-col items-center justify-center text-center py-20 px-4"
      >
        <div className="p-3 rounded-2xl bg-[#008080]/10 text-[#008080] mb-4">
          <Construction size={28} />
        </div>
        <h2 className="text-lg font-semibold text-[#0D1B2A] mb-1">
          Halaman Dalam Pengembangan
        </h2>
        <p className="text-sm text-gray-400 max-w-sm">
          Menu ini masih dalam proses pembuatan. Silakan kembali lagi nanti.
        </p>
      </div>
    </div>
  );
};

export default UnderConstructionPage;