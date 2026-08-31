import React from 'react';

export interface ToastData {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface ToastProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let bgClass = 'bg-[#161922] text-white border-emerald-500/30';
        let iconColor = 'text-emerald-400';
        let iconName = 'check_circle';

        if (toast.type === 'error') {
          bgClass = 'bg-[#161922] text-white border-rose-500/40';
          iconColor = 'text-rose-400';
          iconName = 'error';
        } else if (toast.type === 'warning') {
          bgClass = 'bg-[#161922] text-white border-amber-500/40';
          iconColor = 'text-amber-400';
          iconName = 'warning';
        } else if (toast.type === 'info') {
          bgClass = 'bg-[#161922] text-white border-blue-500/40';
          iconColor = 'text-blue-400';
          iconName = 'info';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-lg shadow-2xl border p-4 flex items-start gap-3 transform transition-all duration-300 animate-in slide-in-from-bottom-5 ${bgClass}`}
          >
            <span className={`material-symbols-outlined text-[20px] shrink-0 mt-0.5 ${iconColor}`} data-filled="true">
              {iconName}
            </span>
            <div className="flex-1">
              <h4 className="font-semibold text-[13px] leading-tight mb-0.5 text-white">{toast.title}</h4>
              <p className="text-[12px] text-slate-300 leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-slate-500 hover:text-white shrink-0 p-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        );
      })}
    </div>
  );
};
