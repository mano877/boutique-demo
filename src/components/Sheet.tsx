import { useEffect, useRef, type ReactNode } from 'react';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: 'left' | 'right' | 'top';
  children: ReactNode;
}

/**
 * Slide-in panel built on the native <dialog>, which gives us focus trapping,
 * Escape to close and focus restoration. Motion lives in index.css (.sheet).
 */
export function Sheet({ open, onClose, label, side = 'right', children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="sheet"
      data-side={side}
      onClose={onClose}
      // The inner wrapper fills the panel, so a click on the dialog itself is a backdrop click.
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="flex h-full flex-col">{children}</div>
    </dialog>
  );
}
