
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { motion } from "motion/react";
import { scene } from "../motion/engine";

export default function Modal({ label, high, kind, onClose, children }: {
  label: string; high: boolean; kind: "case" | "palette"; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const backdropPressed = useRef(false);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement;
    scene.lenis?.stop();
    dialog.showModal();
    const first = dialog.querySelector<HTMLElement>("[data-autofocus]");
    first?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      if (!document.querySelector("dialog[open]")) scene.lenis?.start();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={ref} className={"dialog-shell dialog-" + kind} aria-labelledby={label}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onPointerDown={(event) => { backdropPressed.current = event.target === event.currentTarget; }}
      onClick={(event) => {
        if (backdropPressed.current && event.target === event.currentTarget) onClose();
        backdropPressed.current = false;
      }}>
      <motion.div className="dialog-panel" data-lenis-prevent
        initial={high ? { opacity: 0, y: 26, scale: 0.975 } : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={high ? { opacity: 0, y: 16, scale: 0.985, transition: { duration: 0.17 } } : { opacity: 1, transition: { duration: 0 } }}
        transition={high ? { type: "spring", damping: 32, stiffness: 350, mass: 0.85 } : { duration: 0 }}>
        <button className="icon-button dialog-close" type="button" aria-label="Close dialog" onClick={onClose}><X size={21} /></button>
        {children}
      </motion.div>
    </dialog>
  );
}
