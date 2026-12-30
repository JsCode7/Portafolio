'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react';
import Sky from './Sky';

function Logo() {
  return (
    <Link className="brand" href="/" aria-label="JsDev · Inicio">
      Js
      <i />
      ev
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <>
      <header
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <Logo />
        <nav
          id="nav"
          className={open ? 'open' : ''}
          aria-label="Secciones"
          onClick={() => setOpen(false)}
        >
          <Link ref={firstLink} href="/#sobre-mi">
            Sobre mí
          </Link>
          <Link href="/#experiencia">Experiencia</Link>
          <Link href="/#proyectos">Proyectos</Link>
          <Link href="/#blog">Blog</Link>
        </nav>
        <div className="actions">
          <Sky />
          <Link href="/#contacto" onClick={() => setOpen(false)} className="btn small">
            Contacto <ArrowUpRight />
          </Link>
          <button
            className="menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            ref={toggle}
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => {
              setOpen(!open);
              if (!open) requestAnimationFrame(() => firstLink.current?.focus({ preventScroll: true }));
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="bottom inner">
      <Logo />
      <p>© {new Date().getFullYear()} José Daniel Sánchez</p>
      <a href="#inicio">
        Volver arriba <ArrowUp />
      </a>
    </footer>
  );
}
