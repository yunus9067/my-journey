"use client";

import { useLanguage } from "@/hooks/use-language";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function DeskDialog({ title, onClose, children, className }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      previous?.focus();
    };
  }, []);

  return (
    <dialog ref={ref} className={`desk-dialog${className ? ` ${className}` : ""}`} onCancel={event => { event.preventDefault(); closeRef.current(); }}
      onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }} aria-label={title}>
      <div className="dialog-content">
        <div className="dialog-heading"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label={t("Tutup dialog")}><X size={19} /></button></div>
        {children}
      </div>
    </dialog>
  );
}
