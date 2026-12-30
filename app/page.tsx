import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import Astronaut from '@/components/Astronaut';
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
            <h2>Qué hago hoy</h2>
            <p>
              En <strong>Tactech</strong> he formado parte de distintas células de desarrollo. Me gusta
              compartir lo que sé, proponer ideas y escuchar cómo mis compañeros abordarían el mismo
              problema. Es una de las formas en que más aprendo.
            </p>
            <p>
              He contribuido al desarrollo de una plataforma de gestión para una isapre y a la
              arquitectura de microservicios de un sistema nacional de pagos de TAG. A lo largo de mi
              carrera, también he llevado a producción <strong>más de 20 sitios web</strong>.
            </p>
            <p>
              Fuera del trabajo, uso Python para estudiar cómo cambia el brillo de las estrellas y buscar
              anillos de Einstein en imágenes de telescopios.
            </p>
          </div>
          <Astronaut />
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
