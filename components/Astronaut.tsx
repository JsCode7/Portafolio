'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const messages = ['', '> Hola, mundo!', '0b101010 = 42', 'Orión ✦'];
const orion = [
  [19, 23],
  [62, 16],
  [50, 44],
  [42, 47],
  [34, 50],
  [20, 83],
  [63, 90],
];

export default function Astronaut() {
  const [signal, setSignal] = useState(0);
  const face = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!signal) return;
    const timeout = setTimeout(() => setSignal(0), 5000);
    return () => clearTimeout(timeout);
  }, [signal]);
  function follow(e: React.PointerEvent<HTMLButtonElement>) {
    if (e.pointerType === 'touch' || document.documentElement.dataset.paused === 'true') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width - 0.48) * 6) * 4;
    const y = Math.round(((e.clientY - rect.top) / rect.height - 0.3) * 4) * 4;
    face.current?.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
  }
  return (
    <button
      className="astronaut"
      aria-label="Saludar al astronauta"
      onPointerMove={follow}
      onPointerLeave={() => face.current?.removeAttribute('transform')}
      data-signal={signal}
      onClick={() => setSignal((signal + 1) % messages.length)}
    >
      <span className="pilot">
        <Image src="/v2/astronaut.webp" alt="" width={800} height={800} loading="eager" />
        <svg className="visor" viewBox="0 0 440 440" shapeRendering="crispEdges" aria-hidden="true">
          <path fill="#0c1040" d="M172 96h38V85h13V76h20v5h5v9h7v9h5v38h-16v14h-28v10h-44z" />
          <g ref={face} fill="var(--blue)">
            {signal === 1 ? (
              <path
                fill="var(--lilac)"
                d="M185 108h7v-7h12v7h7v-7h12v7h7v15h-7v7h-7v7h-6v6h-6v-6h-6v-7h-6v-7h-7z"
              />
            ) : (
              <>
                <g className="eyes">
                  <rect x="175" y="108" width="12" height="21" />
                  <rect x="220" y="108" width="12" height="21" />
                </g>
                <path d="M192 134h6v5h12v-5h6v6h-5v5h-14v-5h-5z" />
              </>
            )}
          </g>
        </svg>
        <span className="laptop-light" aria-hidden="true" />
      </span>
      <span className="transmission" aria-live="polite">
        {messages[signal]}
      </span>
      {signal === 3 && (
        <svg aria-hidden="true" className="orion" viewBox="0 0 83 106">
          <path
            stroke="var(--blue)"
            fill="none"
            strokeDasharray="2 2"
            d="M19 23 62 16 50 44 42 47 34 50 19 23 M34 50 20 83 63 90 50 44"
          />
          {orion.map(([x, y], i) => (
            <path
              key={x}
              fill={i === 0 ? '#ffc282' : 'var(--white)'}
              transform={'translate(' + x + ' ' + y + ')'}
              d="M-1 -5h2v4h4v2H1v4h-2V1h-4v-2h4z"
            />
          ))}
        </svg>
      )}
    </button>
  );
}
