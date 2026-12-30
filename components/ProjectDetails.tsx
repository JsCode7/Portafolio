import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/constants/projects';
import Label from './Label';

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <Image className="cover" alt="" width={832} height={466} src={'/v2/' + project.id + '.webp'} />
      <article>
        <Label>{project.client}</Label>
        <h2>{project.title}</h2>
        <p>{project.context}</p>
        <h3>Implementación</h3>
        <p>{project.implementation}</p>
        <p className="tools">{project.stack.join(' · ')}</p>
        {project.id === 'agn' && (
          <Link className="link" href="/blog/3">
            Leer el artículo completo <ArrowUpRight />
          </Link>
        )}
      </article>
    </>
  );
}
