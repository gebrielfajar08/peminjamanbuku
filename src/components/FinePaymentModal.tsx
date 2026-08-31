import React, { useState } from 'react';

interface FinePaymentModalProps {
  amount: number;
  onClose: () => void;
  onConfirmPayment: (method: string) => void;
}

export const FinePaymentModal: React.FC<FinePaymentModalProps> = ({
  amount,
  onClose,
  onConfirmPayment,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<string>('qris');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmPayment(selectedMethod);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#161922] rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-white/10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#0F1117] px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2 text-rose-400">
            <span className="material-symbols-outlined text-[22px]">payments</span>
            <h3 className="font-headline-md text-[17px] font-bold text-white">
              Pembayaran Denda Keterlambatan
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white rounded p-1"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="text-center py-4 bg-[#0F1117] rounded-lg border border-white/10">
            <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
              Total Tagihan Denda
            </p>
            <p className="font-mono text-[32px] text-rose-400 font-bold">
              Rp {amount.toLocaleString('id-ID')}
            </p>
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Keterlambatan pengembalian buku "Filosofi Teras"
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              Pilih Metode Pembayaran
            </label>
            <div className="space-y-2">
              {[
                { id: 'qris', name: 'QRIS / E-Wallet Instant', desc: 'GoPay, OVO, Dana, ShopeePay', icon: 'qr_code_2' },
                { id: 'va', name: 'Virtual Account Bank', desc: 'BCA, Mandiri, BNI, BRI', icon: 'account_balance' },
                { id: 'counter', name: 'Bayar Tunai di Meja Layanan', desc: 'Konfirmasi di sirkulasi perpustakaan', icon: 'storefront' },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full p-3 rounded-lg border text-left flex items-center gap-3 transition-all cursor-pointer ${
                    selectedMethod === method.id
                      ? 'border-blue-500 bg-blue-500/10 text-white font-medium ring-1 ring-blue-500'
                      : 'border-white/10 bg-[#0F1117] text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="material-symbols-outlined text-blue-400 text-[22px]">
                    {method.icon}
                  </span>
                  <div className="flex-1">
                    <div className="text-[13px] text-white font-semibold">{method.name}</div>
                    <div className="text-[11px] font-mono text-slate-500">{method.desc}</div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedMethod === method.id ? 'border-blue-500 bg-blue-500' : 'border-white/20'
                  }`}>
                    {selectedMethod === method.id && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-6 py-4 bg-[#0F1117] border-t border-white/10 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-md border border-white/10 text-slate-300 font-label-sm text-[12px] uppercase tracking-wider hover:bg-white/5 transition-colors cursor-pointer"
          >
            Nanti Saja
          </button>
          <button
            type="button"
            disabled={isProcessing}
            onClick={handlePay}
            className="px-6 py-2.5 bg-rose-600 text-white font-label-sm text-[12px] uppercase tracking-wider rounded-md hover:bg-rose-500 transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer font-bold"
          >
            {isProcessing ? (
              <span>Memproses...</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Bayar Rp {amount.toLocaleString('id-ID')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
