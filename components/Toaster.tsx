"use client";

import { RotateCw, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { closeToast, getServerToasts, getToasts, subscribe, type Toast } from "@/lib/toast";

const OPEN_FOR = 5000;

function ToastBox({ id, tone = "success", code, message, onRetry }: Toast) {
  const [held, setHeld] = useState(false); // under the mouse or focused: do not close while it is being read
  const error = tone === "error";
  useEffect(() => {
    if (error || held) return;
    const timer = setTimeout(() => closeToast(id), OPEN_FOR);
    return () => clearTimeout(timer);
  }, [id, error, held]);

  return (
    <div
      className={`toast node-box flex items-start gap-3 py-2 pr-1 pl-3 ${error ? "is-error" : ""}`}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="min-w-0 flex-1 py-1.5">
        <p className={`font-mono text-xs ${error ? "text-danger" : "text-green"}`}>{code}</p>
        <p className="mt-1 text-sm break-words">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={() => {
              closeToast(id);
              onRetry();
            }}
            className="mt-1 inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            <RotateCw size={14} aria-hidden /> Retry
          </button>
        )}
      </div>
      <button type="button" onClick={() => closeToast(id)} aria-label="Close message" className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-[4px] text-muted hover:text-fg">
        <X size={16} aria-hidden />
      </button>
    </div>
  );
}

// Both regions are always in the page, so screen readers announce what is added to them.
export function Toaster() {
  const toasts = useSyncExternalStore(subscribe, getToasts, getServerToasts);
  const show = (error: boolean) => toasts.filter(({ tone }) => (tone === "error") === error).map((t) => <ToastBox key={t.id} {...t} />);
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-30 sm:left-auto sm:w-80">
      <div role="alert" className="pointer-events-auto grid gap-2">{show(true)}</div>
      <div role="status" className="mt-2 pointer-events-auto grid gap-2">{show(false)}</div>
    </div>
  );
}
