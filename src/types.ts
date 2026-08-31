export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  category: string[];
  status: 'Tersedia' | 'Dipinjam';
  synopsis: string;
  rating: number;
  reviewCount: number;
  availableCopies: number;
  location: string;
  publishedYear?: number;
  pages?: number;
  publisher?: string;
  isbn?: string;
  isPopular?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface BorrowedBookItem {
  id: string;
  bookId: string;
  title: string;
  author: string;
  coverUrl: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Dipinjam' | 'Terlambat' | 'Selesai' | 'Selesai (Terlambat)';
  fineAmount?: number;
  renewalCount: number;
}

export interface UserProfile {
  id: string;
  name: string;
  memberId: string;
  joinDate: string;
  avatarUrl: string;
  email: string;
  fineTotal: number;
  activeBorrowsCount: number;
  historyCount: number;
}

export type ActiveTab = 'home' | 'catalog' | 'dashboard' | 'detail' | 'login';
