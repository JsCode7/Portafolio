'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Category } from '@/constants/projects';
import Label from '@/components/Label';
import Modal from '@/components/Modal';
import ProjectDetails from '@/components/ProjectDetails';

function lightCard({
  currentTarget,
  clientX,
  clientY,
  pointerType,
}: React.PointerEvent<HTMLSpanElement>) {
  if (pointerType !== 'mouse' || document.documentElement.dataset.paused === 'true') return;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  const x = (clientX - left) / width;
  const y = (clientY - top) / height;
  const { style } = currentTarget;
  style.setProperty('--tiltX', (0.5 - y) * 9 + 'deg');
  style.setProperty('--tiltY', (x - 0.5) * 11 + 'deg');
  style.setProperty('--shineX', x * 100 + '%');
  style.setProperty('--shineY', y * 100 + '%');
}

const groups = ['Todos', ...new Set(projects.map((p) => p.category))] as const;
export default function Projects() {
  const [filter, setFilter] = useState<Category | 'Todos'>('Todos');
  const list = projects.filter((p) => filter === 'Todos' || p.category === filter);
  return (
    <section className="work" id="proyectos">
      <div className="inner collection">
        <Label>Selección de trabajos</Label>
        <h2>Proyectos</h2>
        <div className="filterbar" role="group" aria-label="Filtrar proyectos">
          {groups.map((group) => (
            <button key={group} aria-pressed={filter === group} onClick={() => setFilter(group)}>
              {group}{' '}
              <span>
                {group === 'Todos'
                  ? projects.length
                  : projects.filter((p) => p.category === group).length}
              </span>
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {list.length} proyectos
        </span>
        <div className={'cases' + (filter === 'Todos' ? ' all' : '')} key={filter}>
          {list.map((project) => (
            <Modal
              key={project.id}
              name={project.title}
              className={'item case ' + project.id}
              label={
                <>
                  <span
                    className="frame"
                    onPointerMove={lightCard}
                    onPointerLeave={(e) => e.currentTarget.removeAttribute('style')}
                  >
                    <Image src={'/v2/' + project.id + '.webp'} width={832} height={466} alt="" />
                  </span>
                  <span className="caption">
                    {project.id === 'agn' && <Label>Proyecto personal</Label>}
                    <span className="head">
                      <strong>{project.title}</strong>
                      <span className="go">
                        <ArrowUpRight />
                      </span>
                    </span>
                    <span className="summary">{project.summary}</span>
                  </span>
                </>
              }
            >
              <ProjectDetails project={project} />
            </Modal>
          ))}
        </div>
      </div>
    </section>
  );
}
