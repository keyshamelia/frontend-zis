// ============================================================
// APLIKASI ZIS — Sidebar.tsx  (src/components/layout/Sidebar.tsx)
// Left navigation — visible on all admin pages
// ============================================================

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutGrid,
  FileText,
  Database,
  ChevronDown,
  Landmark,
  BarChart3,
  X,
  HeartHandshake,
  LogOut,
} from 'lucide-react';
import type { NavItem } from '../../types/nav.types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems: NavItem[] = [
  { label: 'Main Menu', icon: LayoutGrid, path: '/' },
  { label: 'Laporan', icon: FileText, path: '/laporan' },
  { label: 'Executive Summary', icon: BarChart3, path: '/executive-summary' },
  {
    label: 'Master',
    icon: Database,
    defaultOpen: true,
    children: [
      { label: 'Member', path: '/master/member' },
      { label: 'Instansi', path: '/master/instansi' },
      { label: 'Kecamatan', path: '/master/kecamatan' },
    ],
  },
  { label: 'Integrasi Keuangan', icon: Landmark, path: '/integrasi-keuangan' },
  { label: 'Laporan KPI', icon: BarChart3, path: '/laporan-kpi' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const [openMenu, setOpenMenu] = useState<string | null>('Master');

  const toggleMenu = (label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#008080] text-white
                    flex flex-col transform transition-transform duration-200
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="bg-white/15 p-2 rounded-xl">
              <HeartHandshake size={18} />
            </div>
            <div>
              <p className="font-bold text-sm leading-tight">APLIKASI ZIS</p>
              <p className="text-[10px] text-white/70 leading-tight tracking-wide">
                NURUL HAYAT
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors duration-150"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const hasChildren = !!item.children;
            const isOpenMenu = openMenu === item.label;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.label}
                  to={item.path ?? '/'}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-sm
                     text-white no-underline transition-colors duration-150 ${
                       isActive ? 'bg-white/20' : 'hover:bg-white/10'
                     }`
                  }
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </NavLink>
              );
            }

            return (
              <div key={item.label}>
                <button
                  onClick={() => toggleMenu(item.label)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl
                             text-sm bg-white/10 transition-colors duration-150"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={17} />
                    {item.label}
                  </span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-150 ${isOpenMenu ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpenMenu && (
                  <div className="ml-8 mt-1 space-y-0.5 border-l border-white/15 pl-3">
                    {item.children!.map((child) => (
                      <NavLink
                        key={child.label}
                        to={child.path}
                        end
                        onClick={onClose}
                        className={({ isActive }) =>
                          `block px-2.5 py-1.5 rounded-lg text-sm no-underline
                           transition-colors duration-150 ${
                             isActive
                               ? 'bg-white/20 text-white font-semibold'
                               : 'text-white/70 hover:bg-white/10 hover:text-white'
                           }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sign out */}
        <div className="p-3 border-t border-white/10">
          <button
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm
                       hover:bg-white/10 transition-colors duration-150"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;






// import React, { useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import {
//   LayoutGrid,
//   FileText,
//   Database,
//   ChevronDown,
//   Landmark,
//   BarChart3,
//   HeartHandshake,
//   LogOut,
//   X,
// } from 'lucide-react';

// const navItems = [
//   { label: 'Main Menu', icon: LayoutGrid, path: '/' },
//   { label: 'Laporan', icon: FileText, path: '/laporan' },
//   { label: 'Executive Summary', icon: BarChart3, path: '/executive-summary' },
//   {
//     label: 'Master',
//     icon: Database,
//     defaultOpen: true,
//     children: [
//       { label: 'Member', path: '/master/member' },
//       { label: 'Instansi', path: '/master/instansi' },
//       { label: 'Kecamatan', path: '/master/kecamatan' },
//     ],
//   },
//   { label: 'Integrasi Keuangan', icon: Landmark, path: '/integrasi-keuangan' },
//   { label: 'Laporan KPI', icon: BarChart3, path: '/laporan-kpi' },
// ];

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
//   const [openMenu, setOpenMenu] = useState<string | null>('Master');

//   const toggleMenu = (label: string) => {
//     setOpenMenu((prev) => (prev === label ? null : label));
//   };

//   return (
//     <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#008080] text-white flex flex-col transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
//       <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
//         <div className="flex items-center gap-2.5">
//           <div className="bg-white/15 p-2 rounded-xl"><HeartHandshake size={18} /></div>
//           <div>
//             <p className="font-bold text-sm leading-tight">aplikasi zis</p>
//             <p className="text-[10px] text-white/70">nurul hayat</p>
//           </div>
//         </div>
//       </div>

//       <nav className="flex-1 overflow-y-auto p-3 space-y-1">
//         {navItems.map((item) => {
//           const Icon = item.icon;
//           const hasChildren = !!item.children;
//           const isOpenMenu = openMenu === item.label;

//           if (!hasChildren) {
//             return (
//               <NavLink
//                 key={item.label}
//                 to={item.path}
//                 className={({ isActive }: { isActive: boolean }) => `flex items-center gap-3 px-3 py-2 rounded-xl text-sm no-underline transition-colors duration-150 ${isActive ? 'bg-white/20 font-semibold' : 'text-white hover:bg-white/10'}`}
//               >
//                 <Icon size={17} />
//                 <span>{item.label}</span>
//               </NavLink>
//             );
//           }

//           return (
//             <div key={item.label}>
//               <button onClick={() => toggleMenu(item.label)} className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm bg-white/10">
//                 <span className="flex items-center gap-3"><Icon size={17} /> {item.label}</span>
//                 <ChevronDown size={15} className={`transition-transform duration-150 ${isOpenMenu ? 'rotate-180' : ''}`} />
//               </button>

//               {isOpenMenu && (
//                 <div className="ml-8 mt-1 space-y-0.5 border-l border-white/15 pl-3">
//                   {item.children!.map((child) => (
//                     <NavLink
//                       key={child.label}
//                       to={child.path}
//                       className={({ isActive }: { isActive: boolean }) => `block px-2.5 py-1.5 rounded-lg text-sm no-underline transition-colors duration-150 ${isActive ? 'bg-white/15 text-white font-semibold' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
//                     >
//                       {child.label}
//                     </NavLink>
//                   ))}
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// };





// -------------------------------

// ini benar loh ya
// import React, { useState } from 'react';
// import {
//   LayoutGrid,
//   FileText,
//   Database,
//   ChevronDown,
//   Landmark,
//   BarChart3,
//   X,
//   HeartHandshake,
//   LogOut,
// } from 'lucide-react';
// import type { NavItem } from '../../types/nav.types';

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const navItems: NavItem[] = [
//   { label: 'Main Menu', icon: LayoutGrid, path: '/' },
//   { label: 'Laporan', icon: FileText, path: '/laporan' },
//   { label: 'Executive Summary', icon: BarChart3, path: '/executive-summary' },
//   {
//     label: 'Master',
//     icon: Database,
//     defaultOpen: true,
//     children: [
//       { label: 'Member', path: '/master/member', active: true },
//       { label: 'Instansi', path: '/master/instansi' },
//       { label: 'Kecamatan', path: '/master/kecamatan' },
//     ],
//   },
//   { label: 'Integrasi Keuangan', icon: Landmark, path: '/integrasi-keuangan' },
//   { label: 'Laporan KPI', icon: BarChart3, path: '/laporan-kpi' },
// ];

// export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
//   const [openMenu, setOpenMenu] = useState<string | null>('Master');

//   const toggleMenu = (label: string) => {
//     setOpenMenu((prev) => (prev === label ? null : label));
//   };

//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-30 lg:hidden"
//           onClick={onClose}
//         />
//       )}

//       <aside
//         className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#008080] text-white
//                     flex flex-col transform transition-transform duration-200
//                     ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
//       >
//         {/* Logo */}
//         <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
//           <div className="flex items-center gap-2.5">
//             <div className="bg-white/15 p-2 rounded-xl">
//               <HeartHandshake size={18} />
//             </div>
//             <div>
//               <p className="font-bold text-sm leading-tight">APLIKASI ZIS</p>
//               <p className="text-[10px] text-white/70 leading-tight tracking-wide">
//                 NURUL HAYAT
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors duration-150"
//             aria-label="Close menu"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 overflow-y-auto p-3 space-y-1">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             const hasChildren = !!item.children;
//             const isOpenMenu = openMenu === item.label;

//             if (!hasChildren) {
//               return (
//                 <a
//                   key={item.label}
//                   href={item.path}
//                   className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm
//                              text-white no-underline hover:bg-white/10
//                              transition-colors duration-150"
//                 >
//                   <Icon size={17} />
//                   <span>{item.label}</span>
//                 </a>
//               );
//             }

//             return (
//               <div key={item.label}>
//                 <button
//                   onClick={() => toggleMenu(item.label)}
//                   className="w-full flex items-center justify-between px-3 py-2 rounded-xl
//                              text-sm bg-white/10 transition-colors duration-150"
//                 >
//                   <span className="flex items-center gap-3">
//                     <Icon size={17} />
//                     {item.label}
//                   </span>
//                   <ChevronDown
//                     size={15}
//                     className={`transition-transform duration-150 ${isOpenMenu ? 'rotate-180' : ''}`}
//                   />
//                 </button>

//                 {isOpenMenu && (
//                   <div className="ml-8 mt-1 space-y-0.5 border-l border-white/15 pl-3">
//                     {item.children!.map((child) => (
//                       <a
//                         key={child.label}
//                         href={child.path}
//                         className={`block px-2.5 py-1.5 rounded-lg text-sm no-underline
//                                     transition-colors duration-150 ${
//                           child.active
//                             ? 'bg-white/15 text-white font-semibold'
//                             : 'text-white/70 hover:bg-white/10 hover:text-white'
//                         }`}
//                       >
//                         {child.label}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </nav>

//         {/* Sign out */}
//         <div className="p-3 border-t border-white/10">
//           <button
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm
//                        hover:bg-white/10 transition-colors duration-150"
//           >
//             <LogOut size={17} />
//             Sign Out
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;










// // ============================================================
// // APLIKASI ZIS — Sidebar.tsx  (src/components/layout/Sidebar.tsx)
// // Left navigation — visible on all admin pages
// // ============================================================

// import React, { useState } from 'react';
// import {
//   LayoutGrid,
//   FileText,
//   Database,
//   ChevronDown,
//   Landmark,
//   BarChart3,
//   X,
//   HeartHandshake,
//   LogOut,
// } from 'lucide-react';
// import type { NavItem } from '../../types/nav.types';

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const navItems: NavItem[] = [
//   { label: 'Main Menu', icon: LayoutGrid, path: '/' },
//   { label: 'Laporan', icon: FileText, path: '/laporan' },
//   { label: 'Executive Summary', icon: BarChart3, path: '/executive-summary' },
//   {
//     label: 'Master',
//     icon: Database,
//     defaultOpen: true,
//     children: [
//       { label: 'Member', path: '/master/member', active: true },
//       { label: 'Instansi', path: '/master/instansi' },
//       { label: 'Kecamatan', path: '/master/kecamatan' },
//     ],
//   },
//   { label: 'Integrasi Keuangan', icon: Landmark, path: '/integrasi-keuangan' },
//   { label: 'Laporan KPI', icon: BarChart3, path: '/laporan-kpi' },
// ];

// export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
//   const [openMenu, setOpenMenu] = useState<string | null>('Master');

//   const toggleMenu = (label: string) => {
//     setOpenMenu((prev) => (prev === label ? null : label));
//   };

//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-30 lg:hidden"
//           onClick={onClose}
//         />
//       )}

//       <aside
//         className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#008080] text-white
//                     flex flex-col transform transition-transform duration-200
//                     ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
//       >
//         {/* Logo */}
//         <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
//           <div className="flex items-center gap-2.5">
//             <div className="bg-white/15 p-2 rounded-xl">
//               <HeartHandshake size={18} />
//             </div>
//             <div>
//               <p className="font-bold text-sm leading-tight">APLIKASI ZIS</p>
//               <p className="text-[10px] text-white/70 leading-tight tracking-wide">
//                 NURUL HAYAT
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors duration-150"
//             aria-label="Close menu"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 overflow-y-auto p-3 space-y-1">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             const hasChildren = !!item.children;
//             const isOpenMenu = openMenu === item.label;

//             if (!hasChildren) {
//               return (
//                 <a
//                   key={item.label}
//                   href={item.path}
//                   className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm
//                              hover:bg-white/10 transition-colors duration-150"
//                 >
//                   <Icon size={17} />
//                   <span>{item.label}</span>
//                 </a>
//               );
//             }

//             return (
//               <div key={item.label}>
//                 <button
//                   onClick={() => toggleMenu(item.label)}
//                   className="w-full flex items-center justify-between px-3 py-2 rounded-xl
//                              text-sm bg-white/10 transition-colors duration-150"
//                 >
//                   <span className="flex items-center gap-3">
//                     <Icon size={17} />
//                     {item.label}
//                   </span>
//                   <ChevronDown
//                     size={15}
//                     className={`transition-transform duration-150 ${isOpenMenu ? 'rotate-180' : ''}`}
//                   />
//                 </button>

//                 {isOpenMenu && (
//                   <div className="ml-8 mt-1 space-y-1 border-l border-white/15 pl-3">
//                     {item.children!.map((child) => (
//                       <a
//                         key={child.label}
//                         href={child.path}
//                         className={`block px-2 py-1.5 rounded-lg text-sm transition-colors duration-150 ${
//                           child.active
//                             ? 'text-white font-semibold border-l-2 border-white -ml-[13px] pl-[11px]'
//                             : 'text-white/70 hover:text-white'
//                         }`}
//                       >
//                         {child.label}
//                       </a>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </nav>

//         {/* Sign out */}
//         <div className="p-3 border-t border-white/10">
//           <button
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm
//                        hover:bg-white/10 transition-colors duration-150"
//           >
//             <LogOut size={17} />
//             Sign Out
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;