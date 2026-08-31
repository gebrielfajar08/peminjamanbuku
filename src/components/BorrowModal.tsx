import React, { useState } from 'react';
import { Book, UserProfile } from '../types';

interface BorrowModalProps {
  book: Book | null;
  user: UserProfile | null;
  onClose: () => void;
  onConfirmBorrow: (book: Book, durationDays: number, format: 'Fisik' | 'Digital') => void;
}

export const BorrowModal: React.FC<BorrowModalProps> = ({
  book,
  user,
  onClose,
  onConfirmBorrow,
}) => {
  const [duration, setDuration] = useState<number>(14);
  const [format, setFormat] = useState<'Fisik' | 'Digital'>('Fisik');
  const [agreeTerms, setAgreeTerms] = useState<boolean>(true);

  if (!book) return null;

  const returnDate = new Date();
  returnDate.setDate(returnDate.getDate() + duration);
  const formattedReturnDate = returnDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleConfirm = () => {
    onConfirmBorrow(book, duration, format);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#161922] rounded-xl max-w-lg w-full overflow-hidden shadow-2xl border border-white/10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#0F1117] px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-400">menu_book</span>
            <h3 className="font-headline-md text-[17px] text-white font-bold">
              Konfirmasi Peminjaman Buku
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white rounded p-1 transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Book Info Card */}
          <div className="flex gap-4 p-3.5 bg-[#0F1117] rounded-lg border border-white/10">
            <div className="w-16 h-24 rounded overflow-hidden shrink-0 shadow-sm border border-white/10">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="inline-block px-2 py-0.5 bg-white/5 border border-white/5 text-slate-400 text-[10px] font-mono uppercase tracking-wider rounded w-fit mb-1">
                {book.category[0]}
              </span>
              <h4 className="font-headline-md text-[16px] text-white font-bold leading-snug">
                {book.title}
              </h4>
              <p className="text-[13px] text-slate-400 mt-0.5">{book.author}</p>
              <p className="text-[11px] font-mono text-slate-500 mt-1">
                {book.location || 'Rak Utama'} • {book.availableCopies} Salinan Tersedia
              </p>
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              Format Peminjaman
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormat('Fisik')}
                className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  format === 'Fisik'
                    ? 'border-blue-500 bg-blue-500/10 text-white font-semibold ring-1 ring-blue-500'
                    : 'border-white/10 bg-[#0F1117] text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] text-blue-400">book</span>
                <div>
                  <div className="text-[13px] text-white">Buku Fisik</div>
                  <div className="text-[11px] text-slate-500">Ambil di Meja Layanan</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setFormat('Digital')}
                className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all cursor-pointer ${
                  format === 'Digital'
                    ? 'border-blue-500 bg-blue-500/10 text-white font-semibold ring-1 ring-blue-500'
                    : 'border-white/10 bg-[#0F1117] text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] text-blue-400">auto_stories</span>
                <div>
                  <div className="text-[13px] text-white">E-Book Reader</div>
                  <div className="text-[11px] text-slate-500">Akses di Ruang Digital</div>
                </div>
              </button>
            </div>
          </div>

          {/* Loan Duration */}
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              Durasi Peminjaman
            </label>
            <div className="flex items-center gap-2">
              {[7, 14, 21].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setDuration(days)}
                  className={`flex-1 py-2 px-3 rounded-md border text-[13px] font-mono transition-all cursor-pointer ${
                    duration === days
                      ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-sm'
                      : 'bg-[#0F1117] border-white/10 text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {days} Hari
                </button>
              ))}
            </div>
          </div>

          {/* Loan Summary */}
          <div className="bg-[#0F1117] p-3.5 rounded-lg text-[13px] text-slate-300 space-y-1.5 border border-white/10">
            <div className="flex justify-between">
              <span className="text-slate-500">Peminjam:</span>
              <span className="font-semibold text-white">
                {user ? user.name : 'Tamu (Budi Santoso)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Estimasi Jatuh Tempo:</span>
              <span className="font-mono font-semibold text-blue-400">{formattedReturnDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Biaya Layanan:</span>
              <span className="font-mono text-emerald-400">Gratis (Keanggotaan Aktif)</span>
            </div>
          </div>

          {/* Agreement Checkbox */}
          <label className="flex items-start gap-2.5 cursor-pointer text-[12px] text-slate-400">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="mt-0.5 rounded border-white/20 bg-[#0F1117] text-blue-600 focus:ring-blue-500"
            />
            <span>
              Saya bersedia mematuhi tata tertib perpustakaan dan mengembalikan buku sebelum batas waktu jatuh tempo.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 bg-[#0F1117] border-t border-white/10 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md border border-white/10 text-slate-300 font-label-sm text-[12px] uppercase tracking-wider hover:bg-white/5 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!agreeTerms}
            onClick={handleConfirm}
            className="px-6 py-2.5 bg-blue-600 text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors disabled:opacity-40 flex items-center gap-2 font-bold cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">check</span>
            Konfirmasi Pinjam
          </button>
        </div>
      </div>
    </div>
  );
};
