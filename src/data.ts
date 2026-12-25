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

// Made-up project to show the design. Replace with a real one before publishing.
export const demo = {
  title: t('Reserva de entradas', 'Ticket booking'),
  summary: t('Dos personas no pueden quedarse con el mismo asiento. Sigue una reserva de principio a fin.', 'Two people must never get the same seat. Follow one booking from start to finish.'),
  steps: [
    {
      name: t('Cliente', 'Client'),
      tech: 'HTTP',
      title: t('El usuario pide dos asientos', 'The user asks for two seats'),
      detail: t('La petición lleva una clave de idempotencia: si se reenvía por un corte de red, no se reserva dos veces.', 'The request carries an idempotency key: if it is resent after a network drop, nothing gets booked twice.'),
      code: 'POST /bookings\nIdempotency-Key: 7f3a9c\n\n{ "eventId": 42,\n  "seats": ["B4", "B5"] }',
    },
    {
      name: t('API', 'API'),
      tech: 'Spring Boot',
      title: t('Se valida antes de tocar nada', 'Validated before touching anything'),
      detail: t('Se comprueba quién pide y que los datos tengan sentido. Lo inválido se rechaza aquí.', 'Checks who is asking and that the data makes sense. Invalid requests stop here.'),
      code: '@PostMapping("/bookings")\nResponseEntity<Booking> create(\n  @Valid @RequestBody\n  BookingRequest req,\n  @AuthenticationPrincipal\n  User user)',
    },
    {
      name: t('Servicio', 'Service'),
      tech: 'Java',
      title: t('Se bloquean los asientos', 'The seats get locked'),
      detail: t('Todo ocurre en una transacción. Si alguien se adelantó, se responde 409 y no queda nada a medias.', 'It all happens in one transaction. If someone got there first, it answers 409 and nothing is left half done.'),
      code: '@Transactional\nBooking book(Request req) {\n  var seats =\n    repo.lock(req.seats());\n  if (!seats.allFree())\n    throw new SeatTaken();\n  return repo.save(\n    Booking.of(seats));\n}',
    },
    {
      name: t('Datos', 'Data'),
      tech: 'PostgreSQL',
      title: t('La base de datos tiene la última palabra', 'The database has the last word'),
      detail: t('El bloqueo de fila y una restricción única impiden vender el mismo asiento dos veces.', 'A row lock and a unique constraint make selling a seat twice impossible.'),
      code: 'SELECT * FROM seat\n WHERE event_id = 42\n   AND code IN (\'B4\', \'B5\')\n   FOR UPDATE;\n\nUNIQUE (event_id, seat_code)',
    },
    {
      name: t('Aviso', 'Notification'),
      tech: 'Node.js + queue',
      title: t('El correo sale aparte', 'The email goes out separately'),
      detail: t('La reserva publica un evento y otro servicio envía el correo. Si el correo falla, se reintenta sin afectar a la compra.', 'The booking publishes an event and another service sends the email. If email fails, it retries without affecting the purchase.'),
      code: "queue.consume(\n  'booking.confirmed',\n  async (event) => {\n    await mailer\n      .sendTickets(event);\n  });",
    },
    {
      name: t('Respuesta', 'Response'),
      tech: '201 Created',
      title: t('El usuario tiene sus entradas', 'The user has their tickets'),
      detail: t('Responde sin esperar al correo, así que la compra se siente rápida.', 'It responds without waiting for the email, so the purchase feels fast.'),
      code: 'HTTP/1.1 201 Created\nLocation: /bookings/981\n\n{ "status": "CONFIRMED" }',
    },
  ],
};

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
  example: t('Proyecto ficticio de ejemplo', 'Made-up example project'),
  play: t('▶ Enviar petición', '▶ Send request'),
  pause: t('Pausar', 'Pause'),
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
