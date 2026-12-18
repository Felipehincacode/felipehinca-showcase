import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring, MotionValue, AnimatePresence } from "framer-motion";
import { M, hero, links, pins, skills, exp, chapters, igCount, portfolios, sara, brands, systems, reels, ff, films, Reel } from "./data";
import "./diario.css";

type Open =
  | { kind: "video"; src: string; poster?: string; t: string; sub?: string; text?: string }
  | { kind: "frame"; src: string; t: string; sub?: string; ratio: "v" | "h" | "doc" }
  | { kind: "img"; src: string; t: string; text?: string };

const allReels = [...reels, ...ff];
const reelOpen = (r: Reel): Open => ({ kind: "video", src: `${M}/v/${r.k}.mp4`, poster: `${M}/v/${r.k}.jpg`, t: r.t, sub: `${r.c} · ${r.g}`, text: r.p });

/* ---------- intro: la cámara baja al escritorio ---------- */
function Intro({ done }: { done: () => void }) {
  useEffect(() => {
    const t = setTimeout(done, 3000);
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
    <motion.div className="di-intro" exit={{ opacity: 0 }} transition={{ duration: 0.7 }} onClick={done}>
      <div className="di-intro-light" />
      <motion.div initial={{ scale: 2.8, filter: "blur(12px)", rotate: -10 }} animate={{ scale: 1, filter: "blur(0px)", rotate: -2 }} transition={{ duration: 2.1, ease: [0.2, 0.7, 0.1, 1] }}>
        <div className="di-intro-book paper">
          <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 1.1, duration: 1.1 }}>
            Pipe te cuenta
          </motion.span>
          <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>
            diario de creación
          </motion.small>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- el escritorio visto desde arriba: la cámara sube y se mueve ---------- */
function Desk() {
  const { scrollYProgress: p } = useScroll();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 });
  const sy = useSpring(my, { stiffness: 40, damping: 20 });
  useEffect(() => {
    const m = (e: PointerEvent) => {
      mx.set((e.clientX / innerWidth - 0.5) * 30);
      my.set((e.clientY / innerHeight - 0.5) * 30);
    };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, [mx, my]);
  const scale = useTransform(p, [0, 1], [1.08, 1.22]);
  const rot = useTransform(p, [0, 1], [0, 3]);
  const lx = useTransform(sx, (v) => `${50 + v}%`);
  const ly = useTransform(sy, (v) => `${24 + v}%`);
  const lamp = useTransform([lx, ly] as MotionValue[], ([x, y]) => `radial-gradient(ellipse 60% 55% at ${x} ${y}, rgba(255,176,92,.34), rgba(255,140,60,.08) 45%, transparent 70%)`);
  return (
    <div className="di-desk" aria-hidden>
      <motion.div className="di-wood" style={{ scale, rotate: rot, x: sx, y: sy }} />
      <motion.div className="di-lamp" style={{ background: lamp }} />
      <div className="di-blue" />
      <div className="di-grain" />
      <div className="di-vignette" />
    </div>
  );
}

/* ---------- 1. Hola, soy Felipe ---------- */
function Hero({ open }: { open: (o: Open) => void }) {
  const { scrollY } = useScroll();
  const pinY = useTransform(scrollY, [0, 800], [0, -160]);
  return (
    <section className="di-hero" id="inicio">
      <motion.div className="di-pins" style={{ y: pinY }}>
        {pins.map((p, i) => (
          <motion.a
            key={p.t}
            href={p.go}
            className="di-pin"
            style={{ left: p.x, top: p.y, rotate: p.rot }}
            initial={{ opacity: 0, y: -30, scale: 1.2 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 200, damping: 14 }}
            whileHover={{ rotate: 0, scale: 1.08 }}
          >
            <i className="di-thumbtack" />
            <img src={`${M}/${p.img}`} alt="" />
            <span>{p.t}</span>
          </motion.a>
        ))}
      </motion.div>
      <motion.article className="di-hero-card paper" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9 }}>
        <button className="di-hero-photo" onClick={() => open({ kind: "img", src: `${M}/p/felipe.png`, t: hero.name, text: hero.essence })} aria-label="Ver foto">
          <img src={`${M}/p/felipe.png`} alt="Felipe Hincapié" />
        </button>
        <div className="di-hero-text">
          <p className="di-kicker">Hola, soy</p>
          <h1>{hero.name}</h1>
          <p className="di-essence">{hero.essence}</p>
          <p className="di-role">{hero.role}</p>
          <nav className="di-links">
            {links.map(([t, u]) => (
              <a key={t} href={u} target={u.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {t}
              </a>
            ))}
          </nav>
        </div>
      </motion.article>
      <p className="di-scroll di-hand">baja despacio ↓</p>
    </section>
  );
}

/* ---------- 2. Habilidades que se llenan ---------- */
function Skills() {
  return (
    <section className="di-sec" id="habilidades">
      <motion.article className="di-sheet-v paper" initial={{ y: 60, rotate: 1.5, opacity: 0 }} whileInView={{ y: 0, rotate: -0.6, opacity: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.8 }}>
        <span className="di-tape-on" />
        <h2 className="di-h2">Lo que sé hacer</h2>
        <div className="di-skills">
          {skills.map((s, i) => (
            <SkillRow key={s.n} s={s} i={i} />
          ))}
        </div>
      </motion.article>
    </section>
  );
}

function SkillRow({ s, i }: { s: (typeof skills)[number]; i: number }) {
  const [full, setFull] = useState(false);
  return (
    <div className="di-skill">
      <div className="di-skill-top">
        <b>{s.n}</b>
        <div className="di-bar-track">
          <motion.div
            className={`di-bar-fill ${i % 2 ? "b" : ""}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${s.v}%` }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.1, delay: 0.08 * (i % 4), ease: [0.2, 0.7, 0.2, 1] }}
            onAnimationComplete={() => setFull(true)}
          />
          {Array.from({ length: 10 }).map((_, k) => (
            <i key={k} style={{ left: `${k * 10}%` }} />
          ))}
        </div>
        <motion.span className="di-lvl" initial={{ scale: 0 }} animate={full ? { scale: [0, 1.4, 1] } : {}} transition={{ duration: 0.4 }}>
          {Math.round(s.v / 10)}
        </motion.span>
      </div>
      <ul className="di-tools-chips">
        {s.tools.map((t, k) => (
          <motion.li key={t} initial={{ opacity: 0, y: 8 }} animate={full ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.06 * k }}>
            {t}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- 3. Experiencia: línea horizontal ---------- */
function Experience() {
  const [on, setOn] = useState(exp.length - 2);
  return (
    <section className="di-sec" id="experiencia">
      <motion.article className="di-sheet-v di-sheet-wide paper" initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.8 }}>
        <h2 className="di-h2">Mi camino</h2>
        <div className="di-exp-line">
          <div className="di-exp-rail" />
          {exp.map(([y, t], i) => (
            <button key={t} className={`di-exp-node ${on === i ? "on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <i />
              <b>{y}</b>
              <span>{t}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={on} className="di-exp-card" initial={{ opacity: 0, y: 10, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
            <span className="di-kicker">{exp[on][0]}</span>
            <h3>{exp[on][1]}</h3>
            <p>{exp[on][2]}</p>
          </motion.div>
        </AnimatePresence>
      </motion.article>
    </section>
  );
}

/* ---------- 4. El diario ---------- */
function Spiral() {
  const n = igCount;
  return (
    <div className="di-spiral">
      {Array.from({ length: n }).map((_, k) => {
        const idx = n - 1 - k; // la primera foto en el centro
        const a = k * 0.62;
        const r = 10 + k * 5.4;
        const s = 0.55 + k * 0.012;
        return (
          <motion.a
            key={idx}
            href="https://instagram.com/felipe.hinca"
            target="_blank"
            rel="noreferrer"
            className="di-sp"
            style={{ left: `calc(50% + ${Math.cos(a) * r}px)`, top: `calc(50% + ${Math.sin(a) * r * 0.86}px)`, rotate: (k % 5) * 3 - 6, zIndex: k, scale: s }}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: s }}
            viewport={{ once: true }}
            transition={{ delay: k * 0.025 }}
            whileHover={{ scale: 1.7, rotate: 0, zIndex: 99 }}
          >
            <img src={`${M}/ig/t/${String(idx).padStart(2, "0")}.jpg`} alt="" loading="lazy" />
          </motion.a>
        );
      })}
    </div>
  );
}

function Arc({ ks, open, size = 120 }: { ks: string[]; open: (o: Open) => void; size?: number }) {
  const list = ks.map((k) => allReels.find((r) => r.k === k)!).filter(Boolean);
  const n = list.length;
  return (
    <div className="di-arc" style={{ height: size * 2.2 }}>
      {list.map((r, i) => {
        const t = n === 1 ? 0 : i / (n - 1) - 0.5;
        return (
          <motion.button
            key={r.k}
            className="di-arc-card"
            style={{ width: size, left: `calc(50% + ${t * n * size * 0.6}px - ${size / 2}px)`, top: Math.abs(t) * size * 0.7, rotate: t * 26 }}
            whileHover={{ y: -24, rotate: 0, scale: 1.08, zIndex: 9 }}
            onClick={() => open(reelOpen(r))}
            aria-label={`Ver ${r.t}`}
          >
            <img src={`${M}/v/${r.k}.jpg`} alt="" loading="lazy" />
            <span>{r.t}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

function Icon({ k }: { k: string }) {
  const p: Record<string, ReactNode> = {
    cut: <path d="M6 6l12 12M6 18L18 6M4 6a2 2 0 104 0 2 2 0 00-4 0zm0 12a2 2 0 104 0 2 2 0 00-4 0z" />,
    orbit: (
      <>
        <circle cx="12" cy="12" r="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-20 12 12)" />
      </>
    ),
    grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
    down: <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16" />,
  };
  return (
    <svg viewBox="0 0 24 24" className="di-icon" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {p[k]}
    </svg>
  );
}

function Palette({ c }: { c: string[][] }) {
  return (
    <div className="di-pal">
      {c.map(([n, h]) => (
        <div key={n}>
          <i style={{ background: h }} />
          <span>{n}</span>
          <small>{h}</small>
        </div>
      ))}
    </div>
  );
}

function Media({ id, open, go }: { id: string; open: (o: Open) => void; go: (id: string) => void }) {
  switch (id) {
    case "mirada":
      return (
        <div className="di-col">
          <Spiral />
          <p className="di-foot-notes">
            <sup>1</sup>{" "}
            <a href={portfolios[0].url.replace("?embed", "")} target="_blank" rel="noreferrer">
              Portafolio
            </a>{" "}
            · <sup>2</sup>{" "}
            <a href="https://instagram.com/felipe.hinca" target="_blank" rel="noreferrer">
              Instagram
            </a>{" "}
            · <sup>3</sup>{" "}
            <a href="https://behance.net/felipehinca" target="_blank" rel="noreferrer">
              Behance
            </a>
          </p>
        </div>
      );
    case "audiovisual":
      return (
        <div className="di-films">
          {films.slice(0, 4).map(([yt, t, d, r], i) => (
            <motion.button key={yt} whileHover={{ y: -6, rotate: 0 }} style={{ rotate: i % 2 ? 1.5 : -1.5 }} onClick={() => open({ kind: "frame", src: `https://www.youtube.com/embed/${yt}?autoplay=1`, t, sub: `${d} · ${r}`, ratio: "h" })}>
              <img src={`${M}/p/yt_${yt}.jpg`} alt="" loading="lazy" />
              <span>
                {t} <i>· {r}</i>
              </span>
            </motion.button>
          ))}
        </div>
      );
    case "envivo":
      return (
        <div className="di-port">
          {portfolios.map((p, i) => (
            <motion.button key={p.t} whileHover={{ y: -8, rotate: 0 }} style={{ rotate: i ? 3 : -3 }} onClick={() => open({ kind: "frame", src: p.url, t: p.t, ratio: "doc" })}>
              <img src={`${M}/${p.img}`} alt="" />
              <b>{p.t}</b>
              <span className="di-hand">abrir portafolio →</span>
            </motion.button>
          ))}
        </div>
      );
    case "codigo":
      return (
        <div className="di-notes">
          {[
            ["Riwi", "Bootcamp de desarrollo, 2025"],
            ["Lo que uso", "React · Python · Swift · bases de datos"],
            ["Lo que entendí", "Puedo construir mis propias herramientas"],
          ].map(([t, d], i) => (
            <div key={t} className={`di-note n${i}`}>
              <b>{t}</b>
              <span>{d}</span>
            </div>
          ))}
          <button className="di-btn" onClick={() => go("sistemas")}>
            Ver mis sistemas →
          </button>
        </div>
      );
    case "fullface":
      return <Arc ks={["ffojeras", "ff1", "ff9", "ffacopio", "fffeed7", "fftestimonio", "ffvalentin"]} open={open} size={110} />;
    case "sara":
      return (
        <div className="di-eps">
          {sara.map(([t, id], i) => (
            <motion.button key={id} whileHover={{ y: -8, rotate: 0 }} style={{ rotate: (i - 2) * 2 }} onClick={() => open({ kind: "frame", src: `https://drive.google.com/file/d/${id}/preview`, t, sub: "Sara se pregunta", ratio: "v" })}>
              <div className="di-ep-cover">
                <small>Sara se pregunta</small>
                <b>{String(i + 1).padStart(2, "0")}</b>
                <i>▶</i>
              </div>
              <span>{t}</span>
            </motion.button>
          ))}
        </div>
      );
    case "amare":
    case "celis": {
      const b = brands[id];
      return (
        <div className="di-col">
          <Arc ks={b.reels} open={open} size={100} />
          <div className="di-brand">
            <Palette c={b.palette} />
            <p className="di-hand">{b.voice}</p>
          </div>
        </div>
      );
    }
    case "sistemas":
      return (
        <div className="di-sys">
          {systems.map((s, i) => (
            <motion.button key={s.n} className="di-sys-card" style={{ rotate: i % 2 ? 1.2 : -1.2 }} whileHover={{ y: -6, rotate: 0 }} onClick={() => open(s.img ? { kind: "img", src: `${M}/tools/${s.img}`, t: s.n, text: s.tool } : { kind: "img", src: "", t: s.n, text: s.tool })}>
              <Icon k={s.icon} />
              <b>{s.n}</b>
              <span className="di-sys-p">{s.problem}</span>
              <span className="di-hand">{s.result}</span>
            </motion.button>
          ))}
        </div>
      );
    case "hablemos":
      return (
        <div className="di-hoy">
          {links.map(([t, u], i) => (
            <a key={t} className={`di-btn ${i ? "di-btn-l" : ""}`} href={u} target={u.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {i ? t : "Escríbeme por WhatsApp"}
            </a>
          ))}
        </div>
      );
  }
  return null;
}

function Diary({ open }: { open: (o: Open) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = chapters.length;
  const pos = useTransform(scrollYProgress, (p) => {
    const v = Math.min(n - 1, Math.max(0, p * (n - 1)));
    const f = Math.floor(v);
    const t = Math.min(1, Math.max(0, (v - f - 0.35) / 0.4));
    return f + t * t * (3 - 2 * t);
  });
  const [cur, setCur] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setCur(Math.round(v)));
  const go = (i: number) => {
    const el = ref.current;
    if (!el || i < 0) return;
    scrollTo({ top: el.offsetTop + (i / (n - 1)) * (el.offsetHeight - innerHeight) + 2, behavior: "smooth" });
  };
  const goId = (id: string) => go(chapters.findIndex((c) => c.id === id));

  // los pines de la portada (#mirada, #fullface…) abren su hoja
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      const id = a?.getAttribute("href")?.slice(1);
      if (id && chapters.some((c) => c.id === id)) {
        e.preventDefault();
        goId(id);
      }
    };
    addEventListener("click", h);
    return () => removeEventListener("click", h);
  });

  return (
    <section ref={ref} className="di-diary" style={{ height: `${n * 95}vh` }} id="diario">
      <div className="di-stick">
        <div className="di-book">
          <div className="di-book-base paper" />
          {chapters.map((c, i) => (
            <Page key={c.id} i={i} pos={pos} c={c} open={open} go={goId} />
          ))}
          <nav className="di-tabs" aria-label="Capítulos">
            {chapters.map((c, i) => (
              <button key={c.id} className={cur === i ? "on" : ""} onClick={() => go(i)}>
                {c.tab}
              </button>
            ))}
          </nav>
        </div>
        <div className="di-progress">
          {chapters.map((c, i) => (
            <i key={c.id} className={i <= cur ? "on" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Page({ i, pos, c, open, go }: { i: number; pos: MotionValue<number>; c: (typeof chapters)[number]; open: (o: Open) => void; go: (id: string) => void }) {
  const d = useTransform(pos, (v) => i - v);
  // la hoja anterior se levanta y gira sobre el lomo, como un libro
  const rotY = useTransform(d, (v) => (v < 0 ? Math.max(-170, v * 170) : 0));
  const x = useTransform(d, (v) => (v > 0 ? `${Math.min(1, v) * 4}%` : "0%"));
  const o = useTransform(d, (v) => (v < -0.98 || v > 1.4 ? 0 : 1));
  const z = useTransform(d, (v) => Math.round(100 - Math.abs(v) * 10));
  const shade = useTransform(d, (v) => (v < 0 ? Math.min(0.5, -v * 0.8) : v > 0 ? 0.25 : 0));
  return (
    <motion.article className="di-page paper" style={{ rotateY: rotY, x, opacity: o, zIndex: z }}>
      <div className="di-page-text">
        <p className="di-kicker">{c.kicker}</p>
        <h2>{c.t}</h2>
        {c.body.map((b, k) => (
          <p key={k} className={k === 0 ? "di-lead" : "di-body"}>
            {b}
          </p>
        ))}
      </div>
      <div className="di-page-media">
        <Media id={c.id} open={open} go={go} />
      </div>
      <motion.div className="di-page-shade" style={{ opacity: shade }} />
    </motion.article>
  );
}

/* ---------- modal ---------- */
function Modal({ o, close }: { o: Open | null; close: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [close]);
  return (
    <AnimatePresence>
      {o && (
        <motion.div className="di-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div className={`di-modal-in paper m-${o.kind === "frame" ? o.ratio : o.kind}`} initial={{ scale: 0.9, rotate: -3, y: 30 }} animate={{ scale: 1, rotate: -0.5, y: 0 }} onClick={(e) => e.stopPropagation()}>
            {o.kind === "video" && <video src={o.src} poster={o.poster} controls autoPlay playsInline />}
            {o.kind === "frame" && <iframe src={o.src} title={o.t} allow="autoplay; fullscreen; encrypted-media" allowFullScreen />}
            {o.kind === "img" && o.src && <img src={o.src} alt={o.t} />}
            <div className="di-modal-t">
              {"sub" in o && o.sub && <p className="di-kicker">{o.sub}</p>}
              <h3>{o.t}</h3>
              {"text" in o && o.text && <p className="di-body">{o.text}</p>}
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
  const [open, setOpen] = useState<Open | null>(null);
  const end = () => {
    sessionStorage.setItem("di-intro", "1");
    setIntro(false);
  };
  return (
    <div className="di">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </svg>
      <AnimatePresence>{intro && <Intro done={end} />}</AnimatePresence>
      <Desk />
      <header className="di-top">
        <a href="#inicio" className="di-hand di-logo">
          Pipe <em>te cuenta</em>
        </a>
        <nav>
          <a href="#habilidades">Habilidades</a>
          <a href="#experiencia">Camino</a>
          <a href="#diario">Diario</a>
        </nav>
      </header>
      <Hero open={setOpen} />
      <Skills />
      <Experience />
      <Diary open={setOpen} />
      <footer className="di-foot di-hand">hecho a mano (y con Claude) · Medellín {new Date().getFullYear()}</footer>
      <Modal o={open} close={() => setOpen(null)} />
    </div>
  );
}
