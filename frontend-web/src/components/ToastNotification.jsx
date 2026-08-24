import React, { useEffect } from 'react';
import { useEvents } from '../context/EventContext';

export default function ToastNotification() {
  const { toast, clearToast } = useEvents();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-in flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-md border border-white/20 transition-all bg-surface-container-lowest text-on-surface">
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center text-white ${
          isError ? 'bg-error' : isInfo ? 'bg-primary' : 'bg-green-600'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">
          {isError ? 'error' : isInfo ? 'info' : 'check_circle'}
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-table-header font-bold">{toast.message}</span>
      </div>
      <button
        onClick={clearToast}
        className="ml-2 text-outline hover:text-on-surface p-1 rounded-lg hover:bg-surface-container transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
    </div>
  );
}
