import React, { useState } from 'react';
import { UserProfile } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
  currentUser: UserProfile | null;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  currentUser,
}) => {
  const [isRegisterMode, setIsRegisterMode] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('budi.santoso@student.pustakakita.id');
  const [password, setPassword] = useState<string>('••••••••');
  const [name, setName] = useState<string>('Budi Santoso');
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Harap isi alamat email dan kata sandi.');
      return;
    }

    // Authenticate user
    const loggedUser: UserProfile = {
      id: currentUser ? currentUser.id : 'user-budi-santoso',
      name: isRegisterMode ? name || 'Anggota Baru' : 'Budi Santoso',
      memberId: 'PK-2023-0492',
      joinDate: 'Jan 2023',
      avatarUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBSIeeJqlFRjd9kSemX1NGbDhQxOLbe3_391vkzGH23qIeUwTscRCY8qfQV5R4EFVg-JE_xopqDa1HzAq0fUMbwI3ofzdRN6nTkrz2yrqzQ0pAKb0Fl7NbanovqJu6huM8WCqNLAdq1sfAwxUBLZV8tMz4fhT5Pxp_-IdbXjcgXn62MG9iH0yUKvP5Wg1TpehOrH1gLEckh87bkho7VQC2W-EQu0ciVh-gZa97Dten9E6RYp2GmT3ru2Q',
      email: email,
      fineTotal: currentUser ? currentUser.fineTotal : 5000,
      activeBorrowsCount: currentUser ? currentUser.activeBorrowsCount : 3,
      historyCount: currentUser ? currentUser.historyCount : 42,
    };

    onLoginSuccess(loggedUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#e4e2dd] grid grid-cols-1 md:grid-cols-12 relative animate-in zoom-in-95 duration-200 max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 md:bg-white text-[#727973] hover:text-[#173124] flex items-center justify-center shadow-xs border border-[#e4e2dd]"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Left Visual Column */}
        <div className="hidden md:flex md:col-span-5 relative bg-[#173124] text-white p-10 flex-col justify-between overflow-hidden">
          {/* Macro Book Image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUAJ0pGVEvVu6SIcAMbZUfd0ZN145H-l8vqfa5TJFpupLwC4UAUZFjeInm1qI97Re9tDo_80MD9SCevYqY1_44aRXqul0bas1D1rx8skGIGYGRqE5VRS2gaL-HE39VUlAaUPwEufNGoNcJuVAOcFGNS5mN7X5aTi0stJ9VrcbLBnWKV0SGyUxJDbhaifaBuVI9nDzjnfzPIt2A037Oc3uHpMDlRjB8VmQG93b2zr5k60MRoePZxxsJ3g')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#173124] via-[#173124]/60 to-transparent" />

          {/* Left Top Brand */}
          <div className="relative z-10">
            <span className="font-headline-md text-[24px] font-bold text-white tracking-tight">
              PustakaKita
            </span>
          </div>

          {/* Left Bottom Message */}
          <div className="relative z-10 space-y-3">
            <h2 className="font-display-lg-mobile text-[32px] text-white leading-tight font-bold">
              Digital Sanctuary.
            </h2>
            <p className="font-body-md text-[14px] text-white/80 leading-relaxed">
              Discover a world of knowledge and serenity. A modern approach to classic reading.
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="col-span-1 md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-[#fbf9f4] overflow-y-auto">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div>
              <h3 className="font-headline-md text-[28px] text-[#173124] font-bold">
                {isRegisterMode ? 'Daftar Anggota Baru' : 'Selamat Datang'}
              </h3>
              <p className="font-body-md text-[14px] text-[#424844] mt-1">
                {isRegisterMode
                  ? 'Lengkapi data untuk bergabung dengan suaka perpustakaan digital.'
                  : 'Masukkan detail akun Anda untuk mengakses perpustakaan digital.'}
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 bg-[#ffdad6] text-[#93000a] rounded-lg text-[13px] border border-[#f5b8b5]">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegisterMode && (
                <div>
                  <label className="block text-[12px] font-label-sm uppercase tracking-wider text-[#424844] mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Budi Santoso"
                    className="w-full px-4 py-3 bg-white border border-[#c2c8c2] rounded-xl text-[14px] text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#173124] focus:border-[#173124]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[12px] font-label-sm uppercase tracking-wider text-[#424844] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-3 bg-white border border-[#c2c8c2] rounded-xl text-[14px] text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#173124] focus:border-[#173124]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-label-sm uppercase tracking-wider text-[#424844] mb-1.5">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white border border-[#c2c8c2] rounded-xl text-[14px] text-[#1b1c19] focus:outline-none focus:ring-2 focus:ring-[#173124] focus:border-[#173124]"
                />
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <label className="flex items-center gap-2 text-[#424844] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-[#c2c8c2] text-[#173124] focus:ring-[#173124]"
                  />
                  <span>Ingat saya</span>
                </label>
                <button
                  type="button"
                  onClick={() => alert('Fitur reset sandi telah dikirim ke email terdaftar.')}
                  className="text-[#173124] font-label-sm hover:underline"
                >
                  Lupa Password?
                </button>
              </div>

              <button
                id="login-submit-btn"
                type="submit"
                className="w-full py-3.5 bg-[#173124] text-white font-label-sm text-[14px] rounded-xl hover:bg-[#2d4739] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md font-bold"
              >
                <span>{isRegisterMode ? 'Daftar Sekarang' : 'Masuk ke Pustaka'}</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </form>

            {/* Quick Demo Login Option */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setEmail('budi.santoso@student.pustakakita.id');
                  setPassword('secret123');
                }}
                className="w-full py-2 border border-dashed border-[#c2c8c2] rounded-lg text-[12px] font-label-sm text-[#424844] hover:bg-[#f0eee9] transition-colors"
              >
                ⚡ Isi Cepat Akun Demo (Budi Santoso)
              </button>
            </div>

            {/* Switch between Login and Register */}
            <div className="text-center pt-2 text-[13px] text-[#424844]">
              {isRegisterMode ? (
                <>
                  Sudah punya akun?{' '}
                  <button
                    onClick={() => {
                      setIsRegisterMode(false);
                      setErrorMessage('');
                    }}
                    className="text-[#173124] font-semibold hover:underline"
                  >
                    Masuk Sekarang
                  </button>
                </>
              ) : (
                <>
                  Belum memiliki akun?{' '}
                  <button
                    onClick={() => {
                      setIsRegisterMode(true);
                      setErrorMessage('');
                    }}
                    className="text-[#173124] font-semibold hover:underline"
                  >
                    Daftar Sekarang
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
