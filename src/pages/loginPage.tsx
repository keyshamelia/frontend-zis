// ============================================================
// APLIKASI ZIS — LoginPage.tsx (src/pages/LoginPage.tsx)
// Halaman Login — UI murni, state dummy, tanpa backend/API
// ============================================================

import React, { useState } from 'react';
import {
  HandCoins,
  Zap,
  ShieldCheck,
  MousePointerClick,
  Layers, 
  Loader2,
} from 'lucide-react';
import { PasswordInput } from '../components/ui/PasswordInput';

interface FeatureItem {
  icon: React.ElementType;
  label: string;
}

const FEATURES: FeatureItem[] = [
  { icon: Zap, label: 'Cepat' },
  { icon: ShieldCheck, label: 'Aman' },
  { icon: MousePointerClick, label: 'Mudah Digunakan' },
  { icon: Layers, label: 'Terintegrasi' },
];

interface FormErrors {
  username?: string;
  password?: string;
}

const BACKGROUND_IMAGE_URL =
  'https://upload.wikimedia.org/wikipedia/commons/1/1f/Gedung_Yayasan_Nurul_Hayat.jpg';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!username.trim()) {
      nextErrors.username = 'Username wajib diisi';
    }
    if (!password) {
      nextErrors.password = 'Password wajib diisi';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      console.log(username, password);
      setLoading(false);
    }, 1500);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 lg:p-6 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 41, 41, 0.55), rgba(0, 41, 41, 0.55)), url('${BACKGROUND_IMAGE_URL}')`,
      }}
    >
      <div
        className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden
                   flex flex-col lg:flex-row"
      >
        {/* ================= Panel Kiri (40%) ================= */}
        <div
          className="hidden lg:flex lg:w-[40%] relative flex-col justify-between
                     p-8 overflow-hidden bg-gradient-to-br from-[#00A3A3] via-[#008080] to-[#005c5c]"
        >
          {/* Dekorasi lingkaran blur */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-white/10 blur-2xl" />

          <div className="relative">
            <div className="flex items-center gap-2.5 mb-10">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
                <HandCoins size={20} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg">Aplikasi ZIS</span>
            </div>

            <h1 className="text-white text-3xl font-bold leading-tight mb-3">
              Selamat Datang
            </h1>
            <p className="text-teal-50/90 text-sm leading-relaxed">
              Kelola data Zakat, Infaq, dan Sedekah lebih rapi dalam satu
              platform terpadu — mudah dipantau, mudah dilaporkan.
            </p>
          </div>

          <div className="relative grid grid-cols-2 gap-2.5">
            {FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm
                           px-3 py-2.5 text-white text-xs font-medium"
              >
                <Icon size={14} className="shrink-0" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ================= Panel Kanan (60%) ================= */}
<div className="w-full lg:w-[60%] px-6 py-8 sm:px-35 sm:py-35 flex flex-col justify-center">          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-[#008080] flex items-center justify-center">
              <HandCoins size={18} className="text-white" />
            </div>
            <span className="text-[#0D1B2A] font-bold text-base">Aplikasi ZIS</span>
          </div>

          <h2 className="text-2xl font-bold text-[#0D1B2A] mb-1.5">Masuk ke Akun</h2>
          <p className="text-sm text-gray-500 mb-7">
            Silakan login untuk melanjutkan ke dashboard.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-semibold text-gray-500 mb-1.5"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                disabled={loading}
                className={`w-full px-4 py-2.5 text-sm bg-gray-50 border rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                           focus:border-[#008080] focus:bg-white transition-all duration-150
                           placeholder:text-gray-400 text-[#0D1B2A] disabled:opacity-60 ${
                             errors.username ? 'border-red-300' : 'border-gray-200'
                           }`}
              />
              {errors.username && (
                <p className="text-xs text-red-500 mt-1.5">{errors.username}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-gray-500 mb-1.5"
              >
                Password
              </label>
              <PasswordInput
                id="password"
                value={password}
                onChange={setPassword}
                error={errors.password}
                disabled={loading}
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={loading}
                  className="w-4 h-4 rounded border-gray-300 text-[#008080]
                             focus:ring-2 focus:ring-[#008080]/20 cursor-pointer"
                />
                Ingat Saya
              </label>

              <button
                type="button"
                className="text-sm font-medium text-[#008080] hover:text-[#006666] transition-colors duration-150"
              >
                Lupa Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                         bg-[#008080] text-white text-sm font-semibold
                         hover:bg-[#006666] transition-colors duration-150
                         disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Memproses...
                </>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Butuh bantuan?{' '}
            <button
              type="button"
              className="font-semibold text-[#008080] hover:text-[#006666] transition-colors duration-150"
            >
              Hubungi Admin
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

// // ============================================================
// // APLIKASI ZIS — LoginPage.tsx (src/pages/LoginPage.tsx)
// // Halaman Login — UI murni, state dummy, tanpa backend/API
// // ============================================================

// import React, { useState } from 'react';
// import {
//   HandCoins,
//   Zap,
//   ShieldCheck,
//   MousePointerClick,
//   Layers,
//   Loader2,
// } from 'lucide-react';
// import { PasswordInput } from '../components/ui/PasswordInput';

// interface FeatureItem {
//   icon: React.ElementType;
//   label: string;
// }

// const FEATURES: FeatureItem[] = [
//   { icon: Zap, label: 'Cepat' },
//   { icon: ShieldCheck, label: 'Aman' },
//   { icon: MousePointerClick, label: 'Mudah Digunakan' },
//   { icon: Layers, label: 'Terintegrasi' },
// ];

// interface FormErrors {
//   username?: string;
//   password?: string;
// }

// export const LoginPage: React.FC = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [rememberMe, setRememberMe] = useState(false);
//   const [errors, setErrors] = useState<FormErrors>({});
//   const [loading, setLoading] = useState(false);

//   const validate = (): boolean => {
//     const nextErrors: FormErrors = {};

//     if (!username.trim()) {
//       nextErrors.username = 'Username wajib diisi';
//     }
//     if (!password) {
//       nextErrors.password = 'Password wajib diisi';
//     }

//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validate()) return;

//     setLoading(true);
//     setTimeout(() => {
//       console.log(username, password);
//       setLoading(false);
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 lg:p-6">
//       <div
//         className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden
//                    flex flex-col lg:flex-row"
//       >
//         {/* ================= Panel Kiri (40%) ================= */}
//         <div
//           className="hidden lg:flex lg:w-[40%] relative flex-col justify-between
//                      p-8 overflow-hidden bg-gradient-to-br from-[#00A3A3] via-[#008080] to-[#005c5c]"
//         >
//           {/* Dekorasi lingkaran blur */}
//           <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
//           <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-white/10 blur-2xl" />

//           <div className="relative">
//             <div className="flex items-center gap-2.5 mb-10">
//               <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm">
//                 <HandCoins size={20} className="text-white" />
//               </div>
//               <span className="text-white font-bold text-lg">Aplikasi ZIS</span>
//             </div>

//             <h1 className="text-white text-3xl font-bold leading-tight mb-3">
//               Selamat Datang
//             </h1>
//             <p className="text-teal-50/90 text-sm leading-relaxed">
//               Kelola data Zakat, Infaq, dan Sedekah lebih rapi dalam satu
//               platform terpadu — mudah dipantau, mudah dilaporkan.
//             </p>
//           </div>

//           <div className="relative grid grid-cols-2 gap-2.5">
//             {FEATURES.map(({ icon: Icon, label }) => (
//               <div
//                 key={label}
//                 className="flex items-center gap-2 rounded-xl bg-white/10 backdrop-blur-sm
//                            px-3 py-2.5 text-white text-xs font-medium"
//               >
//                 <Icon size={14} className="shrink-0" />
//                 <span>{label}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* ================= Panel Kanan (60%) ================= */}
//         <div className="w-full lg:w-[60%] px-6 py-8 sm:px-10 sm:py-10 flex flex-col justify-center">
//           <div className="flex items-center gap-2.5 mb-8 lg:hidden">
//             <div className="w-9 h-9 rounded-xl bg-[#008080] flex items-center justify-center">
//               <HandCoins size={18} className="text-white" />
//             </div>
//             <span className="text-[#0D1B2A] font-bold text-base">Aplikasi ZIS</span>
//           </div>

//           <h2 className="text-2xl font-bold text-[#0D1B2A] mb-1.5">Masuk ke Akun</h2>
//           <p className="text-sm text-gray-500 mb-7">
//             Silakan login untuk melanjutkan ke dashboard.
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-4" noValidate>
//             <div>
//               <label
//                 htmlFor="username"
//                 className="block text-xs font-semibold text-gray-500 mb-1.5"
//               >
//                 Username
//               </label>
//               <input
//                 id="username"
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 placeholder="Masukkan username"
//                 disabled={loading}
//                 className={`w-full px-4 py-2.5 text-sm bg-gray-50 border rounded-xl
//                            focus:outline-none focus:ring-2 focus:ring-[#008080]/20
//                            focus:border-[#008080] focus:bg-white transition-all duration-150
//                            placeholder:text-gray-400 text-[#0D1B2A] disabled:opacity-60 ${
//                              errors.username ? 'border-red-300' : 'border-gray-200'
//                            }`}
//               />
//               {errors.username && (
//                 <p className="text-xs text-red-500 mt-1.5">{errors.username}</p>
//               )}
//             </div>

//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-xs font-semibold text-gray-500 mb-1.5"
//               >
//                 Password
//               </label>
//               <PasswordInput
//                 id="password"
//                 value={password}
//                 onChange={setPassword}
//                 error={errors.password}
//                 disabled={loading}
//               />
//             </div>

//             <div className="flex items-center justify-between pt-1">
//               <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                   disabled={loading}
//                   className="w-4 h-4 rounded border-gray-300 text-[#008080]
//                              focus:ring-2 focus:ring-[#008080]/20 cursor-pointer"
//                 />
//                 Ingat Saya
//               </label>

//               <button
//                 type="button"
//                 className="text-sm font-medium text-[#008080] hover:text-[#006666] transition-colors duration-150"
//               >
//                 Lupa Password?
//               </button>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
//                          bg-[#008080] text-white text-sm font-semibold
//                          hover:bg-[#006666] transition-colors duration-150
//                          disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               {loading ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" />
//                   Memproses...
//                 </>
//               ) : (
//                 'Masuk'
//               )}
//             </button>
//           </form>

//           <p className="text-center text-sm text-gray-500 mt-6">
//             Butuh bantuan?{' '}
//             <button
//               type="button"
//               className="font-semibold text-[#008080] hover:text-[#006666] transition-colors duration-150"
//             >
//               Hubungi Admin
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;