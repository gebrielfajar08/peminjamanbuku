import React, { useState } from 'react';
import { BorrowedBookItem, UserProfile, Book } from '../types';

interface DashboardViewProps {
  user: UserProfile;
  borrowedBooks: BorrowedBookItem[];
  history: BorrowedBookItem[];
  onOpenFineModal: () => void;
  onExtendLoan: (loanId: string) => void;
  onReturnBook: (loanId: string) => void;
  onSelectBookByTitle?: (title: string) => void;
  onNavigateToCatalog: () => void;
  allBooks: Book[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  borrowedBooks,
  history,
  onOpenFineModal,
  onExtendLoan,
  onReturnBook,
  onSelectBookByTitle,
  onNavigateToCatalog,
  allBooks,
}) => {
  const [showAllHistory, setShowAllHistory] = useState<boolean>(false);

  const displayedHistory = showAllHistory ? history : history.slice(0, 3);

  const handleBookClick = (title: string) => {
    if (onSelectBookByTitle) {
      onSelectBookByTitle(title);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-10 space-y-10 animate-in fade-in duration-200">
      {/* 1. User Profile Summary Card */}
      <section className="bg-white border border-[#e4e2dd] rounded-2xl p-6 md:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-[#173124]/30 shadow-md">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-1">
              <h1 className="font-headline-md text-[26px] md:text-[30px] font-bold text-[#173124]">
                {user.name}
              </h1>
              <span className="px-2.5 py-0.5 bg-[#ccead6] text-[#062014] font-label-sm text-[11px] rounded-full font-semibold">
                Anggota Aktif
              </span>
            </div>
            <p className="font-body-md text-[14px] text-[#424844]">
              Anggota sejak {user.joinDate} • ID: <span className="font-semibold text-[#173124]">{user.memberId}</span>
            </p>
            <p className="text-[13px] text-[#727973] mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Stats Badges */}
        <div className="flex items-center gap-4">
          <div className="bg-[#f5f3ee] border border-[#e4e2dd] px-5 py-3 rounded-xl text-center min-w-[110px]">
            <span className="font-headline-md text-[24px] font-bold text-[#173124] block">
              {borrowedBooks.length}
            </span>
            <span className="font-label-sm text-[12px] text-[#424844] uppercase tracking-wider">
              Dipinjam
            </span>
          </div>
          <div className="bg-[#f5f3ee] border border-[#e4e2dd] px-5 py-3 rounded-xl text-center min-w-[110px]">
            <span className="font-headline-md text-[24px] font-bold text-[#173124] block">
              {history.length}
            </span>
            <span className="font-label-sm text-[12px] text-[#424844] uppercase tracking-wider">
              Riwayat
            </span>
          </div>
        </div>
      </section>

      {/* 2. Fine Status Alert (if fine > 0) */}
      {user.fineTotal > 0 && (
        <section className="bg-[#ffdad6] border border-[#f5b8b5] rounded-xl p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[#ba1a1a]/15 text-[#93000a] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]" data-filled="true">
                error
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-headline-md text-[18px] font-bold text-[#93000a]">
                  Status Denda: Rp {user.fineTotal.toLocaleString('id-ID')}
                </h3>
              </div>
              <p className="text-[14px] text-[#93000a]/90 font-body-md mt-0.5">
                Keterlambatan pengembalian buku 'Filosofi Teras'. Harap segera diselesaikan untuk kelancaran peminjaman berikutnya.
              </p>
            </div>
          </div>
          <button
            id="dashboard-pay-fine-btn"
            onClick={onOpenFineModal}
            className="px-6 py-2.5 bg-[#93000a] text-white font-label-sm text-[13px] rounded-lg hover:bg-[#ba1a1a] transition-colors whitespace-nowrap cursor-pointer shadow-xs font-bold"
          >
            Bayar Sekarang
          </button>
        </section>
      )}

      {/* 3. Buku yang Sedang Dipinjam */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-headline-md text-[22px] font-bold text-[#173124]">
              Buku yang Sedang Dipinjam
            </h2>
            <p className="font-body-md text-[14px] text-[#424844]">
              Pantau batas waktu jatuh tempo dan kelola masa peminjaman buku Anda
            </p>
          </div>
          {borrowedBooks.length < 3 && (
            <button
              onClick={onNavigateToCatalog}
              className="text-[13px] font-label-sm text-[#173124] hover:underline flex items-center gap-1"
            >
              <span>Pinjam Buku Lain</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          )}
        </div>

        {borrowedBooks.length === 0 ? (
          <div className="bg-white border border-[#e4e2dd] rounded-xl p-8 text-center">
            <span className="material-symbols-outlined text-[40px] text-[#727973] mb-2">
              auto_stories
            </span>
            <p className="font-headline-md text-[16px] text-[#173124]">
              Tidak ada buku yang sedang dipinjam
            </p>
            <p className="text-[13px] text-[#424844] mt-1 mb-4">
              Jelajahi koleksi kami dan temukan bacaan yang Anda sukai.
            </p>
            <button
              onClick={onNavigateToCatalog}
              className="px-5 py-2 bg-[#173124] text-white font-label-sm text-[13px] rounded-lg hover:bg-[#2d4739]"
            >
              Buka Katalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {borrowedBooks.map((item) => {
              const isOverdue = item.status === 'Terlambat';
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-xl p-5 flex flex-col justify-between book-card-shadow transition-all ${
                    isOverdue ? 'border-[#ba1a1a]/40 ring-1 ring-[#ba1a1a]/30' : 'border-[#e4e2dd]'
                  }`}
                >
                  <div>
                    {/* Status Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span
                        className={`font-label-sm text-[11px] px-2.5 py-1 rounded-full font-bold ${
                          isOverdue
                            ? 'bg-[#ffdad6] text-[#93000a] flex items-center gap-1'
                            : 'bg-[#f0eee9] text-[#173124]'
                        }`}
                      >
                        {isOverdue && (
                          <span className="material-symbols-outlined text-[14px]">warning</span>
                        )}
                        {item.status.toUpperCase()}
                      </span>
                      {item.renewalCount > 0 && (
                        <span className="text-[11px] text-[#727973]">
                          Diperpanjang {item.renewalCount}x
                        </span>
                      )}
                    </div>

                    {/* Book Info */}
                    <div className="flex gap-4 mb-4">
                      <div
                        onClick={() => handleBookClick(item.title)}
                        className="w-20 h-28 bg-[#f5f3ee] rounded-md overflow-hidden shrink-0 shadow-sm border border-[#e4e2dd] cursor-pointer group"
                      >
                        <img
                          src={item.coverUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h3
                          onClick={() => handleBookClick(item.title)}
                          className="font-headline-md text-[17px] text-[#1b1c19] font-bold leading-snug cursor-pointer hover:text-[#173124]"
                        >
                          {item.title}
                        </h3>
                        <p className="font-body-md text-[13px] text-[#424844]">{item.author}</p>
                        <div className="mt-2 text-[12px]">
                          <span className="text-[#727973]">Jatuh Tempo: </span>
                          <span
                            className={`font-semibold ${
                              isOverdue ? 'text-[#ba1a1a]' : 'text-[#173124]'
                            }`}
                          >
                            {item.dueDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#f0eee9] flex gap-2">
                    <button
                      id={`extend-btn-${item.id}`}
                      onClick={() => onExtendLoan(item.id)}
                      className="flex-1 py-2 border border-[#c2c8c2] text-[#173124] hover:bg-[#f5f3ee] font-label-sm text-[12px] rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Perpanjang
                    </button>
                    <button
                      id={`return-btn-${item.id}`}
                      onClick={() => onReturnBook(item.id)}
                      className="flex-1 py-2 bg-[#173124] text-white hover:bg-[#2d4739] font-label-sm text-[12px] rounded-lg transition-colors cursor-pointer text-center shadow-xs"
                    >
                      Kembalikan
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Riwayat Peminjaman Terakhir Table */}
      <section className="bg-white border border-[#e4e2dd] rounded-2xl p-6 md:p-8 shadow-xs">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="font-headline-md text-[20px] font-bold text-[#173124]">
              Riwayat Peminjaman Terakhir
            </h2>
            <p className="font-body-md text-[14px] text-[#424844]">
              Daftar buku yang telah Anda selesaikan dan kembalikan
            </p>
          </div>
          <button
            id="toggle-history-view-btn"
            onClick={() => setShowAllHistory(!showAllHistory)}
            className="font-label-sm text-[13px] text-[#173124] hover:underline cursor-pointer flex items-center gap-1"
          >
            <span>{showAllHistory ? 'Tampilkan Lebih Sedikit' : 'Selengkapnya'}</span>
            <span className="material-symbols-outlined text-[16px]">
              {showAllHistory ? 'expand_less' : 'arrow_forward'}
            </span>
          </button>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e4e2dd] text-[12px] font-label-sm text-[#727973] uppercase tracking-wider">
                <th className="py-3 px-4">Buku</th>
                <th className="py-3 px-4">Tanggal Pinjam</th>
                <th className="py-3 px-4">Tanggal Kembali</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0eee9] text-[14px]">
              {displayedHistory.map((hist) => (
                <tr key={hist.id} className="hover:bg-[#fbf9f4] transition-colors">
                  <td className="py-3.5 px-4 flex items-center gap-3">
                    <img
                      src={hist.coverUrl}
                      alt={hist.title}
                      className="w-10 h-14 object-cover rounded shadow-2xs border border-[#e4e2dd]"
                    />
                    <div>
                      <p className="font-semibold text-[#1b1c19] text-[14px]">{hist.title}</p>
                      <p className="text-[12px] text-[#727973]">{hist.author}</p>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-[#424844]">{hist.borrowDate}</td>
                  <td className="py-3.5 px-4 text-[#424844]">{hist.returnDate || '-'}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold ${
                        hist.status === 'Selesai'
                          ? 'bg-[#ccead6] text-[#062014]'
                          : 'bg-[#ffdad6] text-[#93000a]'
                      }`}
                    >
                      {hist.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
