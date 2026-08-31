import React, { useState } from 'react';
import { Book } from '../types';

interface BookDetailViewProps {
  book: Book;
  onBack: () => void;
  onOpenBorrowModal: (book: Book) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

interface UserReview {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export const BookDetailView: React.FC<BookDetailViewProps> = ({
  book,
  onBack,
  onOpenBorrowModal,
  onShowToast,
}) => {
  const isAvailable = book.status === 'Tersedia';
  const [isFavorited, setIsFavorited] = useState<boolean>(false);

  // Reviews state
  const [reviews, setReviews] = useState<UserReview[]>([
    {
      id: 'rev-1',
      name: 'Dewi Lestari',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSIeeJqlFRjd9kSemX1NGbDhQxOLbe3_391vkzGH23qIeUwTscRCY8qfQV5R4EFVg-JE_xopqDa1HzAq0fUMbwI3ofzdRN6nTkrz2yrqzQ0pAKb0Fl7NbanovqJu6huM8WCqNLAdq1sfAwxUBLZV8tMz4fhT5Pxp_-IdbXjcgXn62MG9iH0yUKvP5Wg1TpehOrH1gLEckh87bkho7VQC2W-EQu0ciVh-gZa97Dten9E6RYp2GmT3ru2Q',
      rating: 5,
      date: '2 minggu yang lalu',
      comment: 'Karya agung yang tidak pernah lekang oleh waktu. Setiap bab membawa refleksi yang begitu dalam tentang kemanusiaan dan kebebasan batin.',
    },
    {
      id: 'rev-2',
      name: 'Ahmad Fauzi',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCQj0WR3AHfXx3s-evlO3xI4whZ9wR0H2N6bywzPuSCT5HC90I7s2RWje6Ia5A2mVGkPjmNFLRfVJvBhL0WOwF0mm77xkaW-Kp1_z_nNuxe7W9RPCXinBeNFwLTSBwdHvd2RbmpGuvm0axAkWPb4-XqonyQqH2hhVYZlF9-qEXensQBie-0MHFWJJB4z_Mfu4a_fd6LaD89uDHV5k3SjqffKi91B4PwbVSHftFyLMLELhiJ-Tys_TcuQ',
      rating: 5,
      date: '1 bulan yang lalu',
      comment: 'Kualitas cetak dan salinan fisik di perpustakaan PustakaKita sangat terawat. Pengalaman membaca yang luar biasa menenangkan.',
    },
  ]);

  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [showReviewForm, setShowReviewForm] = useState<boolean>(false);

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited);
    onShowToast(
      !isFavorited ? 'Ditambahkan ke Favorit' : 'Dihapus dari Favorit',
      `"${book.title}" ${!isFavorited ? 'telah disimpan ke koleksi favorit Anda' : 'telah dihapus dari daftar favorit'}.`,
      'info'
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newRev: UserReview = {
      id: `rev-${Date.now()}`,
      name: 'Budi Santoso',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSIeeJqlFRjd9kSemX1NGbDhQxOLbe3_391vkzGH23qIeUwTscRCY8qfQV5R4EFVg-JE_xopqDa1HzAq0fUMbwI3ofzdRN6nTkrz2yrqzQ0pAKb0Fl7NbanovqJu6huM8WCqNLAdq1sfAwxUBLZV8tMz4fhT5Pxp_-IdbXjcgXn62MG9iH0yUKvP5Wg1TpehOrH1gLEckh87bkho7VQC2W-EQu0ciVh-gZa97Dten9E6RYp2GmT3ru2Q',
      rating: newRating,
      date: 'Baru saja',
      comment: newComment.trim(),
    };

    setReviews([newRev, ...reviews]);
    setNewComment('');
    setShowReviewForm(false);
    onShowToast('Ulasan Dikirim', 'Terima kasih telah membagikan ulasan Anda!', 'success');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8 animate-in fade-in duration-200">
      {/* Back Button */}
      <button
        id="book-detail-back-btn"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 font-label-sm text-[12px] uppercase tracking-wider text-slate-400 hover:text-white transition-colors mb-8 cursor-pointer group"
      >
        <span className="material-symbols-outlined text-[18px] group-hover:-translate-x-1 transition-transform">
          arrow_back
        </span>
        <span>Kembali ke Katalog</span>
      </button>

      {/* Main Book Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        {/* Left Column: Cover & Quick Specs */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-sm aspect-[3/4] bg-[#0F1117] rounded-xl p-6 border border-white/10 shadow-2xl flex items-center justify-center">
            <img
              src={book.coverUrl}
              alt={book.title}
              className="w-full h-full object-cover rounded shadow-lg"
            />
            {/* Status Pill Badge */}
            <div
              className={`absolute top-6 right-6 font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-sm shadow-md border z-10 font-bold ${
                isAvailable
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-slate-800 text-slate-400 border-white/10'
              }`}
            >
              {book.status}
            </div>
          </div>

          {/* Book Metadata Box */}
          <div className="w-full max-w-sm mt-6 bg-[#0F1117] rounded-xl p-5 border border-white/10 text-[13px] text-slate-300 space-y-2.5">
            <div className="flex justify-between pb-2 border-b border-white/5">
              <span className="text-slate-500 font-mono text-[12px]">Tahun Terbit:</span>
              <span className="font-mono text-white">{book.publishedYear || 2023}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-white/5">
              <span className="text-slate-500 font-mono text-[12px]">Jumlah Halaman:</span>
              <span className="font-mono text-white">{book.pages || 320} hlm</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-white/5">
              <span className="text-slate-500 font-mono text-[12px]">Penerbit:</span>
              <span className="font-medium text-white">{book.publisher || 'PustakaKita Press'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-mono text-[12px]">ISBN:</span>
              <span className="font-mono text-blue-400">{book.isbn || '978-602-0012-34-5'}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Synopsis, Availability, Actions */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 mb-3">
            {book.category.map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-0.5 bg-white/5 border border-white/10 text-slate-300 font-mono text-[11px] uppercase tracking-wider rounded"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Title & Author */}
          <h1 className="font-headline-md text-[32px] md:text-[40px] text-white font-bold leading-tight mb-2">
            {book.title}
          </h1>
          <p className="font-body-lg text-[16px] text-slate-400 mb-4">
            oleh <span className="font-semibold text-slate-200">{book.author}</span>
          </p>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
            <div className="flex items-center text-blue-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-[20px]"
                  data-filled={i < Math.floor(book.rating)}
                >
                  star
                </span>
              ))}
            </div>
            <span className="font-mono font-bold text-[15px] text-white">
              {book.rating} / 5.0
            </span>
            <span className="text-slate-500 font-mono text-[13px]">
              • {book.reviewCount} Ulasan Pembaca
            </span>
          </div>

          {/* Synopsis */}
          <div className="mb-8">
            <h3 className="font-headline-md text-[16px] uppercase tracking-wider text-slate-400 font-bold mb-3">
              Sinopsis
            </h3>
            <p className="font-body-md text-[15px] text-slate-300 leading-relaxed whitespace-pre-line">
              {book.synopsis}
            </p>
          </div>

          {/* Availability Status Card */}
          <div className="bg-[#161922] border border-white/10 rounded-xl p-5 mb-8 space-y-3 shadow-sm">
            <div className="flex items-center gap-3">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'
                }`}
              />
              <span className="font-semibold text-[14px] text-white">
                {isAvailable
                  ? `${book.availableCopies} Buku Tersedia untuk Dipinjam`
                  : 'Buku Sedang Tidak Tersedia (Semua Salinan Dipinjam)'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[13px] text-slate-400 pt-2 border-t border-white/5">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-blue-400">
                  location_on
                </span>
                <span>{book.location || 'Rak Utama, Lantai 1'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-blue-400">
                  verified_user
                </span>
                <span>Dapat dipinjam 14 Hari (Gratis)</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              id="detail-borrow-btn"
              disabled={!isAvailable}
              onClick={() => onOpenBorrowModal(book)}
              className={`px-8 py-3 rounded-md font-label-sm text-[13px] uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md font-bold ${
                isAvailable
                  ? 'bg-blue-600 text-white hover:bg-blue-500'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">menu_book</span>
              <span>{isAvailable ? 'Pinjam Buku Ini' : 'Buku Sedang Dipinjam'}</span>
            </button>

            <button
              id="detail-favorite-btn"
              onClick={handleToggleFavorite}
              className={`px-6 py-3 rounded-md font-label-sm text-[13px] uppercase tracking-wider border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                isFavorited
                  ? 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                  : 'border-white/10 bg-[#161922] text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                data-filled={isFavorited}
              >
                favorite
              </span>
              <span>{isFavorited ? 'Tersimpan di Favorit' : 'Simpan ke Favorit'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reviews & Community Section */}
      <section className="pt-12 border-t border-white/10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-slate-500 font-mono font-bold mb-1">
              Reader Reflections
            </div>
            <h2 className="font-headline-md text-[20px] text-white font-bold">
              Ulasan Pembaca ({reviews.length})
            </h2>
            <p className="font-body-md text-[13px] text-slate-400">
              Refleksi dan pandangan dari sesama anggota komunitas perpustakaan
            </p>
          </div>
          <button
            id="write-review-toggle-btn"
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-4 py-2 border border-white/10 text-slate-200 font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-white/5 transition-colors cursor-pointer"
          >
            {showReviewForm ? 'Batal Menulis' : 'Tulis Ulasan'}
          </button>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <form
            onSubmit={handleAddReview}
            className="bg-[#161922] border border-white/10 rounded-xl p-6 mb-8 shadow-sm animate-in slide-in-from-top-2 duration-150"
          >
            <h3 className="font-headline-md text-[15px] text-white font-semibold mb-3">
              Bagikan Pengalaman Membaca Anda
            </h3>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[12px] font-mono uppercase text-slate-400">Beri Bintang:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="text-blue-400 hover:scale-110 transition-transform"
                  >
                    <span className="material-symbols-outlined text-[24px]" data-filled={star <= newRating}>
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              id="new-review-textarea"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Tuliskan catatan, kesan, atau petikan berharga dari buku ini..."
              rows={3}
              className="w-full p-3 bg-[#0F1117] border border-white/10 rounded-md text-[14px] text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 mb-3"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors cursor-pointer font-bold"
              >
                Kirim Ulasan
              </button>
            </div>
          </form>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#161922] border border-white/10 rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-8 h-8 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="font-semibold text-[13px] text-white">{rev.name}</h4>
                    <span className="text-[11px] font-mono text-slate-500">{rev.date}</span>
                  </div>
                </div>
                <div className="flex items-center text-blue-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[16px]" data-filled="true">
                      star
                    </span>
                  ))}
                </div>
              </div>
              <p className="font-body-md text-[13px] text-slate-300 leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
