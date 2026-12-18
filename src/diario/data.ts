// Todo el contenido del diario. Cambia textos y piezas aquí, sin tocar el diseño.
import { reels, ff, films, product } from "../zoom/data";
export { reels, ff, films, product };
export type { Reel } from "../zoom/data";
export const M = "/media";

export const links = [
  ["WhatsApp", "https://wa.me/573022441587?text=Hola%20Felipe,%20vi%20tu%20portafolio"],
  ["Correo", "mailto:felipehinca@gmail.com"],
  ["Instagram", "https://instagram.com/felipe.hinca"],
  ["Behance", "https://behance.net/felipehinca"],
  ["LinkedIn", "https://linkedin.com/in/felipehinca"],
] as const;

export const hero = {
  name: "Felipe Hincapié",
  role: "Comunicador audiovisual · Medellín",
  essence: "Cuento historias que conectan, y construyo los sistemas que las hacen posibles.",
};

// tablero de pines: temas, no años. Cada pin abre algo.
export type Pin = { t: string; img: string; go: string; rot: number; x: string; y: string };
export const pins: Pin[] = [
  { t: "Retrato", img: "ig/t/20.jpg", go: "#mirada", rot: -6, x: "4%", y: "14%" },
  { t: "Conciertos", img: "ig/t/08.jpg", go: "#mirada", rot: 5, x: "2%", y: "52%" },
  { t: "Calle", img: "ig/t/03.jpg", go: "#mirada", rot: -3, x: "83%", y: "12%" },
  { t: "Producto", img: "p/prod_IMG_7092.jpg", go: "#envivo", rot: 7, x: "86%", y: "52%" },
  { t: "Cine", img: "p/yt_Bo7TQVL3V2E.jpg", go: "#audiovisual", rot: -4, x: "70%", y: "74%" },
  { t: "Clínicas", img: "v/hidrafacial.jpg", go: "#fullface", rot: 4, x: "8%", y: "82%" },
];

export type Skill = { n: string; v: number; tools: string[] };
export const skills: Skill[] = [
  { n: "Video y edición", v: 95, tools: ["DaVinci Resolve", "CapCut para flujos rápidos", "Edito en celular y en computador", "HyperFrames", "Remotion: video con código", "Flujos de trabajo"] },
  { n: "Fotografía", v: 92, tools: ["Lightroom", "Photoshop", "Flashes manuales", "Esquemas de iluminación", "Foto en vivo", "Producto y retrato"] },
  { n: "IA", v: 90, tools: ["Claude Code", "Modelos de frontera", "MCPs", "Skills", "Higgsfield", "HyperFrames"] },
  { n: "Estrategia y marketing", v: 82, tools: ["Embudos de venta", "Parrillas de contenido", "Reportes con datos", "Ganchos y retención"] },
  { n: "Desarrollo", v: 72, tools: ["React", "Python", "Swift", "Bases de datos", "Arquitectura de software"] },
  { n: "Experiencia de usuario", v: 78, tools: ["Producto digital", "Prototipos", "Interfaces simples"] },
  { n: "Diseño", v: 80, tools: ["Photoshop", "Canva", "Portadas", "Carruseles"] },
  { n: "Inglés", v: 70, tools: ["Lectura técnica", "Conversación"] },
];

export const exp = [
  ["2017", "Universidad de Medellín", "Empiezo Comunicación Audiovisual y Lenguajes."],
  ["2018", "Foto y video freelance", "Producto, retrato, eventos. Filmmaker del Círculo de Medellín."],
  ["2020", "Cine", "Dirección de fotografía en cortos y video musical. La Chaza, en los Premios Huella."],
  ["2023", "Fotografía de eventos", "Al graduarme: 15 años, bodas, graduaciones. Aprendo a cazar momentos."],
  ["2025", "Riwi", "Bootcamp de desarrollo de software."],
  ["2025", "Fullface", "Testimoniales, videos educativos y piezas diarias para 2 marcas."],
  ["2026", "Sara · AMARE · Celis", "Series, campañas y sistemas de contenido."],
  ["Hoy", "Pipe te cuenta", "Del formato al producto 360."],
] as const;

// ---------- capítulos del diario ----------
export type Chapter = { id: string; tab: string; kicker: string; t: string; body: string[] };
export const chapters: Chapter[] = [
  { id: "mirada", tab: "La mirada", kicker: "Desde pequeño", t: "La mirada", body: ["Desde pequeño me encantó la fotografía.", "Desde entonces no hago sino sumergirme más en este mundo. Esta es mi mirada, de la primera foto que subí a la última."] },
  { id: "audiovisual", tab: "Audiovisual", kicker: "2017 – 2023", t: "Lo audiovisual", body: ["En la universidad la foto se volvió movimiento: cortos, video musical, dirección de fotografía.", "Aprendí que la emoción se construye en el set y se decide en el corte."] },
  { id: "envivo", tab: "En vivo", kicker: "2023", t: "Narrar en vivo", body: ["Descubrí que lo que más me gusta es narrar la fotografía en vivo.", "Eventos, bodas, grados: eso me dio instinto para cazar momentos y buscar ángulos."] },
  { id: "codigo", tab: "Código", kicker: "2025", t: "El código", body: ["Otra parte de mí siempre quiso explorar el desarrollo.", "En 2025 decidí aprender en serio, y descubrí que puedo hacer herramientas que mejoran mis propios flujos de trabajo."] },
  { id: "fullface", tab: "Fullface", kicker: "2025", t: "La pieza que faltaba", body: ["En Fullface entendí que no basta con entregar el video: hay que pensar la estrategia, el embudo y cómo conecta cada pieza.", "Aprendí a grabar con celular, a hacer formatos rápidos y reels de muchos géneros. Eso me permitió invertir en luces y entender las narrativas que hoy uso."] },
  { id: "sara", tab: "Sara", kicker: "2026 · serie", t: "Sara se pregunta", body: ["Una serie de 5 capítulos: una historia de amor contada desde la clínica.", "Dirección, guion y edición con un estilo neo-web, medio cyberpunk."] },
  { id: "amare", tab: "AMARE", kicker: "2026 · marca", t: "AMARE Clinic", body: ["De 0 a 429 mil reproducciones en 6 meses.", "El humor y la identificación abrieron la puerta: 87 % del alcance llegó de gente nueva."] },
  { id: "celis", tab: "Celis", kicker: "2026 · marca", t: "Dra. Mariana Celis", body: ["Piel ConSentido: leer la piel y cuidarla con delicadeza.", "Reels semanales con guion, voz propia y una paleta que se reconoce."] },
  { id: "sistemas", tab: "Sistemas", kicker: "Hoy", t: "Mis sistemas", body: ["Lo que no se ve: herramientas que construí con Claude para que una sola persona sostenga varias marcas."] },
  { id: "hablemos", tab: "Hablemos", kicker: "Lo que sigue", t: "Pienso fuera de la caja", body: ["Es mi principal fortaleza.", "Cuéntame de tu proyecto y te propongo cómo pasar del formato a un producto 360."] },
];

export const igCount = 43; // fotos en /media/ig/t/00.jpg (la más nueva) … 42.jpg (la primera)

export const portfolios = [
  { t: "Eventos y retrato", img: "ig/t/12.jpg", url: "https://www.canva.com/design/DAGGqCwK48w/kqqPi10GlQUSLUO0eUyrjw/view?embed" },
  { t: "Fotografía de producto", img: "p/prod_IMG_7064.jpg", url: "https://www.canva.com/design/DAGe0KudJKM/V694gyQw_ReAi6oGaAPYXw/view?embed" },
];

export const sara = [
  ["Capítulo 1", "1-QsPky2Lfr06oHbU0KMWfRdN3nxjzg7q"],
  ["Capítulo 2", "1RgtIAt8Z6zGY1JmAjwZlNURaEiseghdu"],
  ["Capítulo 3", "15-WnlJiUtgQq3DsPPR2IMAluzI5bKaXL"],
  ["Capítulo 4", "1T5MTbrH2nc2S3XLjI8-GrZFXWAas5tU6"],
  ["Capítulo 5", "1cakWnx7XvqR2DRbSXgWl8s6gsysBcqx5"],
] as const;

export const brands = {
  amare: {
    voice: "Humor elegante, identificación y doctores a cámara.",
    palette: [["Crema", "#FBF8F4"], ["Nude", "#EDE3D8"], ["Almendra", "#D9C3A9"], ["Dorado", "#9A7D47"], ["Chocolate", "#5D4225"]],
    reels: ["r11", "switch", "botox", "hidrafacial", "diciembre"],
  },
  celis: {
    voice: "Delicadeza, ciencia y cercanía. Luz natural y tonos claros.",
    palette: [["Crema", "#F3ECE2"], ["Durazno", "#E9BFA3"], ["Arena", "#BEAC9C"], ["Camel", "#AF9B82"], ["Tinta", "#151515"]],
    reels: ["pielsinfiltros", "testimonio", "manifiesto", "r16", "ciclos"],
  },
};

export type Sys = { n: string; icon: string; problem: string; tool: string; result: string; img?: string };
export const systems: Sys[] = [
  { n: "pipe", icon: "cut", problem: "Horas buscando la mejor toma entre muchas grabaciones.", tool: "Transcribe en el computador, Claude elige las frases y arma el corte para DaVinci o Final Cut. Subtítulos animados en cinco estilos.", result: "Del material crudo al primer corte en minutos.", img: "estilo-pop.png" },
  { n: "Gargantua", icon: "orbit", problem: "Varias marcas, piezas y pendientes al mismo tiempo.", tool: "Mi día por franjas, tablero de piezas y un chat donde escribo normal y Claude arma la ficha.", result: "Siempre sé qué toca ahora.", img: "gargantua.jpg" },
  { n: "Feed Simulator", icon: "grid", problem: "No saber cómo se ve el mes antes de publicarlo.", tool: "Un perfil de Instagram de prueba para ordenar fotos y reels arrastrando.", result: "La cuadrícula se aprueba antes de existir.", img: "feed.jpg" },
  { n: "Descargador", icon: "down", problem: "Referencias regadas en Pinterest, TikTok y YouTube.", tool: "Copio un enlace y se descarga solo desde la barra del Mac.", result: "Un tablero de referencias sin duplicados." },
];
