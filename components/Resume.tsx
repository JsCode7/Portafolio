import { FileText, Download } from 'lucide-react';
import Modal from './Modal';
import { certificates, education, jobs, contact } from '@/constants/profile';

export default function Resume() {
  return (
    <Modal
      name="Currículum de José Daniel Sánchez"
      label={
        <>
          <FileText /> Ver CV
        </>
      }
      className="btn"
    >
      <article className="resume">
        <span className="eyebrow">Currículum resumido</span>
        <h2>José Daniel Sánchez</h2>
        <p>
          Desarrollador full stack en Chile · <a href={'mailto:' + contact.email}>{contact.email}</a>
        </p>
        <a className="btn solid small" href="/v2/jose-daniel-sanchez.pdf" download>
          <Download /> Descargar PDF
        </a>
        <h3>Experiencia</h3>
        {jobs.map((job) => (
          <div key={job.name}>
            <h4>
              {job.name} · {job.role}
            </h4>
            <small>{job.dates}</small>
            <p>{job.description}</p>
          </div>
        ))}
        <h3>Formación y certificaciones</h3>
        {[...education, ...certificates].map(([name, org]) => (
          <div key={name}>
            <h4>{name}</h4>
            <small>{org}</small>
          </div>
        ))}
        <h3>Idiomas</h3>
        <p>Inglés escrito C2 · Inglés hablado B2</p>
      </article>
    </Modal>
  );
}
