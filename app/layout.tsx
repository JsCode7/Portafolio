import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { Header, Footer } from '@/components/Shell';
import '@/styles/globals.css';
import '@/styles/experience.css';
import '@/styles/motion.css';
import '@/styles/universe.css';

const title = 'José Daniel Sánchez · Desarrollador full stack';
const description =
  'Ingeniero en Informática y Computación en Chile. Desarrollo aplicaciones web y servicios para salud, pagos y comercio electrónico.';
export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : 'http://localhost:3000'),
  ),
  icons: { icon: '/favicon.png' },
  openGraph: { title, description, locale: 'es_CL', type: 'website', images: ['/og-image.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://stijndv.com" />
        <link rel="stylesheet" href="https://stijndv.com/fonts/Eudoxus-Sans.css" />
      </head>
      <body id="inicio">
        <a href="#contenido" className="skip">
          Ir al contenido
        </a>
        <div className="progress" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
