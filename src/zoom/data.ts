// Contenido del portafolio "zoom out".
// Todo lo que se ve en la página sale de aquí: cambia textos y piezas sin tocar el diseño.

export const M = "/media";

export type Reel = { k: string; t: string; g: string; c: string; p: string };

export const reels: Reel[] = [
  { k: "sara", t: "Sara se pregunta", g: "Serie", c: "Sara se pregunta", p: "Capítulo de una serie con personaje: guion, rodaje y edición." },
  { k: "testimonio", t: "Testimonio", g: "Entrevista", c: "Dra. Mariana Celis", p: "Una paciente cuenta su proceso con sus palabras." },
  { k: "manifiesto", t: "Manifiesto", g: "Campaña", c: "Dra. Mariana Celis", p: "Pieza de marca con voz en off." },
  { k: "hidrafacial", t: "Hidrafacial con voces", g: "Campaña", c: "AMARE", p: "Servicio contado con voces reales de pacientes." },
  { k: "pielsinfiltros", t: "Piel sin filtros", g: "Historia", c: "AMARE", p: "Un relato sobre la piel real, sin filtros." },
  { k: "r16", t: "Reel animado", g: "Motion", c: "Dra. Mariana Celis", p: "Animaciones y textos al ritmo de la voz." },
  { k: "botox", t: "Botox sin mitos", g: "Entrevista", c: "AMARE", p: "Preguntas y respuestas con especialista." },
  { k: "ciclos", t: "Ciclos de la piel", g: "Educativo", c: "Dra. Mariana Celis", p: "Explicación con apoyos visuales." },
  { k: "amwc", t: "Experiencia AMWC", g: "Historia", c: "Sara se pregunta", p: "Cobertura del congreso AMWC." },
  { k: "switch", t: "Trend switch · Maratón", g: "Tendencia", c: "AMARE", p: "Anuncio de maratón en formato trend." },
  { k: "rosacea", t: "Rosácea", g: "Educativo", c: "Dra. Mariana Celis", p: "Contenido educativo con la doctora." },
  { k: "diciembre", t: "Procedimientos de diciembre", g: "Campaña", c: "AMARE", p: "Temporada de fin de año." },
  { k: "r14", t: "Revivir tu piel no es magia", g: "Reel", c: "Dra. Mariana Celis", p: "Guion de la doctora llevado a reel." },
  { k: "r11", t: "No baja de peso", g: "Tendencia", c: "AMARE", p: "Trend con humor para un servicio." },
  { k: "tarjeta", t: "Tarjeta regalo", g: "Campaña", c: "AMARE", p: "Anuncio de Navidad." },
  { k: "tupiel", t: "Tu piel te está pidiendo", g: "Reel", c: "AMARE", p: "Pieza corta de calidad de piel." },
];

export type Tool = { n: string; k: string; img?: string; imgs?: string[]; what: string; how: string; stack: string };

export const tools: Tool[] = [
  {
    n: "pipe",
    k: "Transcribir, cortar, subtitular",
    imgs: ["estilo-pop.png", "estilo-karaoke.png", "estilo-editorial.png", "estilo-premium.png"],
    what: "Mi motor de edición. Transcribe en el computador, quita silencios y muletillas, separa quién habla y pone subtítulos animados en cinco estilos.",
    how: "Claude lee el guion con las frases numeradas, elige las mejores tomas y el motor arma el corte para Final Cut Pro o DaVinci Resolve. Nunca toca el original.",
    stack: "Python · Whisper local · SwiftUI · MCP",
  },
  {
    n: "Gargantua",
    k: "El sistema operativo de mis días",
    img: "gargantua.jpg",
    what: "Clientes, piezas, marca personal y pendientes en un solo tablero, ordenado por franjas del día. Te dice una sola cosa: lo que toca ahora.",
    how: "Escribo normal en un chat y Claude propone la ficha. Los recordatorios llegan al calendario, al iPhone y al reloj.",
    stack: "Artifact de Claude · Google Calendar · app de Mac",
  },
  {
    n: "Feed Simulator",
    k: "Ver la cuenta antes de publicarla",
    img: "feed.jpg",
    what: "Un perfil de Instagram de mentiras para planear la cuadrícula: arrastras fotos y reels, reordenas y ves cómo queda el mes completo.",
    how: "Cada perfil se guarda como archivo, con historial, para que nada se pierda entre versiones.",
    stack: "HTML · Python",
  },
  {
    n: "Descargador",
    k: "Referencias en un toque",
    what: "Copio un enlace de Pinterest, YouTube o TikTok y aparece una tarjeta. Con «Auto» encendido, se descarga solo.",
    how: "Vive en la barra de menú del Mac y recuerda lo que ya bajó, para que el tablero de referencias no se llene de duplicados.",
    stack: "SwiftUI · yt-dlp",
  },
  {
    n: "Looper 24",
    k: "Porque también hago música",
    img: "looper.jpg",
    what: "Un pedal de loops de escritorio con pedal de efectos, cuantizado, reversa y deshacer por capas. El diseño está dibujado por código.",
    how: "Nació de querer grabar capas de guitarra sin comprar otro pedal.",
    stack: "Python · audio en tiempo real",
  },
  {
    n: "Skills para Claude",
    k: "Mi criterio, por escrito",
    what: "Le enseñé a Claude cómo edito: ganchos, ritmo, subtítulos, B-roll y portadas, y cómo escribe cada marca.",
    how: "Así cualquier pieza nueva arranca con mi criterio y no desde cero: prompts de B-roll en la marca de la doctora, plantillas de motion y flujos de edición.",
    stack: "Claude Code · Remotion · HyperFrames · Higgsfield",
  },
];

export const films = [
  ["Bo7TQVL3V2E", "La Chaza", "Cortometraje seleccionado en los Premios Huella", "Director de fotografía"],
  ["txmzrx6uBIE", "Imborrable", "Video musical de Chelo Ramírez", "Dirección de fotografía y edición"],
  ["KyJEDaUrEMY", "Arte terapia", "Registro para tesis de maestría", "Dirección de fotografía y edición"],
  ["jZ7r7uZX8VA", "Skate por el barrio", "Talento local", "Dirección y edición"],
  ["yvxb4sn0EnU", "Rutinas, cadenas y maldiciones", "Monólogo íntimo con notas nadaístas", "Director de fotografía"],
] as const;

export const product = ["6900", "6957", "6994", "7032", "7064", "7092", "7113", "7145"];

export const behance = [
  ["be82e3", "Mirador San Félix", "176055961/Mirador-San-Felix"],
  ["531006", "Fotos en movimiento", "171527465/Fotos-en-movimiento-recorridos-en-cicla"],
  ["425e90", "Alirio", "171527065/Alirio"],
  ["67e4ac", "Gaia", "171526971/Gaia"],
  ["f9135e", "Fotografía estroboscópica", "151656121/Fotografia-estroboscopica"],
  ["f89c97", "Siluetas", "135058443/Siluetas"],
] as const;

export const apps = [
  ["Ikigai", "Una app para encontrar tu propósito con preguntas.", "https://ikigai-mocha.vercel.app/"],
  ["Cuentas de cobro", "Genera la cuenta de cobro lista para enviar.", "https://cuenta-de-cobro-v3.vercel.app/"],
  ["Cotizador de lociones", "Cotiza productos de belleza en segundos.", "https://cotizacion-lociones-cbz85nlxp-felipehincacodes-projects.vercel.app/"],
  ["Café La Loma", "Sitio de cafetería con pedidos en línea.", "https://caf-la-loma.vercel.app/"],
] as const;

export const ff: Reel[] = [
  { k: "ffojeras", t: "Caso ojeras", g: "Antes y después", c: "Fullface", p: "El resultado contado de cerca, grabado en 4K." },
  { k: "ff1", t: "El especialista explica", g: "A cámara", c: "Fullface", p: "Un médico frente a cámara, con subtítulos dinámicos." },
  { k: "ff9", t: "¿Cuántas estrellas?", g: "Formato juego", c: "Fullface", p: "Un formato para que la gente juegue y se quede." },
  { k: "ffacopio", t: "Nuestros cursos", g: "Testimonio", c: "Fullface", p: "Una estudiante cuenta su experiencia en la academia." },
  { k: "fffeed7", t: "Por qué aparecen", g: "Educativo", c: "Fullface", p: "Explicar sin asustar: preguntas reales, respuestas claras." },
  { k: "fftestimonio", t: "Testimonio de enero", g: "Testimonio", c: "Fullface", p: "Una paciente, su voz y su proceso." },
  { k: "ffvalentin", t: "San Valentín", g: "Pauta", c: "Fullface", p: "Campaña de temporada para pauta." },
  { k: "ff15", t: "Un fullface de…", g: "Producto", c: "Fullface", p: "El producto como protagonista." },
];
