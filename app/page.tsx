import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import Resume from '@/components/Resume';
import Label from '@/components/Label';
import Experience from '@/sections/Experience';
import Projects from '@/sections/Projects';
import Expertise from '@/sections/Expertise';
import { posts } from '@/constants/posts';
import { contact } from '@/constants/profile';

export default function Home() {
  return (
    <main id="contenido">
      <div className="hero">
        <h1>José Daniel Sánchez</h1>
        <p>Desarrollador full stack en Tactech</p>
        <div className="intro">
          Soy ingeniero en Informática y Computación. Desde Chile, desarrollo aplicaciones web y
          servicios para salud, pagos y comercio electrónico.
        </div>
        <div className="actions">
          <a href="#sobre-mi" className="btn solid">
            Conóceme <ArrowDown />
          </a>
          <Resume />
        </div>
      </div>
      <section className="story" id="sobre-mi">
        <div className="inner">
          <div>
            <Label>Sobre mí</Label>
            <h2>Cómo empecé</h2>
            <p>
              En 2017 empecé a trabajar en Fokus Home. Migré su tienda de WordPress a Shopify y conecté
              el carrito de compras con Pago Fácil.
            </p>
            <p>
              Hoy diseño interfaces, conecto servicios y despliego aplicaciones en{' '}
              <strong>AWS y Azure</strong>.
            </p>
            <p>
              En mi tiempo libre combino la programación con la astronomía. Escribo código para estudiar
              cómo cambia el brillo de las estrellas y los núcleos de galaxias.
            </p>
          </div>
          <div className="astronaut">
            <Image
              src="/v2/astronaut.webp"
              alt="Astronauta programando en órbita"
              width={800}
              height={800}
              loading="eager"
            />
          </div>
        </div>
      </section>
      <Experience />
      <Expertise />
      <Projects />
      <section id="blog" className="blog inner">
        <Label>Blog personal</Label>
        <h2>Lo que escribo</h2>
        <div className="articles">
          {posts.map((post) => (
            <Link href={'/blog/' + post.slug} className="item" key={post.slug}>
              <figure>
                <Image src={post.cover} alt="" width={660} height={350} />
              </figure>
              <span className="eyebrow">{post.category}</span>
              <div className="head">
                <h3>{post.title}</h3>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="contact" id="contacto">
        <div className="inner">
          <Label>Contacto</Label>
          <h2>¿Hablamos?</h2>
          <p>Cuéntame qué estás construyendo.</p>
          <div className="icons">
            <a className="btn" href={'mailto:' + contact.email}>
              <Mail /> Escríbeme
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight />
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
