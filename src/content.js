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
  whatsapp: 'https://chat.whatsapp.com/JwC78DNUXX8JO32sBxH4An',
  form: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=o3TqBcWSMUyXipJcPHmc0DEW5Lmqaz5NvF0-iJqqSvRURVc0WTJPQ1FXTjIyS1ZROFZaVFVXWUE4VS4u',
  email: 'info@adupa.es',
  instagram: 'https://www.instagram.com/adupa_debate/',
};

// Redes que aparecen en el pie. Para añadir otra: { id, label, handle, url } (id = icono #i-… de index.html)
export const socials = [
  { id: 'instagram', label: 'Instagram', handle: '@adupa_debate', url: links.instagram },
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
  { src: 'galeria/debatiendo-g9.jpg', ratio: 'v', caption: { es: 'Discurso', en: 'Speech' }, meta: { es: 'XVI Liga de Debate G-9 · Zaragoza', en: '16th G-9 Debate League · Zaragoza' } },
  { src: 'galeria/debatiendo-oviedo.jpg', ratio: 'h', caption: { es: 'Debatiendo', en: 'Debating' }, meta: { es: 'Universidad de Oviedo', en: 'University of Oviedo' } },
  { src: 'galeria/junta-paraninfo.jpg', ratio: 'v', caption: { es: 'La junta', en: 'The board' }, meta: { es: 'Paraninfo · Universidad de Zaragoza', en: 'Paraninfo · University of Zaragoza' } },
  { src: 'galeria/viaje-torneo.jpg', ratio: 'h', caption: { es: 'Viaje a torneo', en: 'Off to a tournament' }, meta: { es: 'Rumbo a Zaragoza', en: 'On the way to Zaragoza' } },
  { src: 'galeria/llegada-zaragoza.jpg', ratio: 'v', caption: { es: 'Llegada al torneo', en: 'Arriving at the tournament' }, meta: { es: 'Liga G-9 · Zaragoza', en: 'G-9 League · Zaragoza' } },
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
    meta: { es: 'PDF · versión 1', en: 'PDF · version 1 (Spanish)' },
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
