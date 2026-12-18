import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Landscape from "./Landscape";
import { M, reels, ff, tools, films, product, behance, apps, Reel } from "./data";
import "./zoom.css";

const chapters = [
  { id: "inicio", y: "", l: "Inicio" },
  { id: "mirar", y: "2017", l: "Mirar" },
  { id: "camara", y: "2018", l: "La cámara" },
  { id: "cine", y: "2020", l: "El cine" },
  { id: "codigo", y: "2025", l: "El código" },
  { id: "salud", y: "2025", l: "En vertical" },
  { id: "historias", y: "2026", l: "Historias" },
  { id: "sistema", y: "2026", l: "El sistema" },
  { id: "hoy", y: "Hoy", l: "Hablemos" },
];

/* ---------- piezas pequeñas ---------- */

function Rise({ children, d = 0, className = "" }: { children: ReactNode; d?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.8, delay: d, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Chapter({ id, year, kicker, title, children }: { id: string; year: string; kicker: string; title: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["30%", "-40%"]);
  return (
    <section id={id} ref={ref} className="zo-ch">
      {year && (
        <motion.div className="zo-year" style={{ y }} aria-hidden>
          {year}
        </motion.div>
      )}
      <div className="zo-node" aria-hidden />
      <div className="zo-wrap">
        <Rise>
          <p className="zo-kicker">{kicker}</p>
          <h2 className="zo-h2">{title}</h2>
        </Rise>
        {children}
      </div>
    </section>
  );
}

function ReelCard({ r, onOpen, i = 0 }: { r: Reel; onOpen: (r: Reel) => void; i?: number }) {
  const v = useRef<HTMLVideoElement>(null);
  return (
    <Rise d={(i % 4) * 0.06}>
      <button
        className="zo-reel"
        onClick={() => onOpen(r)}
        onMouseEnter={() => v.current?.play().catch(() => {})}
        onMouseLeave={() => {
          if (v.current) {
            v.current.pause();
            v.current.currentTime = 0;
          }
        }}
        aria-label={`Ver ${r.t}`}
      >
        <video ref={v} src={`${M}/v/${r.k}.mp4`} poster={`${M}/v/${r.k}.jpg`} muted playsInline loop preload="none" />
        <span className="zo-play">▶</span>
        <span className="zo-reel-t">
          <em>{r.g}</em>
          {r.t}
        </span>
      </button>
    </Rise>
  );
}

function Player({ r, onClose }: { r: Reel | null; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  if (!r) return null;
  return (
    <motion.div className="zo-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} role="dialog" aria-label={r.t}>
      <motion.div className="zo-modal-in" initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
        <video src={`${M}/v/${r.k}.mp4`} poster={`${M}/v/${r.k}.jpg`} controls autoPlay playsInline />
        <div className="zo-modal-t">
          <em>
            {r.c} · {r.g}
          </em>
          <h3>{r.t}</h3>
          {r.p && <p>{r.p}</p>}
          <button className="zo-btn" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- el fotograma que se aleja hasta ser un feed ---------- */

function ZoomOutStrip({ onOpen }: { onOpen: (r: Reel) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0, 0.45, 1], [3.1, 1, 1]);
  const gridO = useTransform(p, [0.4, 0.7], [0, 1]);
  const t1 = useTransform(p, [0, 0.15, 0.25], [1, 1, 0]);
  const t2 = useTransform(p, [0.25, 0.35, 0.5, 0.58], [0, 1, 1, 0]);
  const t3 = useTransform(p, [0.62, 0.75], [0, 1]);
  const mine = reels.slice(0, 9);
  return (
    <div ref={ref} className="zo-zoom">
      <div className="zo-zoom-stick">
        <div className="zo-zoom-texts">
          <motion.p style={{ opacity: t1 }}>Todo empieza con un fotograma: una persona y algo que quiere decir.</motion.p>
          <motion.p style={{ opacity: t2 }}>Ese fotograma se vuelve un video con gancho, ritmo y una historia.</motion.p>
          <motion.p style={{ opacity: t3 }}>Y el video es parte de algo más grande: una cuenta entera que se siente como una sola voz.</motion.p>
        </div>
        <motion.div className="zo-zoom-grid" style={{ scale }}>
          {mine.map((r, i) =>
            i === 4 ? (
              <button key={r.k} className="zo-cell zo-cell-hero" onClick={() => onOpen(r)} aria-label={`Ver ${r.t}`}>
                <video src={`${M}/v/${r.k}.mp4`} poster={`${M}/v/${r.k}.jpg`} muted autoPlay loop playsInline />
              </button>
            ) : (
              <motion.button key={r.k} className="zo-cell" style={{ opacity: gridO }} onClick={() => onOpen(r)} aria-label={`Ver ${r.t}`}>
                <img src={`${M}/v/${r.k}.jpg`} alt="" loading="lazy" />
              </motion.button>
            )
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- página ---------- */

export default function ZoomOut() {
  const [open, setOpen] = useState<Reel | null>(null);
  const [active, setActive] = useState("inicio");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [filter, setFilter] = useState("Todo");

  useEffect(() => {
    const on = () => {
      let cur = chapters[0].id;
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.5) cur = c.id;
      }
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = chapters[chapters.length - 1].id;
      setActive(cur);
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  const clients = ["Todo", "AMARE", "Dra. Mariana Celis", "Sara se pregunta"];
  const shown = filter === "Todo" ? reels : reels.filter((r) => r.c === filter);

  return (
    <div className="zo">
      <Landscape />

      {/* línea del tiempo fija */}
      <nav className="zo-rail" aria-label="Capítulos">
        <div className="zo-rail-line">
          <motion.div className="zo-rail-fill" style={{ scaleY: bar }} />
        </div>
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} className={active === c.id ? "on" : ""}>
            <b>{c.y || "·"}</b>
            <span>{c.l}</span>
          </a>
        ))}
      </nav>

      <header className="zo-top">
        <a href="#inicio" className="zo-logo">
          Pipe <i>te cuenta</i>
        </a>
        <a href="#hoy" className="zo-btn zo-btn-s">
          Hablemos
        </a>
      </header>

      {/* INICIO */}
      <section id="inicio" className="zo-hero">
        <div className="zo-wrap zo-hero-in">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            <p className="zo-kicker">Felipe Hincapié · Medellín</p>
            <h1 className="zo-h1">
              Cuento historias que se sienten,
              <br />y construyo los sistemas que hacen que pasen.
            </h1>
            <p className="zo-lead">
              Esta es la historia de cómo pasé de mirar por un visor a construir mis propias herramientas. Baja despacio: el día va a pasar.
            </p>
          </motion.div>
          <motion.figure
            className="zo-portrait"
            initial={{ opacity: 0, rotate: -6, y: 40 }}
            animate={{ opacity: 1, rotate: -3, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4 }}
          >
            <img src={`${M}/p/felipe.png`} alt="Felipe Hincapié" />
            <figcaption>Pipe, con la cámara siempre cerca</figcaption>
          </motion.figure>
        </div>
        <div className="zo-scroll">Baja ↓</div>
      </section>

      {/* 2017 */}
      <Chapter id="mirar" year="2017" kicker="2017 · Universidad de Medellín" title={<>Primero aprendí a mirar.</>}>
        <div className="zo-two">
          <Rise className="zo-card">
            <p>
              Entré a Comunicación Audiovisual y Lenguajes. Ahí entendí que un plano no es una imagen bonita: es una decisión sobre qué
              sentir. Salía a caminar con la cámara y volvía con series de luz, sombra y gente.
            </p>
          </Rise>
          <div className="zo-polas">
            {behance.slice(3, 6).map(([k, t, u], i) => (
              <Rise key={k} d={i * 0.1}>
                <a className="zo-pola" href={`https://www.behance.net/gallery/${u}`} target="_blank" rel="noreferrer" style={{ rotate: `${(i - 1) * 4}deg` } as never}>
                  <img src={`${M}/p/be_${k}.jpg`} alt={t} loading="lazy" />
                  <span>{t}</span>
                </a>
              </Rise>
            ))}
          </div>
        </div>
      </Chapter>

      {/* 2018 */}
      <Chapter id="camara" year="2018" kicker="2018 · Freelance de foto y video" title={<>Después, la cámara propia.</>}>
        <Rise className="zo-card zo-narrow">
          <p>
            Eventos, retratos, paisaje y producto. Fui filmmaker del Círculo de Medellín y fotógrafo de marcas que necesitaban que su
            producto se viera como se siente usarlo.
          </p>
        </Rise>
        <div className="zo-photos">
          {product.map((k, i) => (
            <Rise key={k} d={(i % 4) * 0.07}>
              <img src={`${M}/p/prod_IMG_${k}.jpg`} alt="Fotografía de producto para marca de cuidado de la piel" loading="lazy" />
            </Rise>
          ))}
        </div>
        <div className="zo-be">
          {behance.slice(0, 3).map(([k, t, u]) => (
            <a key={k} href={`https://www.behance.net/gallery/${u}`} target="_blank" rel="noreferrer">
              <img src={`${M}/p/be_${k}.jpg`} alt="" loading="lazy" />
              <span>{t} ↗</span>
            </a>
          ))}
        </div>
      </Chapter>

      {/* 2020 */}
      <Chapter id="cine" year="2020" kicker="2020 · Cortos y video musical" title={<>El cine me enseñó a sostener una historia.</>}>
        <Rise className="zo-card zo-narrow">
          <p>
            Dirección de fotografía, dirección y edición. La Chaza llegó a los Premios Huella. Aprendí que la emoción se construye en el
            set, pero se decide en el corte.
          </p>
        </Rise>
        <div className="zo-films">
          {films.map(([id, t, d, r], i) => (
            <Rise key={id} d={i * 0.06}>
              <a className="zo-film" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">
                <div className="zo-film-img" style={{ backgroundImage: `url(${M}/p/yt_${id}.jpg)` }}>
                  <span className="zo-play">▶</span>
                </div>
                <h3>{t}</h3>
                <p>
                  {d} · <i>{r}</i>
                </p>
              </a>
            </Rise>
          ))}
        </div>
      </Chapter>

      {/* 2025 código */}
      <Chapter id="codigo" year="2025" kicker="2025 · Bootcamp de programación en Riwi" title={<>Un día dejé de esperar la herramienta perfecta.</>}>
        <Rise className="zo-card zo-narrow">
          <p>
            Aprendí a programar para resolver mis propios problemas y los de mis clientes. Las primeras apps fueron pequeñas, pero
            cambiaron la pregunta: ya no era «¿existe algo que haga esto?», sino «¿cómo lo construyo?».
          </p>
        </Rise>
        <div className="zo-apps">
          {apps.map(([t, d, u], i) => (
            <Rise key={t} d={i * 0.06}>
              <a className="zo-app" href={u} target="_blank" rel="noreferrer">
                <span className="zo-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
                <b>Abrir ↗</b>
              </a>
            </Rise>
          ))}
        </div>
      </Chapter>

      {/* 2025 salud */}
      <Chapter id="salud" year="2025" kicker="2025 · Fullface" title={<>La salud, contada en vertical.</>}>
        <Rise className="zo-card zo-narrow">
          <p>
            Antes y después, especialistas a cámara, testimonios y formatos de juego. Contar temas médicos con cercanía, sin prometer
            lo que no se puede prometer.
          </p>
        </Rise>
        <div className="zo-reels zo-reels-4">
          {ff.map((r, i) => (
            <ReelCard key={r.k} r={r} i={i} onOpen={setOpen} />
          ))}
        </div>
      </Chapter>

      {/* 2026 historias */}
      <section id="historias" className="zo-ch zo-ch-zoom">
        <div className="zo-node" aria-hidden />
        <div className="zo-wrap">
          <Rise>
            <p className="zo-kicker">2026 · AMARE, Dra. Mariana Celis, Sara se pregunta</p>
            <h2 className="zo-h2">Del fotograma al feed.</h2>
          </Rise>
        </div>
        <ZoomOutStrip onOpen={setOpen} />
        <div className="zo-wrap">
          <Rise className="zo-stats">
            <div>
              <b>0 → 646</b>
              <span>seguidores de AMARE en 6 meses</span>
            </div>
            <div>
              <b>~429 mil</b>
              <span>reproducciones</span>
            </div>
            <div>
              <b>289 mil</b>
              <span>en un solo reel</span>
            </div>
            <div>
              <b>87 %</b>
              <span>del alcance, de gente nueva</span>
            </div>
          </Rise>
          <div className="zo-filter" role="tablist">
            {clients.map((c) => (
              <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)} role="tab" aria-selected={filter === c}>
                {c}
              </button>
            ))}
          </div>
          <div className="zo-reels">
            {shown.map((r, i) => (
              <ReelCard key={r.k} r={r} i={i} onOpen={setOpen} />
            ))}
          </div>
        </div>
      </section>

      {/* 2026 sistema */}
      <Chapter id="sistema" year="2026" kicker="Lo que no se ve" title={<>Detrás de cada mes de contenido hay un sistema.</>}>
        <Rise className="zo-card zo-narrow">
          <p>
            Lo construí con Claude, a mi medida: herramientas para transcribir, cortar, planear, descargar y no olvidar nada. Son la
            razón por la que una sola persona puede sostener varias marcas con calidad.
          </p>
        </Rise>
        <div className="zo-tools">
          {tools.map((t, i) => (
            <Rise key={t.n} d={(i % 2) * 0.08} className={`zo-tool ${t.img || t.imgs ? "" : "zo-tool-text"}`}>
              {t.img && <img src={`${M}/tools/${t.img}`} alt={`Captura de ${t.n}`} loading="lazy" />}
              {t.imgs && (
                <div className="zo-tool-subs">
                  {t.imgs.map((x) => (
                    <img key={x} src={`${M}/tools/${x}`} alt="" loading="lazy" />
                  ))}
                </div>
              )}
              <div className="zo-tool-t">
                <em>{t.k}</em>
                <h3>{t.n}</h3>
                <p>{t.what}</p>
                <p className="zo-mute">{t.how}</p>
                <small>{t.stack}</small>
              </div>
            </Rise>
          ))}
        </div>
      </Chapter>

      {/* HOY */}
      <section id="hoy" className="zo-ch zo-end">
        <div className="zo-node" aria-hidden />
        <div className="zo-wrap">
          <Rise>
            <p className="zo-kicker">Hoy</p>
            <h2 className="zo-h2">Lo que puedo hacer por tu marca.</h2>
          </Rise>
          <div className="zo-offer">
            {[
              ["Historias", "Series, testimonios, entrevistas y campañas que conectan desde lo sensible. Del guion al corte final."],
              ["Productos 360", "La idea, el rodaje, la edición, la foto, la cuadrícula y la estrategia, contados en el formato que cada uno pide."],
              ["Sistemas", "Flujos y herramientas con IA para que tu contenido salga cada mes sin depender de la suerte."],
            ].map(([t, d], i) => (
              <Rise key={t} d={i * 0.08} className="zo-card">
                <h3>{t}</h3>
                <p>{d}</p>
              </Rise>
            ))}
          </div>
          <Rise className="zo-contact">
            <a className="zo-btn" href="https://wa.me/573022441587?text=Hola%20Felipe,%20vi%20tu%20portafolio" target="_blank" rel="noreferrer">
              Escríbeme por WhatsApp
            </a>
            <a className="zo-btn zo-ghost" href="mailto:felipehinca@gmail.com">
              felipehinca@gmail.com
            </a>
            <a className="zo-btn zo-ghost" href="https://behance.net/felipehinca" target="_blank" rel="noreferrer">
              Behance
            </a>
            <a className="zo-btn zo-ghost" href="https://linkedin.com/in/felipehinca" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </Rise>
          <p className="zo-foot">Felipe Hincapié · Pipe te cuenta · Medellín, {new Date().getFullYear()}</p>
        </div>
      </section>

      <Player r={open} onClose={() => setOpen(null)} />
    </div>
  );
}
