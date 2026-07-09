// ============================================================
// APLIKASI ZIS — instansiPage.tsx (src/pages/instansiPage.tsx)
// Master data — Instansi (server-side pagination, search, dan CRUD
// penuh ke backend Laravel)
// ============================================================

import React, { useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Inbox,
  Loader2,
} from 'lucide-react';
import { useInstansi } from '../hooks/useInstansi';
import { createInstansi, updateInstansi, deleteInstansi } from '../services/instansi.services';
import { InstansiFormModal } from '../components/ui/InstansiFormModal';
import type { Instansi, InstansiFormValues } from '../types/instansi.types';

// Bikin daftar nomor halaman yang ringkas, mis: 1 ... 4 5 6 ... 12
function buildPageNumbers(current: number, last: number): (number | 'ellipsis')[] {
  if (last <= 1) return [1];

  const delta = 1;
  const range: (number | 'ellipsis')[] = [1];
  const left = Math.max(2, current - delta);
  const right = Math.min(last - 1, current + delta);

  if (left > 2) range.push('ellipsis');
  for (let i = left; i <= right; i++) range.push(i);
  if (right < last - 1) range.push('ellipsis');
  range.push(last);

  return range;
}

export const InstansiPage: React.FC = () => {
  const {
    instansis,
    meta,
    loading,
    error,
    perPage,
    search,
    setPage,
    setPerPage,
    setSearch,
    refetch,
  } = useInstansi();

  // ---- state modal form (Tambah/Edit) ----
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [editingInstansi, setEditingInstansi] = useState<Instansi | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // ---- error lokal untuk aksi CRUD (pakai error banner yang sudah ada) ----
  const [actionError, setActionError] = useState<string | null>(null);

  // ---- state hapus (window.confirm, tanpa modal custom) ----
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleAddClick = () => {
    setFormMode('create');
    setEditingInstansi(null);
    setActionError(null);
    setFormOpen(true);
  };

  const handleEditClick = (instansi: Instansi) => {
    setFormMode('edit');
    setEditingInstansi(instansi);
    setActionError(null);
    setFormOpen(true);
  };

  const handleFormSubmit = async (values: InstansiFormValues) => {
    setSubmitting(true);
    setActionError(null);
    try {
      if (formMode === 'create') {
        await createInstansi(values);
        alert('Instansi baru berhasil ditambahkan');
      } else if (editingInstansi) {
        await updateInstansi(editingInstansi.id, values);
        alert('Data instansi berhasil diperbarui');
      }
      setFormOpen(false);
      refetch();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan';
      setActionError(message);
      alert(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = async (instansi: Instansi) => {
    const confirmed = window.confirm(
      `Data "${instansi.nama}" akan dihapus permanen dan tidak bisa dikembalikan. Lanjutkan?`
    );
    if (!confirmed) return;

    setDeletingId(instansi.id);
    setActionError(null);
    try {
      await deleteInstansi(instansi.id);
      alert('Data instansi berhasil dihapus');
      refetch();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus data instansi';
      setActionError(message);
      alert(message);
    } finally {
      setDeletingId(null);
    }
  };

  const pageNumbers = buildPageNumbers(meta.currentPage, meta.lastPage);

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
      <div
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3
                   flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4"
      >
        <div className="relative flex items-center flex-1">
          <Search size={15} className="absolute left-3 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari berdasarkan nama, alamat, atau koordinator..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200
                       rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                       focus:border-[#008080] focus:bg-white transition-all duration-150
                       placeholder:text-gray-400 text-[#0D1B2A]"
          />
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl
                     border border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition-colors duration-150 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>

        <button
          type="button"
          onClick={handleAddClick}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl
                     bg-[#008080] text-white text-sm font-semibold
                     hover:bg-[#006666] transition-colors duration-150"
        >
          <Plus size={15} />
          Tambah Instansi
        </button>
      </div>

      {/* Error banner */}
      {(error || actionError) && !loading && (
        <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl px-4 py-3 mb-4">
          {error || actionError}
        </div>
      )}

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
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-16">
                    <div className="flex flex-col items-center justify-center gap-2 text-gray-400">
                      <Loader2 size={22} className="animate-spin text-[#008080]" />
                      <span className="text-sm">Memuat data instansi...</span>
                    </div>
                  </td>
                </tr>
              ) : instansis.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-16">
                    <div className="flex flex-col items-center justify-center gap-2 text-gray-400">
                      <Inbox size={26} />
                      <span className="text-sm">
                        {search ? `Tidak ada hasil untuk "${search}"` : 'Belum ada data instansi'}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                instansis.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="py-2 px-3 whitespace-nowrap font-medium text-[#0D1B2A]">
                      {item.nama}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap text-gray-500">
                      {item.alamat ?? '-'}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap text-gray-500">
                      {item.koordinator ?? '-'}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEditClick(item)}
                          className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100
                                     hover:text-[#008080] transition-colors duration-150"
                          aria-label="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick(item)}
                          disabled={deletingId === item.id}
                          className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50
                                     hover:text-red-500 transition-colors duration-150 disabled:opacity-50"
                          aria-label="Hapus"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3
                     px-3 py-2.5 border-t border-gray-100"
        >
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Menampilkan</span>
            <div className="relative">
              <select
                value={perPage}
                onChange={(e) => setPerPage(Number(e.target.value))}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-lg
                           pl-2.5 pr-6 py-1 text-sm text-[#0D1B2A] outline-none
                           focus:ring-2 focus:ring-[#008080]/20 transition-all duration-150"
              >
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <ChevronDown
                size={12}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
            <span>
              {meta.total > 0 ? `data (${meta.from}-${meta.to} dari ${meta.total})` : 'data'}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPage(Math.max(1, meta.currentPage - 1))}
              disabled={meta.currentPage <= 1}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-400
                         hover:bg-gray-50 transition-colors duration-150 disabled:opacity-40"
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={14} />
            </button>

            {pageNumbers.map((p, idx) =>
              p === 'ellipsis' ? (
                <span key={`ellipsis-${idx}`} className="text-gray-400 text-xs px-1">
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors duration-150 ${
                    p === meta.currentPage
                      ? 'bg-[#008080] text-white'
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => setPage(Math.min(meta.lastPage, meta.currentPage + 1))}
              disabled={meta.currentPage >= meta.lastPage}
              className="p-1.5 rounded-lg border border-gray-200 text-gray-400
                         hover:bg-gray-50 transition-colors duration-150 disabled:opacity-40"
              aria-label="Berikutnya"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Tambah/Edit */}
      <InstansiFormModal
        open={formOpen}
        mode={formMode}
        initialData={editingInstansi}
        submitting={submitting}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
};

export default InstansiPage;



// ini pakai dummy data 
// import React, { useState } from 'react';
// import {
//   Search,
//   Filter,
//   Plus,
//   Pencil,
//   Trash2,
//   ChevronLeft,
//   ChevronRight,
//   ChevronDown,
// } from 'lucide-react';

// // sementara pake data dummy ini dulu ya bos
// const mockInstansi = [
//   { id: 1, nama: 'Masjid Al-Akbar Surabaya', alamat: 'Jl. Mulyosari No. 22', koordinator: 'Budi Santoso' },
//   { id: 2, nama: 'Sekolah Islam Al-Azhar 13', alamat: 'Jl. Pakuwon Indah, Lontar', koordinator: 'Siti Maryam' },
// ];

// export const InstansiPage: React.FC = () => {
//   const [pageSize, setPageSize] = useState<number>(50);
//   const [searchValue, setSearchValue] = useState('');

//   return (
//     <div className="bg-gray-50 min-h-full">
//       {/* Breadcrumb */}
//       <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
//         <span>Dashboard</span>
//         <span>/</span>
//         <span>Master</span>
//         <span>/</span>
//         <span className="text-[#008080] font-medium">Instansi</span>
//       </div>

//       {/* Action bar */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3
//                       flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
//         <div className="relative flex items-center flex-1">
//           <Search size={15} className="absolute left-3 text-gray-400 pointer-events-none" />
//           <input
//             type="text"
//             value={searchValue}
//             onChange={(e) => setSearchValue(e.target.value)}
//             placeholder="Cari berdasarkan nama, alamat, atau koordinator..."
//             className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200
//                        rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008080]/20
//                        focus:border-[#008080] focus:bg-white transition-all duration-150
//                        placeholder:text-gray-400 text-[#0D1B2A]"
//           />
//         </div>

//         <button
//           className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl
//                      border border-gray-200 text-sm text-gray-600 hover:bg-gray-50
//                      transition-colors duration-150"
//         >
//           <Filter size={15} />
//           Filter
//         </button>

//         <button
//           className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl
//                      bg-[#008080] text-white text-sm font-semibold
//                      hover:bg-[#006666] transition-colors duration-150"
//         >
//           <Plus size={15} />
//           Tambah Instansi
//         </button>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[800px] text-sm">
//             <thead>
//               <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wide">
//                 <th className="text-left py-2.5 px-3 whitespace-nowrap">Nama Instansi</th>
//                 <th className="text-left py-2.5 px-3 whitespace-nowrap">Alamat</th>
//                 <th className="text-left py-2.5 px-3 whitespace-nowrap">Koordinator</th>
//                 <th className="text-left py-2.5 px-3 whitespace-nowrap">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-100">
//               {mockInstansi.map((item) => (
//                 <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
//                   <td className="py-2 px-3 whitespace-nowrap font-medium text-[#0D1B2A]">
//                     {item.nama}
//                   </td>
//                   <td className="py-2 px-3 whitespace-nowrap text-gray-500">{item.alamat}</td>
//                   <td className="py-2 px-3 whitespace-nowrap text-gray-500">{item.koordinator}</td>
//                   <td className="py-2 px-3 whitespace-nowrap">
//                     <div className="flex items-center gap-1.5">
//                       <button className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-[#008080] transition-colors duration-150">
//                         <Pencil size={14} />
//                       </button>
//                       <button className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors duration-150">
//                         <Trash2 size={14} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Pagination (statis dulu biar rapi) */}
//         <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-2.5 border-t border-gray-100">
//           <div className="flex items-center gap-2 text-sm text-gray-500">
//             <span>Menampilkan</span>
//             <select
//               value={pageSize}
//               onChange={(e) => setPageSize(Number(e.target.value))}
//               className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-[#008080]/20"
//             >
//               <option value={25}>25</option>
//               <option value={50}>50</option>
//             </select>
//             <span>data</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <button className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"><ChevronLeft size={14} /></button>
//             <button className="w-7 h-7 rounded-lg bg-[#008080] text-white text-xs font-semibold">1</button>
//             <button className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50"><ChevronRight size={14} /></button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InstansiPage;