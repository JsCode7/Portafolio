import {
  PanelsTopLeft,
  CodeXml,
  Cloud,
  Database,
  BookOpenCheck,
  Cable,
  Braces,
  ArrowUpRight,
} from 'lucide-react';
import Label from '@/components/Label';
import Link from 'next/link';

const skills = [
  [
    PanelsTopLeft,
    'Frontend',
    'Interfaces para tiendas, portales y herramientas de gestión.',
    'React · Next.js · Vite · Tailwind CSS',
  ],
  [
    CodeXml,
    'Backend',
    'Servicios que separan el negocio de las integraciones mediante arquitectura hexagonal.',
    'TypeScript · NestJS · Node.js',
  ],
  [
    Cloud,
    'Nube',
    'Aplicaciones distribuidas que reaccionan a eventos y envían avisos en tiempo real.',
    'Azure · AKS · AWS · Lambda',
  ],
  [
    Database,
    'Datos',
    'Sincronización de catálogos y análisis de series temporales.',
    'PostgreSQL · SQL Server · Python',
  ],
] as const;

const workflow = [
  [
    BookOpenCheck,
    'SDD',
    'Con Spec-Driven Development defino requisitos y criterios de aceptación antes de pedir código.',
  ],
  [
    Cable,
    'MCP',
    'Uso Model Context Protocol para conectar el agente con las herramientas y el contexto del proyecto.',
  ],
  [
    Braces,
    'Harness engineering',
    'Preparo pruebas, reglas y comprobaciones automáticas para detectar fallos y orientar la siguiente iteración.',
  ],
] as const;

export default function Expertise() {
  return (
    <section className="tech inner" id="tecnologias">
      <Label>Cómo trabajo</Label>
      <h2>Mi ecosistema técnico</h2>
      <div className="techgrid">
        {skills.map(([Icon, title, desc, tools]) => (
          <section key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{desc}</p>
            <span>{tools}</span>
          </section>
        ))}
      </div>
      <div className="ai">
        <div>
          <Label>Desarrollo asistido por IA</Label>
          <h3>Claude, Codex y modelos locales</h3>
          <p>
            Trabajo principalmente con <strong>Claude y Codex</strong>. También ejecuto modelos de pesos
            abiertos en local para experimentar con distintas formas de resolver una tarea.
          </p>
          <Link href="/blog/2" className="link">
            Cómo valido el código <ArrowUpRight />
          </Link>
        </div>
        <ol>
          {workflow.map(([Icon, title, text]) => (
            <li key={title}>
              <span>
                <Icon />
              </span>
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
