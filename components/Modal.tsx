'use client';
import { useRef } from 'react';
import { X } from 'lucide-react';

type Props = { label: React.ReactNode; children: React.ReactNode; className: string; name: string };
export default function Modal({ label, children, className, name }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const transition = useRef<Animation | null>(null);

  function reveal(closing = false) {
    const dialog = ref.current!;
    if (!closing) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    const cover = dialog.querySelector<HTMLElement>('.cover');
    const source = trigger.current?.querySelector('.frame') ?? trigger.current?.closest('.scene');
    if (
      !cover ||
      !source ||
      document.documentElement.dataset.paused === 'true' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      if (closing) dialog.close();
      return;
    }
    transition.current?.cancel();
    const from = source.getBoundingClientRect(),
      to = dialog.getBoundingClientRect();
    const scale = from.width / to.width;
    const x = from.left - to.left;
    const y = from.top - to.top + (from.height - cover.offsetHeight * scale) / 2;
    const cropped = {
      transform: 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')',
      clipPath: 'inset(0 0 ' + (to.height - cover.offsetHeight) + 'px 0 round 24px)',
      opacity: 0.6,
    };
    const full = { transform: 'none', clipPath: 'inset(0 0 0px 0 round 24px)', opacity: 1 };
    const end =
      dialog.scrollTop > 0 ? { ...full, transform: 'translateY(35px) scale(.92)', opacity: 0 } : cropped;
    const animation = dialog.animate(closing ? [full, end] : [cropped, full], {
      duration: closing ? 280 : 590,
      easing: closing ? 'cubic-bezier(.56,.04,.82,.55)' : 'cubic-bezier(.19,.85,.25,1)',
    });
    transition.current = animation;
    animation.onfinish = () => {
      transition.current = null;
      if (closing) dialog.close();
    };
  }
  return (
    <>
      <button className={className} aria-haspopup="dialog" ref={trigger} onClick={() => reveal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label={name}
        onCancel={(e) => {
          e.preventDefault();
          reveal(true);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) reveal(true);
        }}
      >
        <button aria-label="Cerrar" className="close" onClick={() => reveal(true)}>
          <X />
        </button>
        <div className="dialog-body">{children}</div>
      </dialog>
    </>
  );
}
