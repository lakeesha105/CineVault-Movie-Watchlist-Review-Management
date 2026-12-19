import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

const ToastContext = createContext(null);

const STYLES = {
  success: { box: "bg-success-container text-on-success-container border-success/30", Icon: CheckCircle2 },
  error: { box: "bg-error-container text-on-error-container border-error/30", Icon: AlertTriangle },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const push = useCallback((type, message) => {
    const id = nextId.current++;
    setToasts((list) => [...list.slice(-3), { id, type, message }]);
    setTimeout(() => dismiss(id), type === "error" ? 6000 : 3500);
  }, [dismiss]);

  const api = useMemo(() => ({
    success: (message) => push("success", message),
    error: (message) => push("error", message),
  }), [push]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2 p-gutter-md sm:items-end" aria-live="polite" aria-atomic="false">
        {toasts.map(({ id, type, message }) => {
          const { box, Icon } = STYLES[type];
          return (
            <div key={id} role={type === "error" ? "alert" : "status"} className={`cv-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-2.5 rounded border px-4 py-3 font-label text-label-md shadow-lg backdrop-blur-md ${box}`}>
              <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="flex-1 break-words">{message}</span>
              <button type="button" onClick={() => dismiss(id)} aria-label="Dismiss notification" className="-m-1 rounded p-1 opacity-70 transition-opacity hover:opacity-100">
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
};
