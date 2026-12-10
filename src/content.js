/* ------------------------------------------------------------------
   CONTENIDO EDITABLE DE LA WEB
   ------------------------------------------------------------------
   Todo lo que cambia con frecuencia vive aquí: enlaces, actividades,
   fotos, publicaciones, documentos, colaboradores y logos.
   Cada texto tiene versión { es, en }.

   ⚠ Los datos marcados como EJEMPLO son de relleno: sustitúyelos
   por los reales antes de publicar.
------------------------------------------------------------------- */

export const links = {
  // EJEMPLO — pega aquí los enlaces reales
  whatsapp: 'https://chat.whatsapp.com/XXXXXXXXXXXXXXX',
  form: 'https://forms.gle/XXXXXXXXXXXX',
  email: 'info@adupa.es',
  instagram: 'https://www.instagram.com/',
  linkedin: 'https://www.linkedin.com/',
  tiktok: 'https://www.tiktok.com/',
  x: 'https://x.com/',
  youtube: 'https://www.youtube.com/',
};

export const socials = [
  { id: 'instagram', label: 'Instagram', handle: '@adupa', url: links.instagram },
  { id: 'linkedin', label: 'LinkedIn', handle: 'ADUPA', url: links.linkedin },
  { id: 'tiktok', label: 'TikTok', handle: '@adupa', url: links.tiktok },
  { id: 'x', label: 'X', handle: '@adupa', url: links.x },
  { id: 'youtube', label: 'YouTube', handle: 'ADUPA', url: links.youtube },
];

/* ---------- Calendario ----------
   type: 'formacion' | 'competicion' | 'social' | 'institucional'
   date: 'AAAA-MM-DD' · time (opcional): 'HH:MM' · end (opcional): 'HH:MM'
   Sin time se muestra «Hora por confirmar» y se exporta como evento de día completo.
   dateEnd (opcional) para actividades de varios días               */
export const eventTypes = {
  formacion: { es: 'Formación', en: 'Training' },
  competicion: { es: 'Competición', en: 'Competition' },
  social: { es: 'Abierto', en: 'Open' },
  institucional: { es: 'Institucional', en: 'Institutional' },
};

export const events = [
  {
    date: '2027-01-27', type: 'formacion',
    title: { es: 'Sesión de formación', en: 'Training session' },
    place: { es: 'Lugar por confirmar', en: 'Venue TBC' },
    note: { es: '', en: '' },
  },
  {
    date: '2027-02-03', type: 'formacion',
    title: { es: 'Práctica de debate', en: 'Debate practice' },
    place: { es: 'Lugar por confirmar', en: 'Venue TBC' },
    note: { es: '', en: '' },
  },
];

/* ---------- Galería ----------
   Añade las fotos en /public/galeria y pon su ruta en `src`
   (p. ej. 'galeria/torneo-01.jpg'). Sin `src` se pinta un marco provisional.
   ratio: 'v' vertical 3:4 · 'h' horizontal 4:3 · 'q' cuadrada           */
export const gallery = [
  { src: '', ratio: 'v', caption: { es: 'Ronda final', en: 'Final round' }, meta: { es: 'Torneo interno', en: 'Internal tournament' } },
  { src: '', ratio: 'h', caption: { es: 'Preparando la moción', en: 'Prepping the motion' }, meta: { es: 'Entrenamiento', en: 'Training' } },
  { src: '', ratio: 'q', caption: { es: 'Debatiendo', en: 'Debating' }, meta: { es: 'Competición', en: 'Competition' } },
  { src: '', ratio: 'v', caption: { es: 'Primer discurso', en: 'First speech' }, meta: { es: 'Taller de iniciación', en: 'Intro workshop' } },
  { src: '', ratio: 'h', caption: { es: 'Debate abierto', en: 'Open debate' }, meta: { es: 'Comunidad', en: 'Community' } },
  { src: '', ratio: 'q', caption: { es: 'Foto de familia', en: 'Family photo' }, meta: { es: 'Asamblea', en: 'Assembly' } },
  { src: '', ratio: 'h', caption: { es: 'Viaje a torneo', en: 'Tournament trip' }, meta: { es: 'Competición', en: 'Competition' } },
];

/* ---------- Publicaciones (EJEMPLO) ----------
   Copia aquí el texto y el enlace de cada publicación real.           */
export const posts = [
  {
    network: 'instagram', date: '2026-11-25', url: links.instagram,
    text: {
      es: 'Ya somos oficiales. Nace ADUPA, la casa del debate universitario en Asturias. Primer taller: 1 de diciembre.',
      en: 'It’s official. ADUPA is born — the home of university debating in Asturias. First workshop: December 1st.',
    },
  },
  {
    network: 'linkedin', date: '2026-11-24', url: links.linkedin,
    text: {
      es: 'Argumentar, escuchar y hablar en público son competencias que no caben en un examen. Por eso abrimos una asociación para entrenarlas.',
      en: 'Arguing, listening and public speaking don’t fit in an exam. So we started an association to train them.',
    },
  },
  {
    network: 'tiktok', date: '2026-11-22', url: links.tiktok,
    text: {
      es: '«Esta casa prohibiría los exámenes finales». 7 minutos. ¿A favor o en contra?',
      en: '“This house would ban final exams.” 7 minutes. For or against?',
    },
  },
  {
    network: 'x', date: '2026-11-20', url: links.x,
    text: {
      es: 'Moción de la semana: ¿debería ser obligatorio debatir en la universidad? Os leemos.',
      en: 'Motion of the week: should debating be compulsory at university? We’re reading.',
    },
  },
];

/* ---------- Documentos ----------
   Sustituye los PDF de /public/docs por los definitivos (mismo nombre). */
export const documents = [
  {
    file: 'docs/estatutos-adupa.pdf',
    title: { es: 'Estatutos', en: 'Statutes' },
    desc: {
      es: 'La norma fundamental de la asociación: fines, órganos de gobierno, derechos y deberes de las personas socias.',
      en: 'The association’s founding rules: aims, governing bodies, and members’ rights and duties.',
    },
    meta: { es: 'PDF · versión provisional', en: 'PDF · draft version' },
  },
  {
    file: 'docs/reglamento-adupa.pdf',
    title: { es: 'Reglamento de régimen interno', en: 'Internal regulations' },
    desc: {
      es: 'Cómo funcionamos en el día a día: actividades, selección de equipos para torneos, cuotas y convivencia.',
      en: 'How we work day to day: activities, tournament team selection, fees and conduct.',
    },
    meta: { es: 'PDF · versión provisional', en: 'PDF · draft version' },
  },
];

/* ---------- Colaboradores ----------
   Vacío = se muestra «Próximamente». Para añadir uno:
   { name: 'Nombre', logo: 'logos/archivo.svg', url: 'https://…', kind: { es: 'Patrocinio', en: 'Sponsor' } }
   logo: ruta en /public/logos (svg o png). Sin logo se muestra el nombre. */
export const collaborators = [];

/* ---------- Franja de logos del final del inicio ----------
   Instituciones y redes con las que se relaciona la asociación.
   ⚠ Usa cada logo solo con permiso de su titular.                     */
export const partners = [
  { name: 'Universidad de Oviedo', logo: '', url: 'https://www.uniovi.es' },
  { name: 'Grupo 9 de Universidades', logo: '', url: 'https://www.uni-g9.net' },
  { name: 'Asociación de debate · 01', logo: '', url: '' },
  { name: 'Asociación de debate · 02', logo: '', url: '' },
  { name: 'Liga de debate · 01', logo: '', url: '' },
  { name: 'Principado de Asturias', logo: '', url: '' },
];
