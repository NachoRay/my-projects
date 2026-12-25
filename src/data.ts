// All content lives here. Anything in [brackets] still needs to be filled in.
export type Lang = 'es' | 'en';
/** Text in both languages: the compiler requires both. */
export type Text = Record<Lang, string>;
export type AreaId = 'java' | 'node';

const t = (es: string, en: string): Text => ({ es, en });

export const profile = {
  name: '[TU_NOMBRE]',
  role: t('Desarrollador backend', 'Backend developer'),
  summary: t('[Quién eres, en dos frases]', '[Who you are, in two sentences]'),
  email: '[TU_EMAIL]',
  linkedin: '[URL_LINKEDIN]',
  github: '[URL_GITHUB]',
};

export const stack: { label: Text; areas: AreaId[] }[] = [
  { label: t('Cliente', 'Client'), areas: [] },
  { label: t('API', 'API'), areas: ['java', 'node'] },
  { label: t('Servicios', 'Services'), areas: ['java', 'node'] },
  { label: t('Datos', 'Data'), areas: ['java', 'node'] },
];

export const areas: { id: AreaId; name: string; tech: string[]; skills: Text[] }[] = [
  {
    id: 'java',
    name: 'Java / Spring',
    tech: ['Java', 'Spring'],
    skills: [t('[Qué sabes hacer con Java]', '[What you can do with Java]'), t('[Qué sabes hacer con Spring]', '[What you can do with Spring]')],
  },
  {
    id: 'node',
    name: 'Node / TypeScript',
    tech: ['Node.js', 'TypeScript'],
    skills: [t('[Qué sabes hacer con Node.js]', '[What you can do with Node.js]'), t('[Qué sabes hacer con TypeScript]', '[What you can do with TypeScript]')],
  },
];

// Most recent goes last.
export const jobs: { id: string; period: Text; role: Text; company: string; tasks: Text[]; areas: AreaId[] }[] = [
  {
    id: 'puesto-1',
    period: t('[Fechas 1]', '[Dates 1]'),
    role: t('[Puesto 1]', '[Role 1]'),
    company: '[Empresa 1]',
    tasks: [t('[Qué hiciste]', '[What you did]')],
    areas: ['java'],
  },
  {
    id: 'puesto-2',
    period: t('[Fechas 2]', '[Dates 2]'),
    role: t('[Puesto 2]', '[Role 2]'),
    company: '[Empresa 2]',
    tasks: [t('[Qué hiciste]', '[What you did]')],
    areas: ['node'],
  },
];

export const projects: { id: string; title: Text; problem: Text; solution: Text; flow: Text[]; tech: string[]; code: string }[] = [
  {
    id: 'proyecto-1',
    title: t('[Proyecto uno]', '[Project one]'),
    problem: t('[Qué había que resolver]', '[What had to be solved]'),
    solution: t('[Qué construiste]', '[What you built]'),
    flow: [t('Origen', 'Source'), t('API', 'API'), t('Destino', 'Destination')],
    tech: ['Java', 'Spring'],
    code: '[URL_PROYECTO_1]',
  },
  {
    id: 'proyecto-2',
    title: t('[Proyecto dos]', '[Project two]'),
    problem: t('[Qué había que resolver]', '[What had to be solved]'),
    solution: t('[Qué construiste]', '[What you built]'),
    flow: [t('Origen', 'Source'), t('API', 'API'), t('Destino', 'Destination')],
    tech: ['Node.js', 'TypeScript'],
    code: '[URL_PROYECTO_2]',
  },
];

export const ui = {
  map: t('Mapa de mi stack', 'Map of my stack'),
  areas: t('Capacidades', 'Capabilities'),
  areasHint: t('Elige un servicio para ver qué hace.', 'Pick a service to see what it does.'),
  experience: t('Experiencia', 'Experience'),
  projects: t('Proyectos', 'Projects'),
  all: t('Todos', 'All'),
  filter: t('Filtrar por tecnología', 'Filter by technology'),
  problem: t('Problema', 'Problem'),
  solution: t('Solución', 'Solution'),
  architecture: t('Arquitectura', 'Architecture'),
  code: t('Ver el código', 'See the code'),
  contact: t('Contacto', 'Contact'),
  light: t('Tema claro', 'Light theme'),
  dark: t('Tema oscuro', 'Dark theme'),
  skip: t('Saltar al contenido', 'Skip to content'),
};
