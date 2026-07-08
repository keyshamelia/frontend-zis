// ============================================================
// APLIKASI ZIS — Header.tsx  (src/components/layout/Header.tsx)
// Top header bar — visible on all admin pages
// ============================================================

import React, { useState } from 'react';
import { Menu, Search, Bell, Settings } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  adminName?: string;
  adminRole?: string;
  adminAvatarUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  adminName = 'Admin',
  adminRole = 'ZIS',
  adminAvatarUrl,
}) => {
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 gap-4">
        {/* Hamburger + search */}
        <div className="flex items-center gap-3 flex-1 max-w-xl">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100
                       hover:text-[#008080] transition-colors duration-150"
            aria-label="Toggle menu"
          >
            <Menu size={20} />
          </button>

          <div className="relative flex items-center w-full">
            <Search size={15} className="absolute left-3 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search Master Data..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200
                         rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008080]/20
                         focus:border-[#008080] focus:bg-white transition-all duration-150
                         placeholder:text-gray-400 text-[#0D1B2A]"
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button
            className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100
                       hover:text-[#008080] transition-colors duration-150"
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {/* Settings */}
          <button
            className="p-2 rounded-xl text-gray-500 hover:bg-gray-100
                       hover:text-[#008080] transition-colors duration-150"
            aria-label="Settings"
          >
            <Settings size={18} />
          </button>

          {/* Divider */}
          <div className="w-px h-6 bg-gray-200 mx-1" />

          {/* Admin profile */}
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-[#0D1B2A] leading-none">{adminName}</p>
              <p className="text-xs text-gray-400 mt-0.5">{adminRole}</p>
            </div>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#008080] flex items-center justify-center
                            ring-2 ring-transparent group-hover:ring-[#008080]/20 transition-all duration-150">
              {adminAvatarUrl ? (
                <img src={adminAvatarUrl} alt={adminName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white text-sm font-bold">
                  {adminName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;