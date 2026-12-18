import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue, AnimatePresence } from "framer-motion";
import { M, cv, pages, canva, reels, ff, tools, films, product, apps } from "./data";
import type { Reel } from "../zoom/data";
import "./diario.css";

/* ---------- intro: la cámara baja al escritorio ---------- */
function Intro({ done }: { done: () => void }) {
  useEffect(() => {
    const t = setTimeout(done, 2900);
    const skip = () => done();
    addEventListener("wheel", skip, { once: true });
    addEventListener("touchmove", skip, { once: true });
    addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(t);
      removeEventListener("wheel", skip);
      removeEventListener("touchmove", skip);
      removeEventListener("keydown", skip);
    };
  }, [done]);
  return (
    <motion.div className="di-intro" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} onClick={done}>
      <motion.div
        className="di-intro-desk"
        initial={{ scale: 2.6, filter: "blur(10px)", rotate: -8 }}
        animate={{ scale: 1, filter: "blur(0px)", rotate: -2 }}
        transition={{ duration: 2, ease: [0.2, 0.7, 0.1, 1] }}
      >
        <div className="di-intro-book paper">
          <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 1.1, duration: 1.1 }}>
            Pipe te cuenta
          </motion.span>
          <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
            diario de creación
          </motion.small>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- objetos del escritorio, con parallax ---------- */
function Float({ p, speed, className, children, style }: { p: MotionValue<number>; speed: number; className: string; children?: ReactNode; style?: object }) {
  const y = useTransform(p, [0, 1], [0, -speed]);
  return (
    <motion.div className={className} style={{ y, ...style }}>
      {children}
    </motion.div>
  );
}

function Desk() {
  const { scrollYProgress: p } = useScroll();
  const r = useTransform(p, [0, 1], [0, 40]);
  return (
    <div className="di-desk" aria-hidden>
      <div className="di-bloom di-bloom-m" />
      <div className="di-bloom di-bloom-o" />
      <Float p={p} speed={900} className="di-obj di-pola" style={{ left: "3%", top: "20%", rotate: -9 }}>
        <img src={`${M}/ig/ig2016.jpg`} alt="" />
        <i>2016</i>
      </Float>
      <Float p={p} speed={1500} className="di-obj di-pola" style={{ right: "4%", top: "30%", rotate: 7 }}>
        <img src={`${M}/ig/ig2019.jpg`} alt="" />
        <i>2019</i>
      </Float>
      <Float p={p} speed={600} className="di-obj di-pola di-pola-s" style={{ left: "6%", top: "64%", rotate: 5 }}>
        <img src={`${M}/ig/ig2024.jpg`} alt="" />
        <i>Medellín</i>
      </Float>
      <Float p={p} speed={1200} className="di-obj di-pola di-pola-s" style={{ right: "7%", top: "88%", rotate: -6 }}>
        <img src={`${M}/p/be_67e4ac.jpg`} alt="" />
        <i>Gaia</i>
      </Float>
      <Float p={p} speed={400} className="di-obj di-pencil" style={{ right: "12%", top: "8%" }}>
        <motion.div style={{ rotate: r }} />
      </Float>
      <Float p={p} speed={250} className="di-obj di-ring" style={{ left: "14%", top: "40%" }} />
      <Float p={p} speed={1800} className="di-obj di-tape" style={{ left: "40%", top: "120%", rotate: 14 }} />
      <div className="di-grain" />
    </div>
  );
}

/* ---------- hoja de vida ---------- */
function Bar({ n, v, i }: { n: string; v: number; i: number }) {
  return (
    <div className="di-bar">
      <span>{n}</span>
      <div className="di-bar-track">
        <motion.div
          className="di-bar-fill"
          initial={{ width: 0 }}
          whileInView={{ width: `${v}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.05 * i, ease: [0.2, 0.7, 0.2, 1] }}
        />
        {Array.from({ length: 10 }).map((_, k) => (
          <i key={k} style={{ left: `${k * 10}%` }} />
        ))}
      </div>
      <b>{Math.round(v / 10)}</b>
    </div>
  );
}

function CV() {
  return (
    <section className="di-cv-wrap" id="cv">
      <motion.article className="di-cv paper" initial={{ y: 60, opacity: 0, rotate: 2 }} animate={{ y: 0, opacity: 1, rotate: -0.8 }} transition={{ duration: 0.9 }}>
        <span className="di-tape-on" />
        <header className="di-cv-head">
          <img src={`${M}/p/felipe.png`} alt="Felipe Hincapié" />
          <div>
            <h1>{cv.name}</h1>
            <p className="di-role">{cv.role}</p>
            <p className="di-hand">{cv.line}</p>
          </div>
        </header>

        <div className="di-cv-grid">
          <div>
            <h2>Talentos</h2>
            <ul className="di-chips">
              {cv.talents.map((t, i) => (
                <li key={t} className={i % 3 === 0 ? "o" : i % 3 === 1 ? "m" : ""}>
                  {t}
                </li>
              ))}
            </ul>
            <h2>Experiencia</h2>
            <ol className="di-exp">
              {cv.exp.map(([y, n, d]) => (
                <li key={n}>
                  <b>{y}</b>
                  <div>
                    <strong>{n}</strong>
                    <span>{d}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>Habilidades</h2>
            <div className="di-bars">
              {cv.skills.map(([n, v], i) => (
                <Bar key={n} n={n} v={v} i={i} />
              ))}
            </div>
            <div className="di-cv-contact">
              <a href="https://wa.me/573022441587?text=Hola%20Felipe,%20vi%20tu%20portafolio" target="_blank" rel="noreferrer">WhatsApp</a>
              <a href="mailto:felipehinca@gmail.com">felipehinca@gmail.com</a>
              <a href="https://instagram.com/felipe.hinca" target="_blank" rel="noreferrer">@felipe.hinca</a>
              <a href="https://behance.net/felipehinca" target="_blank" rel="noreferrer">Behance</a>
            </div>
          </div>
        </div>
        <p className="di-next di-hand">abre el diario ↓</p>
      </motion.article>
    </section>
  );
}

/* ---------- piezas del diario ---------- */
function Pola({ src, cap, rot = 0, onClick }: { src: string; cap?: string; rot?: number; onClick?: () => void }) {
  return (
    <figure className="di-ph" style={{ rotate: `${rot}deg` }} onClick={onClick}>
      <img src={src} alt={cap || ""} loading="lazy" />
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}

function ReelMini({ r, open, rot = 0 }: { r: Reel; open: (r: Reel) => void; rot?: number }) {
  const v = useRef<HTMLVideoElement>(null);
  return (
    <button
      className="di-reel"
      style={{ rotate: `${rot}deg` }}
      onClick={() => open(r)}
      onMouseEnter={() => v.current?.play().catch(() => {})}
      onMouseLeave={() => v.current?.pause()}
      aria-label={`Ver ${r.t}`}
    >
      <video ref={v} src={`${M}/v/${r.k}.mp4`} poster={`${M}/v/${r.k}.jpg`} muted loop playsInline preload="none" />
      <span>{r.t}</span>
    </button>
  );
}

function Media({ id, open }: { id: string; open: (r: Reel) => void }) {
  const rr = (ks: string[]) => [...reels, ...ff].filter((r) => ks.includes(r.k));
  switch (id) {
    case "mirada":
      return (
        <div className="di-collage">
          <Pola src={`${M}/ig/ig2016.jpg`} cap="2016 · la primera ventana" rot={-4} />
          <Pola src={`${M}/ig/ig2019.jpg`} cap="2019" rot={3} />
          <Pola src={`${M}/p/be_f89c97.jpg`} cap="Siluetas" rot={-2} />
        </div>
      );
    case "cine":
      return (
        <div className="di-films">
          {films.slice(0, 4).map(([yt, t, , r], i) => (
            <a key={yt} href={`https://www.youtube.com/watch?v=${yt}`} target="_blank" rel="noreferrer" style={{ rotate: `${(i % 2 ? 2 : -2)}deg` }}>
              <img src={`${M}/p/yt_${yt}.jpg`} alt="" loading="lazy" />
              <span>
                {t} <i>· {r}</i>
              </span>
            </a>
          ))}
        </div>
      );
    case "foto":
      return (
        <div className="di-foto">
          <div className="di-grid4">
            {product.slice(0, 4).map((k, i) => (
              <Pola key={k} src={`${M}/p/prod_IMG_${k}.jpg`} rot={i % 2 ? 2 : -2} />
            ))}
          </div>
          <div className="di-embeds">
            {canva.map(([t, u]) => (
              <iframe key={t} src={u} title={t} loading="lazy" allowFullScreen />
            ))}
          </div>
        </div>
      );
    case "calle":
      return (
        <div className="di-collage">
          <Pola src={`${M}/ig/ig2021.jpg`} cap="2021" rot={-3} />
          <Pola src={`${M}/ig/ig2024.jpg`} cap="2024 · Medellín" rot={2} />
          <Pola src={`${M}/ig/iggrid.jpg`} cap="@felipe.hinca" rot={-1} />
        </div>
      );
    case "codigo":
      return (
        <div className="di-apps">
          {apps.map(([t, d, u]) => (
            <a key={t} href={u} target="_blank" rel="noreferrer">
              <b>{t}</b>
              <span>{d}</span>
            </a>
          ))}
        </div>
      );
    case "fullface":
      return (
        <div className="di-reels">
          {rr(["ffojeras", "ff1", "ff9", "ffacopio"]).map((r, i) => (
            <ReelMini key={r.k} r={r} open={open} rot={i % 2 ? 2 : -2} />
          ))}
        </div>
      );
    case "sara":
      return (
        <div className="di-reels">
          {rr(["sara", "amwc"]).map((r, i) => (
            <ReelMini key={r.k} r={r} open={open} rot={i % 2 ? 2 : -2} />
          ))}
          <Pola src="/media/p/sara-portada.jpg" rot={3} />
        </div>
      );
    case "amare":
      return (
        <div className="di-reels">
          {rr(["hidrafacial", "pielsinfiltros", "botox", "switch"]).map((r, i) => (
            <ReelMini key={r.k} r={r} open={open} rot={i % 2 ? 2 : -2} />
          ))}
        </div>
      );
    case "celis":
      return (
        <div className="di-reels">
          {rr(["testimonio", "manifiesto", "r16", "ciclos"]).map((r, i) => (
            <ReelMini key={r.k} r={r} open={open} rot={i % 2 ? 2 : -2} />
          ))}
        </div>
      );
    case "sistema":
      return (
        <div className="di-tools">
          {tools.slice(0, 4).map((t) => (
            <div key={t.n}>
              {t.img ? <img src={`${M}/tools/${t.img}`} alt="" loading="lazy" /> : t.imgs ? <img src={`${M}/tools/${t.imgs[0]}`} alt="" loading="lazy" /> : null}
              <b>{t.n}</b>
              <span>{t.k}</span>
            </div>
          ))}
        </div>
      );
    case "hoy":
      return (
        <div className="di-hoy">
          <a className="di-btn" href="https://wa.me/573022441587?text=Hola%20Felipe,%20vi%20tu%20portafolio" target="_blank" rel="noreferrer">
            Escríbeme por WhatsApp
          </a>
          <a className="di-btn di-btn-l" href="mailto:felipehinca@gmail.com">
            felipehinca@gmail.com
          </a>
          <a className="di-btn di-btn-l" href="https://linkedin.com/in/felipehinca" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      );
  }
  return null;
}

/* ---------- el diario: scroll vertical, hojas horizontales ---------- */
function Diary({ open }: { open: (r: Reel) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = pages.length;
  // cada hoja se queda quieta un rato y luego pasa a la siguiente
  const pos = useTransform(scrollYProgress, (p) => {
    const v = Math.min(n - 1, Math.max(0, p * (n - 1)));
    const f = Math.floor(v);
    const t = Math.min(1, Math.max(0, (v - f - 0.35) / 0.4));
    return f + t * t * (3 - 2 * t);
  });
  const [cur, setCur] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setCur(Math.round(v)));
  const tlX = useTransform(pos, (v) => -(v * 160 + 80));

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.offsetTop + (i / (n - 1)) * (el.offsetHeight - innerHeight);
    scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={ref} className="di-diary" style={{ height: `${n * 90}vh` }} id="diario">
      <div className="di-stick">
        <div className="di-book">
          <div className="di-spine" />
          {pages.map((pg, i) => (
            <Sheet key={pg.id} i={i} pos={pos} pg={pg} open={open} />
          ))}
          <nav className="di-tabs" aria-label="Capítulos del diario">
            {pages.map((pg, i) => (
              <button key={pg.id} className={`c-${pg.color} ${cur === i ? "on" : ""}`} onClick={() => go(i)}>
                {pg.tab}
              </button>
            ))}
          </nav>
        </div>
        <div className="di-timeline" aria-hidden>
          <div className="di-tl-mark" />
          <motion.div className="di-tl-track" style={{ x: tlX }}>
            {pages.map((pg, i) => (
              <div key={pg.id} className={`di-tl-tick ${cur === i ? "on" : ""}`}>
                <b>{pg.y}</b>
                <span>{pg.tab}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Sheet({ i, pos, pg, open }: { i: number; pos: MotionValue<number>; pg: (typeof pages)[number]; open: (r: Reel) => void }) {
  const d = useTransform(pos, (v) => i - v);
  const x = useTransform(d, (v) => `${v * 104}%`);
  const rotY = useTransform(d, (v) => Math.max(-50, Math.min(50, -v * 38)));
  const o = useTransform(d, (v) => 1 - Math.min(1, Math.abs(v) * 0.9));
  const inner = useTransform(d, (v) => `${v * -18}%`);
  return (
    <motion.article className={`di-sheet paper c-${pg.color}`} style={{ x, rotateY: rotY, opacity: o }}>
      <div className="di-sheet-text">
        <p className="di-year">{pg.y}</p>
        <h2>{pg.t}</h2>
        <p className="di-hand">{pg.s}</p>
      </div>
      <motion.div className="di-sheet-media" style={{ x: inner }}>
        <Media id={pg.id} open={open} />
      </motion.div>
    </motion.article>
  );
}

/* ---------- reproductor ---------- */
function Player({ r, close }: { r: Reel | null; close: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [close]);
  return (
    <AnimatePresence>
      {r && (
        <motion.div className="di-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div className="di-modal-in paper" initial={{ scale: 0.9, rotate: -3 }} animate={{ scale: 1, rotate: -1 }} onClick={(e) => e.stopPropagation()}>
            <video src={`${M}/v/${r.k}.mp4`} poster={`${M}/v/${r.k}.jpg`} controls autoPlay playsInline />
            <div>
              <p className="di-year">{r.c}</p>
              <h3>{r.t}</h3>
              <p className="di-hand">{r.p}</p>
              <button className="di-btn" onClick={close}>
                Cerrar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Diario() {
  const [intro, setIntro] = useState(() => !sessionStorage.getItem("di-intro"));
  const [open, setOpen] = useState<Reel | null>(null);
  const end = () => {
    sessionStorage.setItem("di-intro", "1");
    setIntro(false);
  };
  return (
    <div className="di">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </svg>
      <AnimatePresence>{intro && <Intro done={end} />}</AnimatePresence>
      <Desk />
      <header className="di-top">
        <a href="#cv" className="di-hand di-logo">
          Pipe <em>te cuenta</em>
        </a>
        <a href="#diario" className="di-btn di-btn-s">
          Ver el diario
        </a>
      </header>
      <CV />
      <Diary open={setOpen} />
      <footer className="di-foot di-hand">hecho a mano (y con Claude) · Medellín {new Date().getFullYear()}</footer>
      <Player r={open} close={() => setOpen(null)} />
    </div>
  );
}
