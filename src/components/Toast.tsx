"use client";
import { createContext, useContext, useState, ReactNode, useCallback } from "react";

type Toast = { id: number; message: string; type?: "success" | "info" };
const ToastContext = createContext<{ show: (msg: string, type?: Toast["type"]) => void } | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("no toast");
  return ctx;
}

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className="pointer-events-auto bg-[#0f0e0c] text-[#fdfbf7] px-5 py-3 rounded-full text-sm tracking-wide shadow-xl border border-[#c9a96e]/30 flex items-center gap-2 animate-fadeIn">
            <span className="w-2 h-2 rounded-full bg-[#c9a96e] animate-pulse" />
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
