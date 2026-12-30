import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/constants/projects';
import Label from './Label';

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <Image
        className={'cover ' + project.id}
        alt=""
        width={832}
        height={466}
        src={'/v2/' + project.id + '.webp'}
      />
      <article>
        <Label>{project.client}</Label>
        <h2>{project.title}</h2>
        <p>{project.context}</p>
        <h3>Implementación</h3>
        <p>{project.implementation}</p>
        <p className="tools">{project.stack.join(' · ')}</p>
        {'repository' in project && (
          <a className="link" href={project.repository} target="_blank" rel="noopener noreferrer">
            Ver en GitHub <ArrowUpRight />
          </a>
        )}
        {project.id === 'agn' && (
          <Link className="link" href="/blog/3">
            Leer el artículo completo <ArrowUpRight />
          </Link>
        )}
      </article>
    </>
  );
}
