// Todo el contenido del diario. Cambia textos y piezas aquí, sin tocar el diseño.
export { reels, ff, tools, films, product, behance, apps } from "../zoom/data";
export const M = "/media";

export const cv = {
  name: "Felipe Hincapié",
  role: "Comunicador audiovisual · Creativo de producto",
  city: "Medellín, Colombia",
  line: "Cuento historias que conectan y construyo los sistemas que las hacen posibles.",
  talents: ["Fotografía", "Video", "Edición", "Desarrollo de software", "Experiencia de usuario", "Estrategia de marketing", "Producto"],
  exp: [
    ["2026", "Dra. Mariana Celis", "Estrategia, guion, edición y sistemas de contenido"],
    ["2026", "AMARE Clinic", "Marca, rodaje, edición y reportes. 0 → 429 mil reproducciones"],
    ["2026", "Sara se pregunta", "Serie de 5 capítulos: guion, dirección y edición"],
    ["2025", "Fullface", "Reels de salud estética: testimonios, educativos, pauta"],
    ["2025", "Riwi", "Bootcamp de desarrollo de software"],
    ["2018", "Freelance", "Foto y video: producto, eventos, retrato. Círculo de Medellín"],
    ["2017", "Universidad de Medellín", "Comunicación Audiovisual y Lenguajes"],
  ],
  skills: [
    ["Edición de video", 95],
    ["Fotografía", 90],
    ["Claude Code", 90],
    ["IA y modelos de frontera", 88],
    ["MCPs y skills", 85],
    ["Higgsfield", 80],
    ["HyperFrames", 75],
    ["Photoshop", 80],
    ["Canva", 90],
    ["Software (React, Python, Swift)", 72],
    ["Inglés", 75],
  ] as [string, number][],
};

export type Page = { id: string; y: string; tab: string; t: string; s: string; color: "o" | "m" | "k" };

// cada página del diario, en orden
export const pages: Page[] = [
  { id: "mirada", y: "2016", tab: "Mirada", t: "La mirada", s: "Antes de cualquier oficio, una ventana y una cámara.", color: "k" },
  { id: "cine", y: "2017", tab: "Cine", t: "El cine", s: "UdeM. Cortos, video musical, dirección de fotografía.", color: "o" },
  { id: "foto", y: "2018", tab: "Foto", t: "La foto", s: "Producto, retrato y paisaje para marcas y para mí.", color: "m" },
  { id: "calle", y: "2021", tab: "Calle", t: "La calle", s: "Medellín como estudio: luz, tráfico, conciertos.", color: "k" },
  { id: "codigo", y: "2025", tab: "Código", t: "El código", s: "Riwi. Dejé de esperar la herramienta perfecta.", color: "m" },
  { id: "fullface", y: "2025", tab: "Fullface", t: "Fullface", s: "Salud estética contada en vertical.", color: "o" },
  { id: "sara", y: "2026", tab: "Sara", t: "Sara se pregunta", s: "Una serie de 5 capítulos con personaje.", color: "m" },
  { id: "amare", y: "2026", tab: "AMARE", t: "AMARE", s: "De 0 a 429 mil reproducciones en 6 meses.", color: "o" },
  { id: "celis", y: "2026", tab: "Celis", t: "Dra. Mariana Celis", s: "Reels semanales con voz propia.", color: "m" },
  { id: "sistema", y: "2026", tab: "Sistema", t: "El sistema", s: "Herramientas propias, hechas con Claude.", color: "k" },
  { id: "hoy", y: "Hoy", tab: "Hablemos", t: "¿Hacemos algo?", s: "Historias, productos 360 y sistemas.", color: "o" },
];

export const ig = [
  ["ig2016", "2016"],
  ["ig2019", "2019"],
  ["ig2021", "2021"],
  ["ig2024", "2024"],
];

export const canva = [
  ["Portafolio fotográfico", "https://www.canva.com/design/DAGGqCwK48w/kqqPi10GlQUSLUO0eUyrjw/view?embed"],
  ["Fotografía de producto", "https://www.canva.com/design/DAGe0KudJKM/V694gyQw_ReAi6oGaAPYXw/view?embed"],
];
