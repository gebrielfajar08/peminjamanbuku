import React, { useState } from 'react';
import { ActiveTab, Book, BorrowedBookItem, UserProfile } from './types';
import {
  INITIAL_BOOKS,
  INITIAL_USER,
  INITIAL_BORROWED_BOOKS,
  INITIAL_HISTORY,
} from './data/mockData';
import { TopNavBar } from './components/TopNavBar';
import { Footer } from './components/Footer';
import { ToastContainer, ToastData } from './components/Toast';
import { BorrowModal } from './components/BorrowModal';
import { FinePaymentModal } from './components/FinePaymentModal';
import { HomeView } from './views/HomeView';
import { CatalogView } from './views/CatalogView';
import { BookDetailView } from './views/BookDetailView';
import { DashboardView } from './views/DashboardView';
import { LoginModal } from './views/LoginModal';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBookItem[]>(INITIAL_BORROWED_BOOKS);
  const [history, setHistory] = useState<BorrowedBookItem[]>(INITIAL_HISTORY);

  // Search state across screens
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [catalogSearchQuery, setCatalogSearchQuery] = useState<string>('');

  // Modals state
  const [bookToBorrow, setBookToBorrow] = useState<Book | null>(null);
  const [showFineModal, setShowFineModal] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  // Toast notification state
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = (
    title: string,
    message: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'info'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Navigation handlers
  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setActiveTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBookByTitle = (title: string) => {
    const found = books.find(
      (b) =>
        b.title.toLowerCase().includes(title.toLowerCase()) ||
        title.toLowerCase().includes(b.title.toLowerCase())
    );
    if (found) {
      handleSelectBook(found);
    } else {
      setCatalogSearchQuery(title);
      setActiveTab('catalog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToCatalog = (queryOrCategory?: string) => {
    if (queryOrCategory) {
      setCatalogSearchQuery(queryOrCategory);
      setGlobalSearchQuery(queryOrCategory);
    }
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearchQuery.trim()) {
      setCatalogSearchQuery(globalSearchQuery.trim());
      setActiveTab('catalog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Borrowing Logic
  const handleOpenBorrowModal = (book: Book) => {
    if (book.status !== 'Tersedia' || book.availableCopies <= 0) {
      addToast(
        'Buku Tidak Tersedia',
        'Semua salinan buku ini sedang dipinjam oleh anggota lain.',
        'warning'
      );
      return;
    }
    setBookToBorrow(book);
  };

  const handleConfirmBorrow = (
    book: Book,
    durationDays: number,
    format: 'Fisik' | 'Digital'
  ) => {
    const today = new Date();
    const returnDate = new Date();
    returnDate.setDate(today.getDate() + durationDays);

    const formattedToday = today.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const formattedDue = returnDate.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const newLoan: BorrowedBookItem = {
      id: `loan-${Date.now()}`,
      bookId: book.id,
      title: book.title,
      author: book.author,
      coverUrl: book.coverUrl,
      borrowDate: formattedToday,
      dueDate: formattedDue,
      status: 'Dipinjam',
      renewalCount: 0,
    };

    // Update borrowed books list
    setBorrowedBooks([newLoan, ...borrowedBooks]);

    // Update book inventory
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === book.id) {
          const nextCopies = Math.max(0, b.availableCopies - 1);
          return {
            ...b,
            availableCopies: nextCopies,
            status: nextCopies > 0 ? 'Tersedia' : 'Dipinjam',
          };
        }
        return b;
      })
    );

    // If currently viewing this book in detail, update selectedBook
    if (selectedBook && selectedBook.id === book.id) {
      const nextCopies = Math.max(0, selectedBook.availableCopies - 1);
      setSelectedBook({
        ...selectedBook,
        availableCopies: nextCopies,
        status: nextCopies > 0 ? 'Tersedia' : 'Dipinjam',
      });
    }

    setBookToBorrow(null);
    addToast(
      'Peminjaman Berhasil!',
      `Buku "${book.title}" (${format}) berhasil dipinjam hingga ${formattedDue}. Anda dapat melihatnya di Dashboard.`,
      'success'
    );
  };

  // Extending loan in dashboard
  const handleExtendLoan = (loanId: string) => {
    setBorrowedBooks((prev) =>
      prev.map((item) => {
        if (item.id === loanId) {
          const nextCount = item.renewalCount + 1;
          const [day, monthStr, year] = item.dueDate.split(' ');
          const months: { [key: string]: number } = {
            Jan: 0, Feb: 1, Mar: 2, Apr: 3, Mei: 4, Jun: 5,
            Jul: 6, Agu: 7, Sep: 8, Okt: 9, Nov: 10, Des: 11,
          };
          const curDate = new Date(parseInt(year, 10), months[monthStr] || 9, parseInt(day, 10));
          curDate.setDate(curDate.getDate() + 14);
          const newDueDate = curDate.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          });

          addToast(
            'Masa Pinjam Diperpanjang',
            `Batas pengembalian buku "${item.title}" diperpanjang hingga ${newDueDate}.`,
            'success'
          );

          return {
            ...item,
            dueDate: newDueDate,
            status: 'Dipinjam', // clears overdue status if extended
            renewalCount: nextCount,
          };
        }
        return item;
      })
    );
  };

  // Returning book in dashboard
  const handleReturnBook = (loanId: string) => {
    const loan = borrowedBooks.find((b) => b.id === loanId);
    if (!loan) return;

    const todayStr = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const isOverdue = loan.status === 'Terlambat';

    // Add to history
    const completedHistory: BorrowedBookItem = {
      ...loan,
      returnDate: todayStr,
      status: isOverdue ? 'Selesai (Terlambat)' : 'Selesai',
    };

    setHistory([completedHistory, ...history]);
    setBorrowedBooks(borrowedBooks.filter((b) => b.id !== loanId));

    // Increase copy in catalog
    setBooks((prev) =>
      prev.map((b) => {
        if (b.id === loan.bookId || b.title === loan.title) {
          return {
            ...b,
            availableCopies: b.availableCopies + 1,
            status: 'Tersedia',
          };
        }
        return b;
      })
    );

    addToast(
      'Buku Dikembalikan',
      `Terima kasih! Buku "${loan.title}" telah berhasil dikembalikan ke perpustakaan.`,
      'info'
    );
  };

  // Fine payment logic
  const handleConfirmFinePayment = (method: string) => {
    if (user) {
      setUser({
        ...user,
        fineTotal: 0,
      });
    }

    // Clear late status from borrowed books
    setBorrowedBooks((prev) =>
      prev.map((item) => {
        if (item.status === 'Terlambat') {
          return { ...item, status: 'Dipinjam' };
        }
        return item;
      })
    );

    setShowFineModal(false);
    addToast(
      'Pembayaran Berhasil!',
      'Denda keterlambatan sebesar Rp 5.000 telah lunas. Status keanggotaan Anda kembali normal.',
      'success'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0B10] text-[#E2E8F0]">
      {/* Top Navigation Bar */}
      <TopNavBar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        user={user}
        onOpenLogin={() => setShowLoginModal(true)}
        searchQuery={globalSearchQuery}
        setSearchQuery={setGlobalSearchQuery}
        onSearchSubmit={handleGlobalSearchSubmit}
      />

      {/* Main View Switching */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeView
            books={books}
            onSelectBook={handleSelectBook}
            onNavigateToCatalog={handleNavigateToCatalog}
            onOpenBorrowModal={handleOpenBorrowModal}
            onShowToast={addToast}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            books={books}
            onSelectBook={handleSelectBook}
            onOpenBorrowModal={handleOpenBorrowModal}
            initialSearchQuery={catalogSearchQuery}
          />
        )}

        {activeTab === 'detail' && selectedBook && (
          <BookDetailView
            book={selectedBook}
            onBack={() => setActiveTab('catalog')}
            onOpenBorrowModal={handleOpenBorrowModal}
            onShowToast={addToast}
          />
        )}

        {activeTab === 'dashboard' && user && (
          <DashboardView
            user={user}
            borrowedBooks={borrowedBooks}
            history={history}
            onOpenFineModal={() => setShowFineModal(true)}
            onExtendLoan={handleExtendLoan}
            onReturnBook={handleReturnBook}
            onSelectBookByTitle={handleSelectBookByTitle}
            onNavigateToCatalog={() => handleNavigateToCatalog()}
            allBooks={books}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer />

      {/* Borrow Confirmation Modal */}
      {bookToBorrow && (
        <BorrowModal
          book={bookToBorrow}
          user={user}
          onClose={() => setBookToBorrow(null)}
          onConfirmBorrow={handleConfirmBorrow}
        />
      )}

      {/* Fine Payment Modal */}
      {showFineModal && user && (
        <FinePaymentModal
          amount={user.fineTotal}
          onClose={() => setShowFineModal(false)}
          onConfirmPayment={handleConfirmFinePayment}
        />
      )}

      {/* Login & Registration Modal */}
      <LoginModal
        isOpen={showLoginModal}
        currentUser={user}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={(loggedUser) => {
          setUser(loggedUser);
          addToast('Selamat Datang!', `Berhasil masuk sebagai ${loggedUser.name}.`, 'success');
        }}
      />

      {/* Global Toast Alerts */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
};

export default App;
