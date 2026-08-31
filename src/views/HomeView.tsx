import React, { useState } from 'react';
import { Book } from '../types';

interface HomeViewProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  onNavigateToCatalog: (categoryOrQuery?: string) => void;
  onOpenBorrowModal: (book: Book) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  books,
  onSelectBook,
  onNavigateToCatalog,
  onOpenBorrowModal,
  onShowToast,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Popular books
  const popularBooks = books.filter((b) => b.isPopular || ['gema-waktu-yang-hilang', 'seni-berpikir-tenang', 'jejak-kehidupan', 'kota-tanpa-nama', 'ruang-menyendiri'].includes(b.id));

  // Featured book
  const featuredBook = books.find((b) => b.id === 'di-balik-gunung-kabut') || books[0];
  const sideBook1 = books.find((b) => b.id === 'peta-bintang-navigasi') || books[1];
  const sideBook2 = books.find((b) => b.id === 'sistem-simbiosis') || books[2];

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onNavigateToCatalog(searchInput.trim());
    } else {
      onNavigateToCatalog();
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      onShowToast('Email Tidak Valid', 'Mohon masukkan alamat email yang benar.', 'warning');
      return;
    }
    onShowToast(
      'Berhasil Berlangganan!',
      `Terima kasih! Rekomendasi buku kurasi mingguan akan dikirimkan ke ${newsletterEmail}.`,
      'success'
    );
    setNewsletterEmail('');
  };

  return (
    <div className="w-full">
      {/* Hero Section with Search */}
      <section className="relative w-full h-[580px] min-h-[420px] flex flex-col items-center justify-center px-4 md:px-10 overflow-hidden geometric-grid-bg">
        {/* Subtle Geometric Ambient Lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] pointer-events-none rounded-full" />
        
        {/* Background Image with dark geometric blend */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center opacity-20 transform scale-102 transition-transform duration-1000 mix-blend-luminosity"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAm6A_fmeGK0qgnu29oisiB_wz_MYg-iBngyIo_pL6cmV-BjkkayGeC6GNsPptkSirUvFi9iErVXSMpatZMu0zifZBIHOOZX5p2AEYonbuThexWftdbkXn6uas4II4mHtcAwvPsBdV0WKHCsLv2s0OxN3LFBx8rat-Ju8JFBZPKGXcrTJwGyisCYVxxtM7jtzbuYrHCS_ffHBkhLyEgN_85Cxj_6OC4cCXruhqmL8zy5LFvU4foYmXsYg')`,
            }}
          />
          {/* Dark geometric gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0B10]/90 via-[#0A0B10]/80 to-[#0A0B10]" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-label-sm uppercase tracking-widest text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span>Digital Archive & Knowledge Center</span>
          </div>

          <h1 className="font-display-lg-mobile md:font-display-lg text-white tracking-tight">
            Presisi Literasi & Pengetahuan
          </h1>
          <p className="font-body-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Jelajahi ribuan koleksi buku ilmiah, sains, sastra klasik, hingga literatur modern dalam antarmuka digital yang terstruktur dan terukur.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleHeroSearch} className="relative mt-8 max-w-2xl mx-auto w-full group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-slate-400 group-focus-within:text-blue-400 transition-colors duration-200">
                search
              </span>
            </div>
            <input
              id="hero-search-input"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="block w-full pl-12 pr-28 py-3.5 bg-[#161922] border border-white/10 rounded-lg text-[15px] font-body-md text-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder:text-slate-500 shadow-xl transition-all duration-200"
              placeholder="Cari judul, penulis, atau topik buku..."
              type="text"
            />
            <button
              id="hero-search-submit"
              type="submit"
              className="absolute inset-y-1.5 right-1.5 px-6 bg-blue-600 text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors duration-200 cursor-pointer flex items-center justify-center font-bold shadow-md"
            >
              Cari
            </button>
          </form>
        </div>
      </section>

      {/* Section 1: Rekomendasi Buku Populer (Horizontal Scroll) */}
      <section className="py-16 max-w-[1280px] mx-auto px-4 md:px-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-slate-500 font-mono font-bold mb-1">
              Top Curations
            </div>
            <h2 className="font-headline-md text-[24px] text-white font-bold">
              Rekomendasi Buku Populer
            </h2>
            <p className="font-body-md text-[14px] text-slate-400 mt-0.5">
              Pilihan kurasi terpopuler untuk Anda minggu ini.
            </p>
          </div>
          <button
            id="view-all-popular-btn"
            onClick={() => onNavigateToCatalog()}
            className="hidden md:flex items-center space-x-1.5 font-label-sm text-[12px] uppercase tracking-wider text-blue-400 hover:text-blue-300 cursor-pointer group"
          >
            <span>Lihat Semua</span>
            <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar space-x-6 pb-6 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory">
          {popularBooks.map((book) => (
            <div key={book.id} className="flex-none w-[240px] md:w-[280px] snap-start">
              <article
                onClick={() => onSelectBook(book)}
                className="h-full bg-[#161922] border border-white/10 rounded-xl overflow-hidden book-card-transition book-card-shadow group relative flex flex-col cursor-pointer hover:border-blue-500/40"
              >
                <div className="relative w-full pt-[135%] bg-[#0F1117] p-5">
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="absolute top-5 left-5 right-5 bottom-5 w-[calc(100%-40px)] h-[calc(100%-40px)] object-cover rounded shadow-lg group-hover:scale-104 transition-transform duration-500"
                  />
                  {/* Status Chip */}
                  <div
                    className={`absolute top-4 right-4 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-sm shadow-xs border z-10 font-bold ${
                      book.status === 'Tersedia'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400 border-white/10'
                    }`}
                  >
                    {book.status}
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between bg-[#161922]">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 font-mono text-[10px] uppercase tracking-wider rounded mb-2.5">
                      {book.category[0]}
                    </span>
                    <h3 className="font-headline-md text-[17px] text-white leading-snug mb-1 line-clamp-2 group-hover:text-blue-400 transition-colors">
                      {book.title}
                    </h3>
                    <p className="font-body-md text-[13px] text-slate-400 line-clamp-1">
                      {book.author}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[12px] text-slate-400 flex items-center gap-1 font-mono">
                      <span className="material-symbols-outlined text-[15px] text-blue-400" data-filled="true">
                        star
                      </span>
                      {book.rating}
                    </span>
                    <span className="text-[11px] font-label-sm uppercase tracking-wider text-blue-400 group-hover:underline">
                      Detail &rarr;
                    </span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Buku Terbaru (Grid) */}
      <section className="py-16 bg-[#0F1117] border-t border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10">
          <div className="flex justify-between items-end mb-10">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-slate-500 font-mono font-bold mb-1">
                Recent Additions
              </div>
              <h2 className="font-headline-md text-[24px] text-white font-bold">
                Buku Terbaru
              </h2>
              <p className="font-body-md text-[14px] text-slate-400 mt-0.5">
                Koleksi dan literatur mutakhir dalam sistem katalog digital.
              </p>
            </div>
          </div>

          {/* Bento-style Asymmetric Grid for Latest Books */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Featured Large Card */}
            <div className="md:col-span-8 bg-[#161922] border border-white/10 rounded-xl overflow-hidden book-card-shadow transition-all duration-300 hover:border-white/20">
              <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-2/5 p-8 bg-[#0A0B10] flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
                  <div
                    onClick={() => onSelectBook(featuredBook)}
                    className="relative w-full aspect-[2/3] max-w-[200px] shadow-2xl rounded overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={featuredBook.coverUrl}
                      alt={featuredBook.title}
                      className="absolute inset-0 w-full h-full object-cover rounded group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 font-mono text-[11px] uppercase tracking-wider rounded-sm font-bold">
                      Rilisan Unggulan
                    </span>
                    <span className="text-slate-500 font-mono text-[11px] uppercase">
                      • Baru Ditambahkan
                    </span>
                  </div>
                  <h3
                    onClick={() => onSelectBook(featuredBook)}
                    className="font-headline-md text-[24px] text-white mb-2 leading-tight cursor-pointer hover:text-blue-400 transition-colors"
                  >
                    {featuredBook.title}
                  </h3>
                  <p className="font-body-md text-[14px] text-slate-400 mb-6 leading-relaxed">
                    {featuredBook.synopsis}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300">
                        <span className="material-symbols-outlined text-[18px]">person</span>
                      </div>
                      <div>
                        <p className="font-label-sm text-[12px] text-slate-200">
                          {featuredBook.author}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        id="featured-detail-btn"
                        onClick={() => onSelectBook(featuredBook)}
                        className="px-3.5 py-2 border border-white/10 text-slate-300 font-label-sm text-[12px] rounded-md hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                      >
                        Detail
                      </button>
                      <button
                        id="featured-borrow-btn"
                        onClick={() => onOpenBorrowModal(featuredBook)}
                        className="px-5 py-2 bg-blue-600 text-white font-label-sm text-[12px] rounded-md hover:bg-blue-500 transition-colors duration-200 cursor-pointer shadow-sm font-bold"
                      >
                        Pinjam
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Card 1 */}
            <div className="md:col-span-4 bg-[#161922] border border-white/10 rounded-xl p-6 flex flex-col book-card-shadow transition-all duration-300 hover:border-white/20">
              <div className="flex space-x-4 mb-4">
                <div
                  onClick={() => onSelectBook(sideBook1)}
                  className="w-20 h-32 bg-[#0A0B10] rounded shadow-md flex-shrink-0 relative overflow-hidden cursor-pointer group border border-white/10"
                >
                  <img
                    src={sideBook1.coverUrl}
                    alt={sideBook1.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 font-mono text-[10px] uppercase tracking-wider rounded mb-1.5">
                    {sideBook1.category[0]}
                  </span>
                  <h4
                    onClick={() => onSelectBook(sideBook1)}
                    className="font-headline-md text-[16px] text-white leading-snug mb-1 cursor-pointer hover:text-blue-400 transition-colors line-clamp-2"
                  >
                    {sideBook1.title}
                  </h4>
                  <p className="font-body-md text-[13px] text-slate-400">{sideBook1.author}</p>
                  <p className="text-[12px] text-slate-500 mt-1.5 line-clamp-2">
                    {sideBook1.synopsis}
                  </p>
                </div>
              </div>
              <button
                id="side-book-1-detail-btn"
                onClick={() => onSelectBook(sideBook1)}
                className="mt-auto w-full py-2 border border-white/10 text-slate-300 hover:text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-white/5 transition-colors duration-200 cursor-pointer text-center"
              >
                Lihat Detail
              </button>
            </div>

            {/* Side Card 2 */}
            <div className="md:col-span-4 bg-[#161922] border border-white/10 rounded-xl p-6 flex flex-col book-card-shadow transition-all duration-300 hover:border-white/20">
              <div className="flex space-x-4 mb-4">
                <div
                  onClick={() => onSelectBook(sideBook2)}
                  className="w-20 h-32 bg-[#0A0B10] rounded shadow-md flex-shrink-0 relative overflow-hidden cursor-pointer group border border-white/10"
                >
                  <img
                    src={sideBook2.coverUrl}
                    alt={sideBook2.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 font-mono text-[10px] uppercase tracking-wider rounded mb-1.5">
                    {sideBook2.category[0]}
                  </span>
                  <h4
                    onClick={() => onSelectBook(sideBook2)}
                    className="font-headline-md text-[16px] text-white leading-snug mb-1 cursor-pointer hover:text-blue-400 transition-colors line-clamp-2"
                  >
                    {sideBook2.title}
                  </h4>
                  <p className="font-body-md text-[13px] text-slate-400">{sideBook2.author}</p>
                  <p className="text-[12px] text-slate-500 mt-1.5 line-clamp-2">
                    {sideBook2.synopsis}
                  </p>
                </div>
              </div>
              <button
                id="side-book-2-detail-btn"
                onClick={() => onSelectBook(sideBook2)}
                className="mt-auto w-full py-2 border border-white/10 text-slate-300 hover:text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-white/5 transition-colors duration-200 cursor-pointer text-center"
              >
                Lihat Detail
              </button>
            </div>

            {/* Wide Info Card (Newsletter) */}
            <div className="md:col-span-8 bg-gradient-to-r from-[#161922] via-[#1a1e2c] to-[#161922] border border-white/10 text-white rounded-xl p-8 relative overflow-hidden flex flex-col justify-center shadow-lg">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <svg width="140" height="140" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="0.5">
                  <circle cx="50" cy="50" r="40" />
                  <path d="M10 50h80M50 10v80" />
                </svg>
              </div>
              <div className="relative z-10 md:w-4/5">
                <div className="text-[11px] uppercase tracking-widest text-blue-400 font-mono font-bold mb-1">
                  Newsletter & Updates
                </div>
                <h3 className="font-headline-md text-[22px] mb-1.5 font-bold">
                  Daftar Buletin Kurasi Digital
                </h3>
                <p className="font-body-md text-[13px] text-slate-400 mb-5 leading-relaxed">
                  Dapatkan intisari buku terbaru, indeks literatur populer, dan rilisan arsip langsung ke email Anda.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="newsletter-email-input"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="px-4 py-2 bg-slate-900/80 border border-white/10 rounded-md text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 flex-1 font-body-md text-[13px]"
                    placeholder="name@example.com"
                    type="email"
                  />
                  <button
                    id="newsletter-submit-btn"
                    type="submit"
                    className="px-5 py-2 bg-blue-600 text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors duration-200 whitespace-nowrap cursor-pointer font-bold shadow-sm"
                  >
                    Berlangganan
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
