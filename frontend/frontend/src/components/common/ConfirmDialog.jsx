import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";

const ConfirmContext = createContext(null);

/**
 * Promise-based confirmation modal.
 *   const confirm = useConfirm();
 *   if (await confirm({ title, message, confirmLabel })) { ... }
 */
export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null); // { options, resolve }
  const confirmRef = useRef(null);

  const confirm = useCallback(
    (options) => new Promise((resolve) => setDialog({ options, resolve })),
    []
  );

  const close = useCallback((result) => {
    setDialog((current) => {
      current?.resolve(result);
      return null;
    });
  }, []);

  useEffect(() => {
    if (!dialog) return undefined;
    const onKey = (e) => e.key === "Escape" && close(false);
    document.addEventListener("keydown", onKey);
    confirmRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [dialog, close]);

  const value = useMemo(() => confirm, [confirm]);
  const o = dialog?.options;

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      {dialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-surface/80 p-gutter-md backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && close(false)}>
          <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message" className="cv-surface-in flex w-full max-w-md flex-col gap-gutter-md rounded-lg border border-outline bg-surface-card p-gutter-lg">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error-container text-on-error-container">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 id="confirm-title" className="font-headline text-headline-sm text-on-surface">{o.title}</h3>
                <p id="confirm-message" className="break-words font-body text-body-sm text-on-surface-muted">{o.message}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button type="button" onClick={() => close(false)} className="rounded border border-outline bg-surface-secondary px-gutter-md py-2 font-label text-label-md text-on-surface transition-colors hover:bg-surface-elevated">
                {o.cancelLabel || "Cancel"}
              </button>
              <button ref={confirmRef} type="button" onClick={() => close(true)} className="rounded bg-error px-gutter-md py-2 font-label text-label-md text-on-error transition-opacity hover:opacity-90">
                {o.confirmLabel || "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export const useConfirm = () => {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm must be used inside <ConfirmProvider>");
  return ctx;
};
