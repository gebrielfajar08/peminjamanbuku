import React, { useState } from 'react';
import { ActiveTab, UserProfile } from '../types';

interface TopNavBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: UserProfile | null;
  onOpenLogin: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenLogin,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setShowUserDropdown(false);
  };

  return (
    <header className="w-full top-0 sticky z-50 bg-[#0F1117] border-b border-white/10 transition-colors">
      <div className="flex justify-between items-center max-w-[1280px] mx-auto px-4 md:px-10 h-16">
        {/* Brand Logo */}
        <button
          id="nav-logo-btn"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 hover:opacity-90 transition-opacity text-left cursor-pointer group"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center font-bold text-white text-[15px] font-mono shadow-sm group-hover:bg-blue-500 transition-colors">
            P
          </div>
          <span className="text-lg font-semibold tracking-tight text-white font-headline-md">
            PUSTAKA<span className="text-blue-400">KITA</span>
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            id="nav-link-home"
            onClick={() => handleNavClick('home')}
            className={`font-label-sm text-[13px] tracking-wider uppercase transition-all duration-200 cursor-pointer ${
              activeTab === 'home'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Beranda
          </button>
          <button
            id="nav-link-catalog"
            onClick={() => handleNavClick('catalog')}
            className={`font-label-sm text-[13px] tracking-wider uppercase transition-all duration-200 cursor-pointer ${
              activeTab === 'catalog'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Katalog
          </button>
          <button
            id="nav-link-dashboard"
            onClick={() => handleNavClick('dashboard')}
            className={`font-label-sm text-[13px] tracking-wider uppercase transition-all duration-200 cursor-pointer ${
              activeTab === 'dashboard'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Dashboard
          </button>
        </nav>

        {/* Trailing Actions (Search & Account) */}
        <div className="flex items-center space-x-3">
          {/* Header Search */}
          <form
            onSubmit={onSearchSubmit}
            className="hidden lg:flex items-center bg-[#161922] border border-white/10 rounded-md px-3 py-1.5 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-colors w-60"
          >
            <span className="material-symbols-outlined text-slate-400 mr-2 text-[18px]">
              search
            </span>
            <input
              id="header-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none focus:outline-none w-full p-0 font-body-md text-[13px] text-white placeholder:text-slate-500"
              placeholder="Cari buku atau penulis..."
              type="text"
            />
          </form>

          {/* User Account / Profile Menu */}
          <div className="relative">
            <button
              id="nav-account-btn"
              onClick={() => {
                if (user) {
                  setShowUserDropdown(!showUserDropdown);
                } else {
                  onOpenLogin();
                }
              }}
              className="p-1.5 px-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-md border border-white/10 transition-colors cursor-pointer flex items-center gap-2 group text-sm"
              title={user ? user.name : 'Masuk ke Akun'}
            >
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white/20">
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="hidden sm:inline font-mono text-[12px] text-slate-200">
                    {user.name.split(' ')[0]}
                  </span>
                </div>
              ) : (
                <span className="flex items-center gap-1.5 text-[12px] font-label-sm uppercase tracking-wider text-blue-400">
                  <span className="material-symbols-outlined text-[18px]">account_circle</span>
                  <span>Masuk</span>
                </span>
              )}
            </button>

            {/* User Dropdown */}
            {showUserDropdown && user && (
              <div className="absolute right-0 mt-2 w-60 bg-[#161922] border border-white/10 rounded-lg shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-3 border-b border-white/5">
                  <p className="font-semibold text-[14px] text-white leading-tight">
                    {user.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-400 mt-0.5">{user.memberId}</p>
                </div>
                <button
                  id="dropdown-dashboard-btn"
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full text-left px-4 py-2.5 text-[13px] text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-blue-400">
                    dashboard
                  </span>
                  Dashboard Anggota
                </button>
                <button
                  id="dropdown-switch-user"
                  onClick={() => {
                    setShowUserDropdown(false);
                    onOpenLogin();
                  }}
                  className="w-full text-left px-4 py-2.5 text-[13px] text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-2.5 transition-colors border-t border-white/5"
                >
                  <span className="material-symbols-outlined text-[18px] text-slate-400">
                    sync_alt
                  </span>
                  Ganti Akun / Keluar
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            id="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-md cursor-pointer border border-white/10"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F1117] border-b border-white/10 px-6 py-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <form onSubmit={onSearchSubmit} className="relative mb-2">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px]">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul, penulis, kategori..."
              className="w-full pl-10 pr-4 py-2 bg-[#161922] border border-white/10 rounded-md text-[13px] text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </form>
          <div className="flex flex-col space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left py-2 font-label-sm text-[13px] uppercase tracking-wider ${
                activeTab === 'home'
                  ? 'text-blue-400 font-bold border-l-2 border-blue-500 pl-3'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => handleNavClick('catalog')}
              className={`text-left py-2 font-label-sm text-[13px] uppercase tracking-wider ${
                activeTab === 'catalog'
                  ? 'text-blue-400 font-bold border-l-2 border-blue-500 pl-3'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Katalog
            </button>
            <button
              onClick={() => handleNavClick('dashboard')}
              className={`text-left py-2 font-label-sm text-[13px] uppercase tracking-wider ${
                activeTab === 'dashboard'
                  ? 'text-blue-400 font-bold border-l-2 border-blue-500 pl-3'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Dashboard Anggota
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
