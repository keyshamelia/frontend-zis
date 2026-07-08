import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';

// sementara pake data dummy ini dulu ya bos
const mockInstansi = [
  { id: 1, nama: 'Masjid Al-Akbar Surabaya', alamat: 'Jl. Mulyosari No. 22', koordinator: 'Budi Santoso' },
  { id: 2, nama: 'Sekolah Islam Al-Azhar 13', alamat: 'Jl. Pakuwon Indah, Lontar', koordinator: 'Siti Maryam' },
];

export const InstansiPage: React.FC = () => {
  const [pageSize, setPageSize] = useState<number>(50);
  const [searchValue, setSearchValue] = useState('');

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
        <span>Dashboard</span>
        <span>/</span>
        <span>Master</span>
        <span>/</span>
        <span className="text-[#008080] font-medium">Instansi</span>
      </div>

      {/* Action bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3
                      flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
        <div className="relative flex items-center flex-1">
          <Search size={15} className="absolute left-3 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Cari berdasarkan nama, alamat, atau koordinator..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200
                       rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                       focus:border-[#008080] focus:bg-white transition-all duration-150
                       placeholder:text-gray-400 text-[#0D1B2A]"
          />
        </div>

        <button
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl
                     border border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition-colors duration-150"
        >
          <Filter size={15} />
          Filter
        </button>

        <button
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl
                     bg-[#008080] text-white text-sm font-semibold
                     hover:bg-[#006666] transition-colors duration-150"
        >
          <Plus size={15} />
          Tambah Instansi
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wide">
                <th className="text-left py-2.5 px-3 whitespace-nowrap">Nama Instansi</th>
                <th className="text-left py-2.5 px-3 whitespace-nowrap">Alamat</th>
                <th className="text-left py-2.5 px-3 whitespace-nowrap">Koordinator</th>
                <th className="text-left py-2.5 px-3 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockInstansi.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="py-2 px-3 whitespace-nowrap font-medium text-[#0D1B2A]">
                    {item.nama}
                  </td>
                  <td className="py-2 px-3 whitespace-nowrap text-gray-500">{item.alamat}</td>
                  <td className="py-2 px-3 whitespace-nowrap text-gray-500">{item.koordinator}</td>
                  <td className="py-2 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-[#008080] transition-colors duration-150">
                        <Pencil size={14} />
                      </button>
                      <button className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors duration-150">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination (statis dulu biar rapi) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-2.5 border-t border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Menampilkan</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-[#008080]/20"
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>data</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"><ChevronLeft size={14} /></button>
            <button className="w-7 h-7 rounded-lg bg-[#008080] text-white text-xs font-semibold">1</button>
            <button className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"><ChevronRight size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstansiPage;