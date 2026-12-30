'use client';
import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  GraduationCap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { jobs, education, certificates } from '@/constants/profile';
import { projects } from '@/constants/projects';
import Label from '@/components/Label';
import Modal from '@/components/Modal';
import ProjectDetails from '@/components/ProjectDetails';

const coordinates = [
  [24, 20],
  [73, 30],
  [28, 64],
  [76, 73],
];
export default function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];
  const project = projects.find((p) => p.id === job.project)!;
  const move = (amount: number) => setActive((active + amount + jobs.length) % jobs.length);
  return (
    <section id="experiencia" className="career">
      <div className="inner numbers">
        <div>
          <b>9</b>
          <span>años en desarrollo web</span>
        </div>
        <div>
          <b>4</b>
          <span>años como full stack</span>
        </div>
        <div>
          <b>
            20<em>+</em>
          </b>
          <span>proyectos y microservicios en producción</span>
        </div>
      </div>
      <div className="inner journey" id="mapa">
        <Label>Trayectoria</Label>
        <div className="section-title">
          <h2>Experiencia</h2>
          <div className="actions">
            <button aria-label="Experiencia anterior" className="go" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Experiencia siguiente" className="go" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        </div>
        <p className="map-tip">Elige un planeta para explorar cada etapa.</p>
        <div className="journey-board">
          <div className="star-map" role="group" aria-label="Mapa de experiencia">
            <svg className="route" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                d="M24 20 C47 0 61 6 73 30 S47 48 28 64 S62 98 76 73"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {jobs.map((j, i) => (
              <button
                key={j.name}
                style={{ left: coordinates[i][0] + '%', top: coordinates[i][1] + '%' }}
                className={'planet ' + j.scene}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                aria-controls="job"
                onKeyDown={(event) => {
                  const dir = ['ArrowLeft', 'ArrowUp'].includes(event.key)
                    ? -1
                    : ['ArrowRight', 'ArrowDown'].includes(event.key)
                      ? 1
                      : 0;
                  if (!dir) return;
                  event.preventDefault();
                  const target = (i + dir + jobs.length) % jobs.length;
                  setActive(target);
                  event.currentTarget.parentElement
                    ?.querySelectorAll('button')
                    [target].focus({ preventScroll: true });
                }}
              >
                <span className="orb" />
                <strong>{j.scene === 'ces' ? 'CESFAM' : j.name}</strong>
                <small>{j.dates}</small>
              </button>
            ))}
            <span
              className="probe"
              aria-hidden="true"
              style={{ left: coordinates[active][0] + '%', top: coordinates[active][1] + '%' }}
            >
              <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
                <path fill="#fff" d="M6 9V6h1V4h1V3h1V2h1V1h4v5h-1v1h-1v1h-2v1H9v1H6z" />
                <path fill="#72eaff" d="M1 8V6h1V5h4v2H4v1zM8 14v-3h1v-1h2v3h-1v1z" />
                <path fill="#52329d" d="M10 3h2v2h-2z" />
                <path fill="#ee96ff" d="M2 12h2v-2h2v2H5v2H3v1H1v-2h1z" />
              </svg>
            </span>
          </div>
          <div id="job" className="scene" aria-live="polite">
            <Image key={job.scene} src={'/v2/' + job.scene + '.webp'} alt="" width={832} height={466} />
            <div className="scene-copy" key={job.name}>
              <span className="eyebrow">{job.name}</span>
              <h3>{job.role}</h3>
              <p>{job.highlight}</p>
              <Modal
                name={project.title}
                className="link"
                label={
                  <>
                    Ver proyecto <ArrowUpRight />
                  </>
                }
              >
                <ProjectDetails project={project} />
              </Modal>
            </div>
          </div>
        </div>
        <div className="studies">
          {[education, certificates].map((group, i) => (
            <details key={i}>
              <summary>
                {i === 0 ? <GraduationCap /> : <Award />}
                {i === 0 ? 'Formación' : 'Certificaciones y estudios'}
                <ChevronDown />
              </summary>
              {group.map(([name, org]) => (
                <p key={name}>
                  {name}
                  <small>{org}</small>
                </p>
              ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
