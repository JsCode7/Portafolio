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
import TactechDetails from '@/components/TactechDetails';
import ProjectDetails from '@/components/ProjectDetails';

function getDetails(job: (typeof jobs)[number]) {
  if (job.name === 'Tactech') {
    return {
      name: 'Mi experiencia en Tactech',
      label: 'Ver experiencia completa',
      content: <TactechDetails job={job} />,
    };
  }
  const project = projects.find((p) => p.id === job.project)!;
  return { name: project.title, label: 'Ver proyecto', content: <ProjectDetails project={project} /> };
}

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = jobs[active];
  const details = getDetails(job);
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
        <div className="journey-board">
          <div className="stops" role="group" aria-label="Elige una etapa">
            {jobs.map((j, i) => (
              <button
                key={j.name}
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
                <span className="waypoint" />
                <span>
                  <small>{j.dates}</small>
                  <strong>{j.name}</strong>
                </span>
              </button>
            ))}
          </div>
          <div id="job" className="scene" aria-live="polite">
            <Image
              className={job.scene}
              key={job.scene}
              src={'/v2/' + job.scene + '.webp'}
              alt=""
              width={832}
              height={466}
            />
            <div className="scene-copy" key={job.name}>
              <span className="eyebrow">{job.name}</span>
              <h3>{job.role}</h3>
              <p>{job.highlight}</p>
              <Modal
                name={details.name}
                className="link"
                label={
                  <>
                    {details.label} <ArrowUpRight />
                  </>
                }
              >
                {details.content}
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
