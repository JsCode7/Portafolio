import Image from 'next/image';
import { HeartPulse, Route, RefreshCw, PanelsTopLeft, Blocks, Users, ChevronDown } from 'lucide-react';
import type { jobs } from '@/constants/profile';

const areas = [
  {
    icon: HeartPulse,
    title: 'Plataforma de gestión para una isapre',
    result: 'Permisos por rol y notificaciones en tiempo real en Azure.',
    detail:
      'Desarrollé la aplicación web y el panel de administración. Diseñé el control de acceso por roles y documenté los requisitos y las decisiones técnicas. Usamos una arquitectura orientada a eventos con una API REST para la interfaz (BFF) y notificaciones mediante SSE y WebSockets.',
    tools: 'AKS · Azure Functions · Durable Functions · Event Grid · Blob Storage · SQL Server',
  },
  {
    icon: Route,
    title: 'Plataforma nacional de pagos de TAG',
    result: 'Más de 10 microservicios y más de 8 proveedores externos.',
    detail:
      'Desarrollé y mantuve microservicios en TypeScript y NestJS. Integré las API de los proveedores y documenté los servicios en Swagger. Usé AWS Lambda para procesar eventos y sincronizar datos, EC2 para desplegar los servicios y S3 para almacenar archivos.',
    tools: 'TypeScript · NestJS · AWS · PostgreSQL · MariaDB · Swagger',
  },
  {
    icon: RefreshCw,
    title: 'Integración de SAP Business One con Shopify',
    result: 'Más de 10.000 productos sincronizados al día.',
    detail:
      'Automaticé la actualización del catálogo con un servicio que se ejecuta en la infraestructura local, sin exponer los datos internos de SAP al exterior. Así reduje cerca de un 90 % el tiempo de actualización manual.',
    tools: 'Node.js · Express · PostgreSQL · SAP Business One · Shopify',
  },
  {
    icon: PanelsTopLeft,
    title: 'Comercio electrónico y desarrollo web',
    result: 'Más de 20 sitios web en producción.',
    detail:
      'Desarrollé tiendas y sitios web desde cero y a partir de plantillas de clientes. Evalué el posicionamiento en buscadores y el rendimiento de las páginas con Lighthouse, Semrush y PageSpeed Insights.',
    tools: 'React · Vite · Next.js · Tailwind CSS · Shopify · Shopify Plus · Webflow CMS',
  },
  {
    icon: Blocks,
    title: 'Arquitectura y buenas prácticas',
    result: 'Arquitectura hexagonal, arquitectura limpia y principios SOLID.',
    detail:
      'Desarrollé servicios y API con Node.js y TypeScript e integré servicios SOAP. Usé inyección de dependencias y adaptadores de repositorio para separar las reglas del negocio de los sistemas externos.',
    tools: 'Driven Adapters · Repository Adapters · Factory · Chain of Responsibility · Observer',
  },
  {
    icon: Users,
    title: 'Trabajo en equipo',
    result: 'Colaboración en distintas células con Scrum y Kanban.',
    detail:
      'En cada equipo compartí propuestas y aprendí de las soluciones de mis compañeros. Usamos Jira para organizar el trabajo, Confluence para documentar las decisiones y Slack para coordinarnos.',
    tools: 'Jira · Confluence · Bitbucket · GitHub · GitLab · Slack',
  },
];

type TactechJob = Extract<(typeof jobs)[number], { name: 'Tactech' }>;

export default function TactechDetails({ job }: { job: TactechJob }) {
  return (
    <div className="job-details">
      <div className="job-banner">
        <Image className="cover" width={832} height={466} src={'/v2/' + job.scene + '.webp'} alt="" />
        <div>
          <span>{job.dates}</span>
          <h2>{job.name}</h2>
          <strong>{job.role}</strong>
        </div>
      </div>
      <div className="job-areas">
        {areas.map(({ icon: Icon, title, result, detail, tools }) => (
          <details key={title}>
            <summary>
              <Icon aria-hidden="true" />
              <span>
                <strong>{title}</strong>
                <small>{result}</small>
              </span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <p>{detail}</p>
            <p className="tools">{tools}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
