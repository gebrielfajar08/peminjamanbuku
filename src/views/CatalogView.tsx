import React, { useState, useMemo } from 'react';
import { Book } from '../types';

interface CatalogViewProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  onOpenBorrowModal: (book: Book) => void;
  initialSearchQuery?: string;
  initialCategory?: string;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  books,
  onSelectBook,
  onOpenBorrowModal,
  initialSearchQuery = '',
  initialCategory,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [availabilityFilter, setAvailabilityFilter] = useState<'Semua' | 'Tersedia' | 'Dipinjam'>('Semua');
  const [authorSearch, setAuthorSearch] = useState<string>('');
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'title-asc' | 'rating'>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  const ITEMS_PER_PAGE = 6;

  // Extract all categories
  const allCategories = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => b.category.forEach((c) => set.add(c)));
    return Array.from(set).sort();
  }, [books]);

  // Extract all authors
  const allAuthors = useMemo(() => {
    const set = new Set<string>();
    books.forEach((b) => set.add(b.author));
    return Array.from(set).sort();
  }, [books]);

  const filteredAuthors = useMemo(() => {
    if (!authorSearch.trim()) return allAuthors;
    return allAuthors.filter((a) =>
      a.toLowerCase().includes(authorSearch.toLowerCase())
    );
  }, [allAuthors, authorSearch]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const toggleAuthor = (author: string) => {
    setSelectedAuthors((prev) =>
      prev.includes(author) ? prev.filter((a) => a !== author) : [...prev, author]
    );
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setAvailabilityFilter('Semua');
    setSelectedAuthors([]);
    setSearchQuery('');
    setAuthorSearch('');
    setCurrentPage(1);
  };

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = book.title.toLowerCase().includes(q);
          const matchesAuthor = book.author.toLowerCase().includes(q);
          const matchesCat = book.category.some((c) => c.toLowerCase().includes(q));
          if (!matchesTitle && !matchesAuthor && !matchesCat) return false;
        }

        // Category filter
        if (selectedCategories.length > 0) {
          const hasCategory = selectedCategories.some((c) => book.category.includes(c));
          if (!hasCategory) return false;
        }

        // Availability filter
        if (availabilityFilter !== 'Semua') {
          if (book.status !== availabilityFilter) return false;
        }

        // Author filter
        if (selectedAuthors.length > 0) {
          if (!selectedAuthors.includes(book.author)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return (b.publishedYear || 2020) - (a.publishedYear || 2020);
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
        return b.reviewCount - a.reviewCount; // 'popular'
      });
  }, [books, searchQuery, selectedCategories, availabilityFilter, selectedAuthors, sortBy]);

  // Paginated books
  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE) || 1;
  const paginatedBooks = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredBooks.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBooks, currentPage]);

  const activeFiltersCount =
    selectedCategories.length +
    selectedAuthors.length +
    (availabilityFilter !== 'Semua' ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-slate-500 font-mono font-bold mb-1">
            Library Index
          </div>
          <h1 className="font-display-lg-mobile md:font-headline-md text-[32px] font-bold text-white">
            Katalog Buku
          </h1>
          <p className="font-body-md text-[14px] text-slate-400 mt-1">
            Menampilkan <span className="font-mono font-bold text-blue-400">{filteredBooks.length}</span> koleksi buku terdaftar dalam arsip
          </p>
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-filter-btn"
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-1.5 px-4 py-2 bg-[#161922] border border-white/10 rounded-md text-[13px] font-label-sm text-slate-200"
          >
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            <span>Filter {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>

          <div className="flex items-center gap-2 bg-[#161922] border border-white/10 rounded-md px-3 py-1.5 shadow-sm">
            <span className="text-[12px] font-mono text-slate-400">Urutkan:</span>
            <select
              id="catalog-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-[13px] font-label-sm text-white focus:outline-none cursor-pointer pr-1"
            >
              <option value="popular" className="bg-[#161922] text-white">Paling Populer</option>
              <option value="rating" className="bg-[#161922] text-white">Rating Tertinggi</option>
              <option value="newest" className="bg-[#161922] text-white">Koleksi Terbaru</option>
              <option value="title-asc" className="bg-[#161922] text-white">Judul (A - Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Sidebar Filter (Desktop) */}
        <aside className="hidden md:block md:col-span-3 space-y-6 pr-2">
          <div className="bg-[#0F1117] border border-white/10 rounded-xl p-5 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <h2 className="font-headline-md text-[16px] text-white font-bold">
                Filter Koleksi
              </h2>
              {activeFiltersCount > 0 && (
                <button
                  id="reset-filters-btn"
                  onClick={resetFilters}
                  className="text-[11px] font-mono text-rose-400 hover:underline cursor-pointer"
                >
                  Reset ({activeFiltersCount})
                </button>
              )}
            </div>

            {/* Search Box in Sidebar */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Pencarian Kata Kunci
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px]">
                  search
                </span>
                <input
                  id="sidebar-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul / penulis..."
                  className="w-full pl-9 pr-3 py-2 bg-[#161922] border border-white/10 rounded-md text-[13px] text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                  >
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                )}
              </div>
            </div>

            {/* Kategori Filter */}
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                Kategori
              </h3>
              <div className="space-y-2 max-h-52 overflow-y-auto custom-scrollbar pr-2">
                {allCategories.map((cat) => {
                  const isSelected = selectedCategories.includes(cat);
                  const count = books.filter((b) => b.category.includes(cat)).length;
                  return (
                    <label
                      key={cat}
                      className="flex items-center justify-between text-[13px] text-slate-300 hover:text-white cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-white/20 bg-[#161922] text-blue-600 focus:ring-blue-500"
                        />
                        <span className={isSelected ? 'font-semibold text-blue-400' : ''}>
                          {cat}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 bg-white/5 border border-white/5 px-1.5 py-0.5 rounded">
                        {count}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Ketersediaan Filter */}
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                Ketersediaan
              </h3>
              <div className="space-y-2">
                {(['Semua', 'Tersedia', 'Dipinjam'] as const).map((status) => (
                  <label
                    key={status}
                    className="flex items-center gap-2.5 text-[13px] text-slate-300 cursor-pointer hover:text-white"
                  >
                    <input
                      type="radio"
                      name="availability"
                      checked={availabilityFilter === status}
                      onChange={() => {
                        setAvailabilityFilter(status);
                        setCurrentPage(1);
                      }}
                      className="text-blue-600 focus:ring-blue-500 bg-[#161922] border-white/20"
                    />
                    <span className={availabilityFilter === status ? 'font-semibold text-blue-400' : ''}>
                      {status === 'Semua' ? 'Semua Status' : status}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Penulis Filter with Sub-Search */}
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Penulis
              </h3>
              <div className="mb-2">
                <input
                  type="text"
                  value={authorSearch}
                  onChange={(e) => setAuthorSearch(e.target.value)}
                  placeholder="Cari nama penulis..."
                  className="w-full px-2.5 py-1.5 bg-[#161922] border border-white/10 rounded text-[12px] text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                {filteredAuthors.map((author) => {
                  const isSelected = selectedAuthors.includes(author);
                  return (
                    <label
                      key={author}
                      className="flex items-center gap-2.5 text-[13px] text-slate-300 cursor-pointer hover:text-white"
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleAuthor(author)}
                        className="rounded border-white/20 bg-[#161922] text-blue-600 focus:ring-blue-500"
                      />
                      <span className={`line-clamp-1 ${isSelected ? 'font-semibold text-blue-400' : ''}`}>
                        {author}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content Area: Book Grid */}
        <main className="col-span-1 md:col-span-9">
          {paginatedBooks.length === 0 ? (
            <div className="bg-[#161922] border border-white/10 rounded-2xl p-12 text-center my-8">
              <span className="material-symbols-outlined text-[48px] text-slate-500 mb-3">
                menu_book
              </span>
              <h3 className="font-headline-md text-[20px] text-white mb-2">
                Tidak ada buku yang cocok
              </h3>
              <p className="font-body-md text-[14px] text-slate-400 max-w-md mx-auto mb-6">
                Coba sesuaikan kata kunci pencarian atau bersihkan filter yang aktif untuk menemukan koleksi buku lainnya.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-blue-600 text-white font-label-sm text-[13px] uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors font-bold shadow-md"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedBooks.map((book) => {
                const isAvailable = book.status === 'Tersedia';
                return (
                  <article
                    key={book.id}
                    className="bg-[#161922] border border-white/10 rounded-xl overflow-hidden book-card-transition book-card-shadow flex flex-col group hover:border-blue-500/40"
                  >
                    {/* Cover Image Container */}
                    <div
                      onClick={() => onSelectBook(book)}
                      className="relative w-full pt-[130%] bg-[#0F1117] p-5 cursor-pointer overflow-hidden"
                    >
                      <img
                        src={book.coverUrl}
                        alt={book.title}
                        className="absolute top-5 left-5 right-5 bottom-5 w-[calc(100%-40px)] h-[calc(100%-40px)] object-cover rounded shadow-md group-hover:scale-104 transition-transform duration-500"
                      />
                      {/* Availability Badge */}
                      <div
                        className={`absolute top-4 right-4 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-sm shadow-xs border z-10 font-bold ${
                          isAvailable
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border-white/10'
                        }`}
                      >
                        {book.status}
                      </div>
                    </div>

                    {/* Book Metadata & Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between bg-[#161922]">
                      <div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {book.category.slice(0, 2).map((cat) => (
                            <span
                              key={cat}
                              className="px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 font-mono text-[10px] uppercase tracking-wider rounded"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                        <h3
                          onClick={() => onSelectBook(book)}
                          className="font-headline-md text-[17px] text-white leading-snug mb-1 cursor-pointer hover:text-blue-400 transition-colors line-clamp-1"
                        >
                          {book.title}
                        </h3>
                        <p className="font-body-md text-[13px] text-slate-400 line-clamp-1 mb-2">
                          {book.author}
                        </p>
                        <p className="text-[12px] text-slate-500 line-clamp-2 leading-relaxed mb-4">
                          {book.synopsis}
                        </p>
                      </div>

                      {/* Card Action Buttons */}
                      <div className="pt-3 border-t border-white/5 flex items-center gap-2">
                        <button
                          id={`catalog-detail-${book.id}`}
                          onClick={() => onSelectBook(book)}
                          className="flex-1 py-2 border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 font-label-sm text-[12px] uppercase tracking-wider rounded-md transition-colors text-center cursor-pointer"
                        >
                          Detail
                        </button>
                        <button
                          id={`catalog-borrow-${book.id}`}
                          disabled={!isAvailable}
                          onClick={() => onOpenBorrowModal(book)}
                          className={`flex-1 py-2 font-label-sm text-[12px] uppercase tracking-wider rounded-md transition-colors text-center cursor-pointer font-bold ${
                            isAvailable
                              ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-sm'
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
                          }`}
                        >
                          {isAvailable ? 'Pinjam' : 'Dipinjam'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 mt-12">
              <button
                id="catalog-prev-page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-2 border border-white/10 rounded-md disabled:opacity-30 hover:bg-white/5 transition-colors text-slate-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-9 h-9 rounded-md font-mono text-[12px] transition-colors cursor-pointer ${
                    currentPage === pageNum
                      ? 'bg-blue-600 text-white font-bold'
                      : 'border border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                id="catalog-next-page"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="p-2 border border-white/10 rounded-md disabled:opacity-30 hover:bg-white/5 transition-colors text-slate-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/70 backdrop-blur-xs md:hidden animate-in fade-in duration-150">
          <div className="bg-[#0F1117] border-r border-white/10 text-white w-4/5 max-w-sm h-full p-6 overflow-y-auto space-y-6 shadow-2xl animate-in slide-in-from-left duration-200">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <h3 className="font-headline-md text-[18px] font-bold text-white">
                Filter Katalog
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Mobile Categories */}
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">Kategori</h4>
              <div className="space-y-2">
                {allCategories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 text-[14px] text-slate-300">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                      className="rounded bg-[#161922] border-white/20 text-blue-600"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Mobile Availability */}
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">Ketersediaan</h4>
              <div className="space-y-2">
                {(['Semua', 'Tersedia', 'Dipinjam'] as const).map((status) => (
                  <label key={status} className="flex items-center gap-2 text-[14px] text-slate-300">
                    <input
                      type="radio"
                      name="mobile-availability"
                      checked={availabilityFilter === status}
                      onChange={() => setAvailabilityFilter(status)}
                      className="bg-[#161922] border-white/20 text-blue-600"
                    />
                    <span>{status}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 border border-white/10 text-rose-400 rounded-md text-[12px] font-label-sm uppercase tracking-wider"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-blue-600 text-white rounded-md text-[12px] font-label-sm uppercase tracking-wider font-bold"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
