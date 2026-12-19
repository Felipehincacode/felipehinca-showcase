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
  role: "Foto, video y sistemas · Medellín",
  essence: "Cuento historias que conectan, y construyo los sistemas que las hacen posibles.",
};

// tablero de pines: temas, no años. Cada pin abre algo.
export type Pin = { t: string; img: string; go: string; rot: number; x: string; y: string; z: number };
export const pins: Pin[] = [
  { t: "Retrato", img: "ig/t/20.jpg", go: "#mirada", rot: -6, x: "4%", y: "14%", z: 60 },
  { t: "Conciertos", img: "ig/t/08.jpg", go: "#mirada", rot: 5, x: "2%", y: "52%", z: 20 },
  { t: "Calle", img: "ig/t/03.jpg", go: "#mirada", rot: -3, x: "83%", y: "12%", z: 40 },
  { t: "Producto", img: "p/prod_IMG_7092.jpg", go: "#envivo", rot: 7, x: "86%", y: "52%", z: 80 },
  { t: "Cine", img: "p/yt_Bo7TQVL3V2E.jpg", go: "#audiovisual", rot: -4, x: "70%", y: "74%", z: 30 },
  { t: "Clínicas", img: "v/hidrafacial.jpg", go: "#fullface", rot: 4, x: "8%", y: "82%", z: 50 },
];

export type Skill = { n: string; v: number; tools: string[] };
export const skills: Skill[] = [
  { n: "Video y edición", v: 95, tools: ["DaVinci Resolve", "CapCut para flujos rápidos", "Edito en celular y en computador", "Remotion y HyperFrames: video con código", "Motion y microanimaciones"] },
  { n: "Fotografía", v: 92, tools: ["Lightroom", "Photoshop", "Flashes manuales", "Esquemas de iluminación", "Eventos, retrato y producto"] },
  { n: "Estrategia", v: 88, tools: ["Storytelling", "Comunicación transmedia", "Comunicación interactiva", "Contenido que conecta y embudos", "Parrillas y reportes con datos"] },
  { n: "IA", v: 90, tools: ["Claude Code", "Modelos de frontera", "MCPs y skills", "Higgsfield", "Automatizo mis flujos"] },
  { n: "Desarrollo y experiencia de usuario", v: 76, tools: ["Entiendo el ecosistema digital", "Herramientas a la medida", "Prototipos y páginas como esta", "Pienso en quien lo usa"] },
  { n: "Diseño", v: 80, tools: ["Dirección de arte", "Photoshop", "Canva", "Portadas y carruseles"] },
  { n: "Inglés", v: 85, tools: ["Converso tranquilo del tema que sea", "Temas especializados de mi campo", "Lectura técnica"] },
];

export const exp = [
  ["2017", "Universidad de Medellín", "Empiezo Comunicación Audiovisual y Lenguajes."],
  ["2018", "Foto y video freelance", "Producto, retrato, eventos. Filmmaker del Círculo de Medellín."],
  ["2020", "Cine", "Dirección de fotografía en cortos y video musical. La Chaza, en los Premios Huella."],
  ["2023", "Fotografía", "Eventos, bodas y producto: pruebo muchos tipos de foto y aprendo a cazar momentos."],
  ["2025", "Riwi", "Bootcamp de desarrollo de software."],
  ["2025", "Fullface", "Testimoniales, videos educativos y piezas diarias para 2 marcas."],
  ["2026", "Sara · AMARE · Celis", "Series, campañas y sistemas de contenido."],
  ["Hoy", "Pipe te cuenta", "Del formato al producto 360."],
] as const;

// ---------- capítulos del diario ----------
export type Chapter = { id: string; tab: string; kicker: string; t: string; body: string[]; note?: string; doodle?: "ram" | "wave" | "fish" };
// la línea de tiempo bajo el libro: cada etapa es un capítulo
export const chapters: Chapter[] = [
  { id: "quien", note: "pasa el mouse por cada barra →", tab: "Quién soy", kicker: "Hoy", t: "Quién soy ahora", body: ["Foto, video, estrategia y sistemas: ==un solo flujo==, de la idea al producto.", "Pasa el mouse por cada barra para ver con qué lo hago."] },
  { id: "mirada", doodle: "fish", tab: "La mirada", kicker: "Desde pequeño", t: "La mirada", body: ["Aprendí a ==mirar donde los demás no ven==.", "Desde entonces no hago sino sumergirme más en este mundo: me gusta cazar momentos y usar mi sensibilidad a mi favor."] },
  { id: "audiovisual", doodle: "ram", note: "la emoción se arma en el set y se decide en el corte", tab: "Audiovisual", kicker: "2017 – 2022", t: "Lo audiovisual", body: ["En la universidad la foto se volvió movimiento: cortos, videos musicales, dirección de fotografía.", "Aprendí el poder de trabajar en equipo, de darle estructura a las ideas y de ==lo mucho que se puede hacer con una buena historia==."] },
  { id: "envivo", tab: "Foto", kicker: "2023", t: "Foto en vivo", body: ["Esas habilidades me abrieron paso en la fotografía.", "Hice eventos, bodas y fotografía de producto: experimenté muchos tipos de foto, y en vivo ==aprendí a cazar el momento==."] },
  { id: "codigo", doodle: "wave", tab: "Código", kicker: "2025", t: "Otra pasión", body: ["En 2025 me permití explorar otra pasión: el código.", "Complementó lo que sabía hacer, me hizo ver mis proyectos de una forma más lógica y entender cómo ==automatizar y construir flujos de trabajo==."] },
  { id: "fullface", tab: "Fullface", kicker: "2025", t: "La pieza que faltaba", body: ["En Fullface entendí que no basta con entregar el video: ==hay que pensar la estrategia==, el embudo y cómo conecta cada pieza.", "Aprendí a grabar con celular, formatos rápidos y reels de muchos géneros. Eso me permitió invertir en luces y entender las narrativas que hoy uso."] },
  { id: "sara", note: "5 capítulos · neo-web", tab: "Sara", kicker: "2026 · AMWC", t: "Sara se pregunta", body: ["Una serie que hice para una embajadora de marca en AMWC.", "Quería mostrar ciencia, tecnología y la curiosidad de una doctora que se preocupa por estar a la punta del conocimiento en la medicina estética."] },
  { id: "amare", note: "0 → 429 mil reproducciones en 6 meses", tab: "AMARE", kicker: "Hoy · mi principal cliente", t: "AMARE Clinic", body: ["Primero quisimos contar una historia de amor: cómo nace AMARE y cómo su fuerza es la unión de su conocimiento como internista y el de ella como médica estética.", "Ahora estamos individualizando a cada personaje de manera estratégica."] },
  { id: "celis", doodle: "fish", tab: "Celis", kicker: "Hoy", t: "Dra. Mariana Celis", body: ["Un gran reto: quiere una imagen muy pulida.", "En redes tan saturadas, ser sobrio y aun así llamar la atención lo abordo desde las microanimaciones y el microfeedback: armonía constante y una voz muy limpia."] },
];

// post de cada foto, en el mismo orden que /media/ig/t/00.jpg … 42.jpg
export const igPosts = ["C6_rxqPs4ln", "Crx_Mg-O38V", "CmGAB6SsPX5", "DGUg_YlOolF", "Cqd5VhapYPR", "DGpRlNmunyT", "Cc0tei-p7K3", "Ckcxg3lOMss", "Dg_CrSen01M", "CbHKPU6AmAP", "C3lxh-bMlfg", "DG7NViNueiJ", "DGpTcjvORtS", "Cu0U-4pMdxy", "CcyjviilqzA", "C6b_WvYOAST", "CkQ6l73rrAX", "C5MTv5mOIG-", "Cscj0M6L4ZD", "DGdFP-9OtCz", "DJ-OoGlungV", "C-BzWBBsZB0", "C4_PwfIJEGf", "DdpcVIGjluz", "DJK7pH9OTpL", "C-orxKysZDr", "C3iTvMAMHyZ", "Cqd7f5fJ6gg", "Cq1dZ7BL6R2", "Ckz-NxIuTqu", "C_OmBFPpNBZ", "CdfLk9gg4IP", "Ckz_qqSuz5N", "DGpOa_COPm5", "CYmani3Font", "C5Pj_qAM4ac", "C9y75GWuXVs", "C5XkN4aMTX9", "Co8jTpSMQIh", "CP83lOhtOOz", "BsRmSxinW2z", "BnX2gyogMxa", "BB1MqgJIqjS"];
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
export const saraGear = ["Cámara", "2 flashes", "Godox CW 60 W", "Octabox Bowens"];

// piezas nuevas: d = id de Drive (se abre el video completo desde Drive; acá solo hay una vista previa)
export const more = [
  { k: "amnacimiento", t: "El nacimiento", g: "Historia", c: "AMARE", p: "Cómo nace AMARE: una historia de amor." },
  { k: "amcontra", t: "Contra lo que lucha", g: "Manifiesto", c: "AMARE", p: "Lo que AMARE no está dispuesta a aceptar." },
  { k: "ampersona", t: "La persona que quieres ser", g: "Campaña", c: "AMARE", p: "Una invitación, no una promesa." },
  { k: "amtestimonio", t: "Testimonio", g: "Testimonio", c: "AMARE", p: "Una paciente, con motion y sonido suave." },
  { k: "fft5", t: "Estefanía", g: "Testimonio", c: "Fullface", p: "Testimonial grabado y editado para Fullface.", d: "1UOFJZgvD4d_JWATmYwRRQATKfIzwQrIZ" },
  { k: "fft9", t: "María Alejandra", g: "Testimonio", c: "Fullface", p: "Testimonial grabado y editado para Fullface.", d: "1F4twzddSpTypcw2z56DD_5j99WhcUF79" },
  { k: "fft3", t: "Heiner", g: "Testimonio", c: "Fullface", p: "Testimonial grabado y editado para Fullface.", d: "1jUMFZbSSj0i41amlfaUEzqsfd5phEKgV" },
];
export const retitle: Record<string, string> = { r16: "Protector solar", fffeed7: "Por qué aparecen" };

export const fullfaceTags = ["ConfianzaPrimero", "EmbudoClaro", "FormatosQueSeQuedan", "TestimonioReal"];
export const saraTags = ["CienciaQueEmociona", "NeoWeb", "CuriosidadDeDoctora"];
export const fullfaceReels = ["ffojeras", "fft5", "ff1", "fft9", "ff9", "fft3", "fffeed7"];

export const brands = {
  amare: {
    voice: "Humor elegante, identificación y doctores a cámara.",
    tags: ["HistoriaDeAmor", "HumorElegante", "PersonajesConVoz", "CercaníaQueVende"],
    note: "0 → 429 mil reproducciones en 6 meses",
    palette: [["Crema", "#FBF8F4"], ["Nude", "#EDE3D8"], ["Almendra", "#D9C3A9"], ["Dorado", "#9A7D47"], ["Chocolate", "#5D4225"]],
    reels: ["amnacimiento", "amcontra", "ampersona", "hidrafacial", "diciembre", "amtestimonio"],
  },
  celis: {
    voice: "Delicadeza, ciencia y cercanía. Luz natural y tonos claros.",
    tags: ["SobriaPeroMagnética", "Microanimación", "ArmoníaConstante", "VozLimpia"],
    note: "sobria, pulida y aun así llamativa",
    palette: [["Crema", "#F3ECE2"], ["Durazno", "#E9BFA3"], ["Arena", "#BEAC9C"], ["Camel", "#AF9B82"], ["Tinta", "#151515"]],
    reels: ["manifiesto", "testimonio", "r16", "r14", "ciclos", "pielsinfiltros"],
  },
};

// fichas de mis herramientas: un mini readme de cada una
export type Sys = { n: string; tag: string; why: string; steps: string[]; made: string; imgs: string[]; anim?: "pipe" | "notif" | "dl" };
export const systems: Sys[] = [
  { n: "Cortes", tag: "Del material crudo al primer corte", why: "Le entrego mis videos y me devuelve los cortes listos para DaVinci o Final Cut: escoge la mejor toma de cada frase, quita silencios y muletillas, y pone subtítulos animados.", steps: ["Entra el video", "Claude elige las frases", "Sale el corte en .xml"], made: "Python · Whisper local · app de Mac · MCP para Claude", imgs: [], anim: "pipe" },
  { n: "Gargantua", tag: "Notificaciones y seguimiento de proyectos", why: "Me avisa qué toca y en qué va cada proyecto: piezas por marca, entregas y pendientes, para que nada se quede quieto.", steps: ["Cada pieza con su estado", "Avisos de lo que toca hoy", "Seguimiento por cliente"], made: "Claude · Google Calendar", imgs: [], anim: "notif" },
  { n: "Feed Simulator", tag: "Ver la cuenta antes de publicarla", why: "Un perfil de Instagram de prueba: arrastro fotos y reels, pruebo portadas, y el cliente aprueba la cuadrícula del mes antes de que exista.", steps: ["Subo las piezas", "Las ordeno arrastrando", "El cliente aprueba"], made: "HTML · Python", imgs: ["feed.jpg"] },
  { n: "Descargador", tag: "Referencias en un toque", why: "Copio un enlace de Pinterest, TikTok, YouTube, Instagram o Vimeo y aparece una tarjeta en la barra del Mac. Con Auto encendido se baja sola y no repite lo que ya tengo.", steps: ["Copio el enlace", "Aparece la tarjeta", "Queda en mi carpeta de referencias"], made: "App de Mac en SwiftUI · yt-dlp", imgs: [], anim: "dl" },
  { n: "Looper 24", tag: "Porque también hago música", why: "Un looper en tiempo real para grabar capas de sonido y jugar con ellas mientras toco.", steps: ["Grabo una capa", "Encima otra", "Toco sobre el loop"], made: "Python · audio en tiempo real", imgs: ["looper.jpg"] },
];
