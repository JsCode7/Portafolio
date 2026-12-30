'use client';
import { useRef } from 'react';
import { X } from 'lucide-react';

type Props = { label: React.ReactNode; children: React.ReactNode; className: string; name: string };
export default function Modal({ label, children, className, name }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal();
          ref.current?.scrollTo(0, 0);
        }}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label={name}
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        <button aria-label="Cerrar" className="close" onClick={() => ref.current?.close()}>
          <X />
        </button>
        <div className="dialog-body">{children}</div>
      </dialog>
    </>
  );
}
