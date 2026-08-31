import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null);

  const openInfoModal = (title: string, content: string) => {
    setModalContent({ title, content });
  };

  return (
    <>
      <footer className="w-full bg-[#0A0B10] border-t border-white/10 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center py-10 px-4 md:px-10 max-w-[1280px] mx-auto gap-6 md:gap-0">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <div className="w-4 h-4 rounded-sm bg-blue-600 border border-blue-400/40" />
              <span className="font-headline-md text-[18px] font-bold text-white tracking-tight">
                PUSTAKAKITA
              </span>
            </div>
            <p className="font-mono text-[12px] text-slate-500">
              © 2024 PustakaKita Digital Archive. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-mono text-[12px]">
            <button
              id="footer-link-about"
              onClick={() =>
                openInfoModal(
                  'About Us - PustakaKita',
                  'PustakaKita adalah suaka literasi digital yang menghubungkan ketenangan membaca klasik dengan kenyamanan teknologi modern. Kami mengkurasi ribuan literatur dari sains, filsafat, arsitektur, hingga fiksi sejarah Indonesia untuk menemani proses belajar dan refleksi Anda.'
                )
              }
              className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Tentang Kami
            </button>
            <button
              id="footer-link-rules"
              onClick={() =>
                openInfoModal(
                  'Tata Tertib & Panduan Perpustakaan',
                  '1. Setiap anggota dapat meminjam maksimal 3 buku secara bersamaan.\n2. Batas waktu peminjaman adalah 14 hari kalender dengan opsi perpanjangan 1x jika buku tidak sedang direservasi anggota lain.\n3. Keterlambatan pengembalian dikenakan denda Rp 1.000 per hari per buku.\n4. Rawat buku fisik dan akses digital dengan penuh tanggung jawab.'
                )
              }
              className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Aturan Peminjaman
            </button>
            <button
              id="footer-link-contact"
              onClick={() =>
                openInfoModal(
                  'Kontak & Bantuan Pustaka',
                  'Pusat Bantuan PustakaKita:\n• Email: pustaka@pustakakita.id\n• Meja Pustakawan: Gedung Heritage Lantai 1\n• Jam Layanan: Senin - Sabtu (08.00 - 20.00 WIB)\n• WhatsApp Concierge: +62 812-3456-7890'
                )
              }
              className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Hubungi Kami
            </button>
            <button
              id="footer-link-privacy"
              onClick={() =>
                openInfoModal(
                  'Kebijakan Privasi',
                  'PustakaKita menghargai privasi data pembaca kami. Riwayat bacaan, data keanggotaan, dan preferensi literasi Anda dilindungi dengan enkripsi standar industri dan tidak dibagikan kepada pihak ketiga.'
                )
              }
              className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Kebijakan Privasi
            </button>
          </div>
        </div>
      </footer>

      {/* Info Modal */}
      {modalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-[#161922] rounded-xl max-w-md w-full p-6 shadow-2xl border border-white/10 animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
              <h3 className="font-headline-md text-[17px] text-white font-bold">
                {modalContent.title}
              </h3>
              <button
                onClick={() => setModalContent(null)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="text-[13px] text-slate-300 whitespace-pre-line leading-relaxed mb-6 font-body-md">
              {modalContent.content}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setModalContent(null)}
                className="px-5 py-2 bg-blue-600 text-white text-[12px] font-label-sm uppercase tracking-wider rounded-md hover:bg-blue-500 transition-colors font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
