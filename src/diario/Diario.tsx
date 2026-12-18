import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring, MotionValue, AnimatePresence, useInView, animate } from "framer-motion";
import { M, hero, links, pins, skills, exp, chapters, igCount, portfolios, sara, saraGear, brands, systems, reels, ff, films, more, retitle, fullfaceReels } from "./data";
import { Lamp, Camera, Cup, Pencil, Clip, FilmStrip, Sd } from "./objects";
import "./diario.css";

type R = { k: string; t: string; g: string; c: string; p: string; d?: string };
type Open =
  | { kind: "video"; src: string; poster?: string; t: string; sub?: string; text?: string }
  | { kind: "frame"; src: string; t: string; sub?: string; ratio: "v" | "h" | "doc" }
  | { kind: "img"; src: string; t: string; text?: string };

const allReels: R[] = [...reels, ...ff, ...more].map((r) => ({ ...r, t: retitle[r.k] ?? r.t }));
const snips = new Set(["ffojeras", "ff1", "ff9", "fffeed7", "hidrafacial", "diciembre", "pielsinfiltros", "testimonio", "manifiesto", "r16", "ciclos", "fft5", "fft9", "fft3"]);
const preview = (r: R) => (snips.has(r.k) ? `${M}/v/s/${r.k}.mp4` : r.d ? "" : `${M}/v/${r.k}.mp4`);
const drive = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
const reelOpen = (r: R): Open =>
  r.d ? { kind: "frame", src: drive(r.d), t: r.t, sub: `${r.c} · ${r.g}`, ratio: "v" } : { kind: "video", src: `${M}/v/${r.k}.mp4`, poster: `${M}/v/${r.k}.jpg`, t: r.t, sub: `${r.c} · ${r.g}`, text: r.p };
const ease = [0.65, 0, 0.2, 1] as const;

function useMobile() {
  const q = "(max-width: 860px)";
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const mq = matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return m;
}

/* letra que se escribe a mano, rápido */
function Hand({ children, className = "", delay = 0, as = "span" }: { children: string; className?: string; delay?: number; as?: "span" | "p" | "h1" }) {
  const dur = Math.min(1.6, Math.max(0.45, children.length * 0.028));
  const C = motion[as];
  return (
    <C className={`di-hand di-write ${className}`} initial={{ clipPath: "inset(-30% 100% -30% 0)" }} whileInView={{ clipPath: "inset(-30% 0% -30% 0)" }} viewport={{ once: true }} transition={{ duration: dur, delay, ease: "linear" }}>
      {children}
    </C>
  );
}

/* ---------- íconos de contacto ---------- */
const ic: Record<string, ReactNode> = {
  WhatsApp: <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm4.6 12.6c-.2.6-1.1 1.1-1.6 1.1-.4.1-.9.1-1.5-.1a12 12 0 01-5.6-4.9c-.4-.6-.8-1.5-.8-2.3s.4-1.3.6-1.5c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3 0 .5.2.3.7 1.1 1.5 1.8 1 .9 1.8 1.1 2 1.3.3.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1.2z" />,
  Correo: <path d="M3 6h18v12H3zM3 6l9 7 9-7" fill="none" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" />
      <circle cx="12" cy="12" r="4" fill="none" />
      <circle cx="17.3" cy="6.7" r="1.1" />
    </>
  ),
  Behance: <path d="M3 7h5a2.5 2.5 0 010 5H3zm0 5h5.5a2.75 2.75 0 010 5.5H3zm12-5h5m-5.5 7.5c0-2.3 1.4-3.8 3.3-3.8 2 0 3.2 1.5 3.2 3.6v.4H14.6c.1 1.6 1.1 2.6 2.6 2.6 1 0 1.8-.4 2.2-1.3" fill="none" />,
  LinkedIn: <path d="M5 9.5v9.5M5 5.5v.5M9.5 19v-5.5c0-2.2 1.3-3.8 3.3-3.8s3.2 1.4 3.2 3.8V19M9.5 10v9" fill="none" />,
};
function Contact({ big = false }: { big?: boolean }) {
  return (
    <nav className={`di-ic ${big ? "big" : ""}`} aria-label="Contacto">
      {links.map(([t, u]) => (
        <motion.a key={t} href={u} target={u.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={t} whileHover={{ y: -4, rotate: -4 }} whileTap={{ scale: 0.92 }}>
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {ic[t]}
          </svg>
          <span>{t}</span>
        </motion.a>
      ))}
    </nav>
  );
}

/* ---------- escritorio fijo: madera, lámpara que sigue el mouse ---------- */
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
  const scale = useTransform(p, [0, 1], [1.08, 1.25]);
  const rot = useTransform(p, [0, 1], [0, 4]);
  const lamp = useTransform([sx, sy] as MotionValue[], ([x, y]: number[]) => `radial-gradient(ellipse 55% 50% at ${32 + x}% ${22 + y}%, rgba(255,220,170,.42), rgba(255,185,115,.12) 50%, transparent 72%)`);
  return (
    <div className="di-desk" aria-hidden>
      <div className="di-shake">
        <motion.div className="di-wood" style={{ scale, rotate: rot, x: sx, y: sy }} />
      </div>
      <motion.div className="di-lamp" style={{ background: lamp }} />
      <div className="di-vignette" />
    </div>
  );
}

/* ---------- 1. la cámara baja al escritorio ---------- */
function Obj({ z, className, children }: { z: number; className: string; children: ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -z * 4]);
  return (
    <motion.div className={`ob ${className}`} style={{ y, ["--z" as string]: z }}>
      {children}
    </motion.div>
  );
}

function Hero({ open, far, skip }: { open: (o: Open) => void; far: boolean; skip: boolean }) {
  const { scrollY } = useScroll();
  const rx = useSpring(0, { stiffness: 60, damping: 18 });
  const ry = useSpring(0, { stiffness: 60, damping: 18 });
  useEffect(() => {
    const m = (e: PointerEvent) => {
      ry.set((e.clientX / innerWidth - 0.5) * 7);
      rx.set(-(e.clientY / innerHeight - 0.5) * 6);
    };
    addEventListener("pointermove", m);
    return () => removeEventListener("pointermove", m);
  }, [rx, ry]);
  const sheen = useTransform([rx, ry] as MotionValue[], ([x, y]: number[]) => `linear-gradient(${120 + y * 6}deg, rgba(255,255,255,${0.1 + x * 0.01}), transparent 45%)`);
  return (
    <section className="di-hero" id="inicio">
      <motion.div
        className="di-world"
        initial={{ scale: 0.34, rotate: -6, y: 40 }}
        animate={far ? { scale: 0.34, rotate: -6, y: 40 } : { scale: 1, rotate: 0, y: 0 }}
        transition={{ duration: skip ? 0.6 : 3, ease }}
      >
        <Obj z={18} className="ob-lamp"><Lamp /></Obj>
        <Obj z={10} className="ob-camera"><Camera /></Obj>
        <Obj z={6} className="ob-cup"><Cup /></Obj>
        <Obj z={2} className="ob-pencil"><Pencil /></Obj>
        <Obj z={1} className="ob-clip"><Clip /></Obj>
        <Obj z={3} className="ob-filmstrip"><FilmStrip imgs={["ig/t/30.jpg", "ig/t/14.jpg", "ig/t/05.jpg"]} /></Obj>
        <Obj z={1} className="ob-sd"><Sd /></Obj>
        <Obj z={2} className="ob-note"><span className="di-hand">luz · historia · corte</span></Obj>

        <div className="di-pins">
          {pins.map((p) => (
            <Pin key={p.t} p={p} scrollY={scrollY} />
          ))}
        </div>

        <div className="di-hero-stage">
          <motion.article className="di-hero-card paper" style={{ rotateX: rx, rotateY: ry }}>
            <motion.i className="di-sheen" style={{ background: sheen }} />
            <button className="di-hero-photo" onClick={() => open({ kind: "img", src: `${M}/p/felipe.png`, t: hero.name, text: hero.essence })} aria-label="Ver foto">
              <img src={`${M}/p/felipe.png`} alt="Felipe Hincapié" />
              <span className="di-hero-caption">
                <Hand delay={far ? 3.2 : 0.3}>Hola, soy</Hand>
                <Hand as="h1" delay={far ? 3.6 : 0.7}>{hero.name}</Hand>
              </span>
            </button>
            <div className="di-hero-text">
              <p className="di-essence">{hero.essence}</p>
              <p className="di-role">{hero.role}</p>
              <Contact />
            </div>
          </motion.article>
        </div>
      </motion.div>
      <p className="di-scroll di-hand">baja despacio ↓</p>
    </section>
  );
}

function Pin({ p, scrollY }: { p: (typeof pins)[number]; scrollY: MotionValue<number> }) {
  const y = useTransform(scrollY, [0, 900], [0, -p.z * 3]);
  return (
    <motion.a href={p.go} className="di-pin" style={{ left: p.x, top: p.y, y, ["--z" as string]: p.z / 10 }} initial={{ rotate: p.rot }} whileHover={{ rotate: 0, scale: 1.1, zIndex: 9 }}>
      <i className="di-thumbtack" />
      <img src={`${M}/${p.img}`} alt="" />
      <span>{p.t}</span>
    </motion.a>
  );
}

/* ---------- 2. quién soy ahora: barras que se abren en el visor ---------- */
function Skills() {
  return (
    <section className="di-sec" id="habilidades">
      <motion.article className="di-sheet-v paper" initial={{ y: 80, rotate: 2, opacity: 0 }} whileInView={{ y: 0, rotate: -0.6, opacity: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.9, ease }}>
        <span className="di-tape-on" />
        <h2 className="di-h2">Quién soy ahora</h2>
        <Hand className="di-sub">pasa el mouse o baja despacio: cada barra se abre en el visor</Hand>
        <div className="di-skills">
          {skills.map((s) => (
            <SkillRow key={s.n} s={s} />
          ))}
        </div>
      </motion.article>
    </section>
  );
}

function SkillRow({ s }: { s: (typeof skills)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const center = useInView(ref, { margin: "-44% 0px -44% 0px" });
  const [hov, setHov] = useState(false);
  const on = hov || center;
  const [num, setNum] = useState(0);
  const numRef = useRef(0);
  useEffect(() => {
    const c = animate(numRef.current, on ? s.v : 0, {
      duration: on ? 0.9 : 0.35,
      ease: "easeOut",
      onUpdate: (v) => {
        numRef.current = v;
        setNum(Math.round(v));
      },
    });
    return c.stop;
  }, [on, s.v]);
  return (
    <div ref={ref} className={`di-skill ${on ? "on" : ""}`} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <i className="di-vf" />
      <div className="di-skill-top">
        <b>{s.n}</b>
        <div className="di-bar-track">
          <motion.div className="di-bar-fill" animate={{ width: on ? `${s.v}%` : "4%" }} transition={{ duration: on ? 0.9 : 0.4, ease }} />
        </div>
        <span className="di-lvl">{num}</span>
      </div>
      <AnimatePresence initial={false}>
        {on && (
          <motion.ul className="di-tools-chips" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
            {s.tools.map((t, k) => (
              <motion.li key={t} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * k, type: "spring", stiffness: 300, damping: 20 }}>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- 3. cómo llegué hasta acá ---------- */
function Experience() {
  const [on, setOn] = useState(exp.length - 2);
  return (
    <section className="di-sec" id="experiencia">
      <motion.article className="di-sheet-v di-sheet-wide paper" initial={{ y: 80, rotate: -1.5, opacity: 0 }} whileInView={{ y: 0, rotate: 0.4, opacity: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.9, ease }}>
        <h2 className="di-h2">Cómo llegué hasta acá</h2>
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

/* ---------- 4. el diario ---------- */
function Spiral() {
  const n = igCount;
  return (
    <div className="di-spiral">
      {Array.from({ length: n }).map((_, k) => {
        const idx = n - 1 - k; // la primera foto en el centro
        const a = k * 0.62;
        const r = 10 + k * 5.2;
        const s = 0.55 + k * 0.012;
        return (
          <motion.a
            key={idx}
            href="https://instagram.com/felipe.hinca"
            target="_blank"
            rel="noreferrer"
            className="di-sp"
            style={{ left: `calc(50% + ${Math.cos(a) * r}px)`, top: `calc(50% + ${Math.sin(a) * r * 0.86}px)`, rotate: (k % 5) * 3 - 6, zIndex: k, scale: s }}
            whileHover={{ scale: 1.8, rotate: 0, zIndex: 99 }}
          >
            <img src={`${M}/ig/t/${String(idx).padStart(2, "0")}.jpg`} alt="" loading="lazy" />
          </motion.a>
        );
      })}
    </div>
  );
}

function ReelCard({ r, open, style }: { r: R; open: (o: Open) => void; style?: object }) {
  const v = useRef<HTMLVideoElement>(null);
  const src = preview(r);
  return (
    <motion.button
      className="di-arc-card"
      style={style}
      whileHover={{ y: -26, rotate: 0, scale: 1.12, zIndex: 20 }}
      onHoverStart={() => v.current?.play().catch(() => {})}
      onHoverEnd={() => v.current?.pause()}
      onClick={() => open(reelOpen(r))}
      aria-label={`Ver ${r.t}`}
    >
      <img src={`${M}/v/${r.k}.jpg`} alt="" loading="lazy" />
      {src && <video ref={v} src={src} muted loop playsInline preload="none" />}
      <span>{r.t}</span>
    </motion.button>
  );
}

function Arc({ ks, open, size = 96 }: { ks: string[]; open: (o: Open) => void; size?: number }) {
  const list = ks.map((k) => allReels.find((r) => r.k === k)!).filter(Boolean);
  const n = list.length;
  return (
    <div className="di-arc" style={{ height: size * 2.15 }}>
      {list.map((r, i) => {
        const t = n === 1 ? 0 : i / (n - 1) - 0.5;
        return <ReelCard key={r.k} r={r} open={open} style={{ width: size, left: `calc(50% + ${t * n * size * 0.62}px - ${size / 2}px)`, top: Math.abs(t) * size * 0.6, rotate: t * 24 }} />;
      })}
    </div>
  );
}

function Palette({ c }: { c: string[][] }) {
  return (
    <div className="di-pal">
      {c.map(([n, h]) => (
        <div key={n}>
          <i style={{ background: h }} />
          <span>{n}</span>
        </div>
      ))}
    </div>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 70" className={`di-arrow ${flip ? "flip" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <motion.path d="M6 10 C 40 4, 80 18, 104 52" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} />
      <motion.path d="M90 50 L 105 54 L 106 38" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.25, delay: 0.55 }} />
    </svg>
  );
}

function SaraEp({ i, t, id, open }: { i: number; t: string; id: string; open: (o: Open) => void }) {
  return (
    <motion.button className="di-ep" style={{ rotate: (i - 2) * 2 }} whileHover={{ y: -10, rotate: 0, scale: 1.08, zIndex: 9 }} onClick={() => open({ kind: "frame", src: drive(id), t, sub: "Sara se pregunta", ratio: "v" })}>
      <video src={`${M}/v/s/sara${i + 1}.mp4`} poster={`${M}/v/sara${i + 1}.jpg`} muted loop autoPlay playsInline />
      <b>{String(i + 1).padStart(2, "0")}</b>
      <span>{t}</span>
    </motion.button>
  );
}

function Media({ id, open }: { id: string; open: (o: Open) => void }) {
  switch (id) {
    case "mirada":
      return (
        <div className="di-col">
          <Spiral />
          <p className="di-foot-notes">
            <sup>1</sup>{" "}
            <a href={portfolios[0].url.replace("?embed", "")} target="_blank" rel="noreferrer">Portafolio</a> · <sup>2</sup>{" "}
            <a href="https://instagram.com/felipe.hinca" target="_blank" rel="noreferrer">Instagram</a> · <sup>3</sup>{" "}
            <a href="https://behance.net/felipehinca" target="_blank" rel="noreferrer">Behance</a>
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
            <div key={p.t} className={`di-port-item p${i}`}>
              <p className="di-hand di-port-note">{i ? "¿o mi fotografía de producto?" : "clic aquí para ver mis eventos y retratos"}</p>
              <Arrow flip={!!i} />
              <motion.button whileHover={{ y: -8, rotate: 0, scale: 1.04 }} style={{ rotate: i ? 4 : -4 }} onClick={() => open({ kind: "frame", src: p.url, t: p.t, ratio: "doc" })}>
                <img src={`${M}/${p.img}`} alt="" />
                <b>{p.t}</b>
              </motion.button>
            </div>
          ))}
        </div>
      );
    case "codigo":
      return (
        <div className="di-cork">
          {[
            ["Riwi", "bootcamp de desarrollo, 2025"],
            ["Lógica", "veo mis proyectos como sistemas"],
            ["Automatizar", "y construir flujos de trabajo"],
            ["Mis herramientas", "las cuento más abajo ↓"],
          ].map(([t, d], i) => (
            <motion.div key={t} className={`di-note n${i}`} whileHover={{ rotate: 0, scale: 1.05 }}>
              <i className="di-thumbtack" />
              <b>{t}</b>
              <span>{d}</span>
            </motion.div>
          ))}
          <a className="di-btn di-cork-btn" href="#herramientas">Ver mis herramientas</a>
        </div>
      );
    case "fullface":
      return (
        <div className="di-col">
          <Arc ks={fullfaceReels} open={open} size={88} />
          <Hand className="di-side">testimoniales, educativos y formatos juego · toca uno</Hand>
        </div>
      );
    case "sara":
      return (
        <div className="di-col">
          <div className="di-eps">
            {sara.map(([t, id], i) => (
              <SaraEp key={id} i={i} t={t} id={id} open={open} />
            ))}
          </div>
          <ul className="di-gear">
            {saraGear.map((g) => (
              <li key={g}>#{g.replace(/\s/g, "")}</li>
            ))}
          </ul>
        </div>
      );
    case "amare":
    case "celis": {
      const b = brands[id];
      return (
        <div className="di-col">
          <Arc ks={b.reels} open={open} size={90} />
          <div className="di-brand">
            <Palette c={b.palette} />
            <div>
              <p className="di-hand">{b.voice}</p>
              <p className="di-hand di-brand-note">{b.note}</p>
            </div>
          </div>
        </div>
      );
    }
  }
  return null;
}

function Text({ c, n }: { c: (typeof chapters)[number]; n: number }) {
  return (
    <div className="di-pagetext">
      <p className="di-running">Diario de creación</p>
      <p className="di-kicker">{c.kicker}</p>
      <h2>{c.t}</h2>
      {c.body.map((b, k) => (
        <p key={k} className={k === 0 ? "di-lead" : "di-body"}>
          {b}
        </p>
      ))}
      <span className="di-folio">{n}</span>
    </div>
  );
}

function Book({ open }: { open: (o: Open) => void }) {
  const ref = useRef<HTMLElement>(null);
  const n = chapters.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, (p) => {
    const v = Math.min(n - 1, Math.max(0, p * (n - 1)));
    const f = Math.floor(v);
    const t = Math.min(1, Math.max(0, (v - f - 0.12) / 0.76));
    return f + t * t * (3 - 2 * t);
  });
  const [cur, setCur] = useState(0);
  useMotionValueEvent(pos, "change", (v) => setCur(Math.round(v)));
  const go = (i: number) => {
    const el = ref.current;
    if (!el || i < 0) return;
    scrollTo({ top: el.offsetTop + (i / (n - 1)) * (el.offsetHeight - innerHeight) + 1, behavior: "smooth" });
  };

  // las páginas se asientan solas: imanes de scroll en cada hoja
  // si dejas de bajar a mitad de una hoja, la hoja termina de pasar sola
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const f = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = el.offsetHeight - innerHeight;
        if (r.top > 0 || r.bottom < innerHeight) return;
        const v = (-r.top / span) * (n - 1);
        const i = Math.round(v);
        if (Math.abs(v - i) < 0.02) return;
        scrollTo({ top: el.offsetTop + (i / (n - 1)) * span + 1, behavior: "smooth" });
      }, 160);
    };
    addEventListener("scroll", f, { passive: true });
    return () => {
      clearTimeout(t);
      removeEventListener("scroll", f);
    };
  }, [n]);

  // los pines de la portada abren su hoja
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      const id = a?.getAttribute("href")?.slice(1);
      const i = chapters.findIndex((c) => c.id === id);
      if (i >= 0) {
        e.preventDefault();
        go(i);
      }
    };
    addEventListener("click", h);
    return () => removeEventListener("click", h);
  });

  return (
    <section ref={ref} className="di-diary" style={{ height: `${n * 85}vh` }} id="diario">
      <div className="di-stick">
        <div className="di-shake di-book-cam">
          <div className="di-book">
            <div className="di-cover" />
            <div className="di-edges" />
            <nav className="di-tabs" aria-label="Capítulos">
              {chapters.map((c, i) => (
                <button key={c.id} className={cur === i ? "on" : ""} style={{ top: `${3 + i * 11.8}%` }} onClick={() => go(i)}>
                  {c.tab}
                </button>
              ))}
            </nav>
            <div className="di-face di-face-l di-base">
              <Text c={chapters[0]} n={1} />
            </div>
            <div className="di-face di-face-r di-base">
              <div className="di-pagemedia">
                <Media id={chapters[n - 1].id} open={open} />
              </div>
              <span className="di-folio">{2 * n}</span>
            </div>
            {chapters.slice(0, -1).map((c, k) => (
              <Sheet key={c.id} k={k} n={n} pos={pos} front={<Media id={c.id} open={open} />} back={<Text c={chapters[k + 1]} n={2 * k + 3} />} />
            ))}
            <span className="di-ribbon" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Sheet({ k, n, pos, front, back }: { k: number; n: number; pos: MotionValue<number>; front: ReactNode; back: ReactNode }) {
  const t = useTransform(pos, (v) => Math.min(1, Math.max(0, v - k)));
  const rotateY = useTransform(t, (v) => -180 * v);
  const z = useTransform(t, (v) => (v <= 0 ? n - k + 3 : v >= 1 ? k + 3 : 2 * n + 6));
  const curlF = useTransform(t, [0, 0.5], [0, 0.55]);
  const curlB = useTransform(t, [0.5, 1], [0.55, 0]);
  return (
    <motion.div className="di-sheet" style={{ rotateY, zIndex: z }}>
      <div className="di-face di-face-r di-front">
        <div className="di-pagemedia">{front}</div>
        <span className="di-folio">{2 * k + 2}</span>
        <motion.i className="di-curl" style={{ opacity: curlF }} />
      </div>
      <div className="di-face di-face-l di-back">
        {back}
        <motion.i className="di-curl" style={{ opacity: curlB }} />
      </div>
    </motion.div>
  );
}

/* celular: hojas sueltas, una debajo de otra */
function Pages({ open }: { open: (o: Open) => void }) {
  return (
    <section className="di-mpages" id="diario">
      {chapters.map((c, i) => (
        <motion.article key={c.id} id={c.id} className="di-msheet paper" initial={{ y: 60, opacity: 0, rotate: i % 2 ? 1.5 : -1.5 }} whileInView={{ y: 0, opacity: 1, rotate: i % 2 ? 0.5 : -0.5 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.7, ease }}>
          <Text c={c} n={i + 1} />
          <div className="di-pagemedia">
            <Media id={c.id} open={open} />
          </div>
        </motion.article>
      ))}
    </section>
  );
}

/* ---------- 5. mis herramientas, en la pantalla de mi computador ---------- */
function MenuMock() {
  return (
    <div className="di-menumock">
      <div className="di-mm-card">
        <p>pin.it/3xK9…</p>
        <div className="di-mm-prog">
          <motion.i initial={{ width: "8%" }} animate={{ width: "92%" }} transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.8 }} />
        </div>
        <small>Auto ● descargando a Referencias/</small>
      </div>
    </div>
  );
}

function PipeAnim() {
  return (
    <div className="di-pipeanim">
      <div className="pa-file pa-in">
        <img src={`${M}/v/amnacimiento.jpg`} alt="" />
        <span>video.mov</span>
      </div>
      <div className="pa-machine">
        <b>pipe</b>
        <i />
      </div>
      <div className="pa-out">
        <div className="pa-tl">
          {[0, 1, 2].map((r) => (
            <div key={r} className="pa-track">
              {[0, 1, 2, 3].map((c) => (
                <i key={c} style={{ animationDelay: `${1.4 + r * 0.15 + c * 0.12}s`, width: `${14 + ((r + c * 3) % 4) * 7}%` }} />
              ))}
            </div>
          ))}
        </div>
        <span className="pa-xml">corte.xml</span>
      </div>
    </div>
  );
}

function NotifAnim() {
  const items = [
    ["AMARE", "Reel del jueves: listo para revisión"],
    ["Celis", "Guion de la semana: falta aprobar"],
    ["Hoy", "Grabación 3:00 p. m. · llevar luces"],
  ];
  return (
    <div className="di-notif">
      {items.map(([t, d], i) => (
        <motion.div key={t} className="nf" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.5, type: "spring", stiffness: 160, damping: 16 }}>
          <b>{t}</b>
          <span>{d}</span>
        </motion.div>
      ))}
    </div>
  );
}

function Tools({ open }: { open: (o: Open) => void }) {
  const [i, setI] = useState(0);
  const s = systems[i];
  return (
    <section className="di-sec di-tools-sec" id="herramientas">
      <div className="di-tools-head">
        <h2 className="di-h2 on-dark">Mis herramientas</h2>
        <p>Para mí no basta con contar una buena historia. Me importan los flujos de trabajo y ser óptimo para sostener estándares de calidad. Por eso construí estas herramientas.</p>
      </div>
      <div className="di-pc">
        <div className="di-screen">
          <div className="di-menubar">
            <b></b>
            <span>Pipe te cuenta</span>
            <i>{s.n}</i>
          </div>
          <div className="di-desktop">
            <nav className="di-apps">
              {systems.map((x, k) => (
                <button key={x.n} className={k === i ? "on" : ""} onClick={() => setI(k)} onMouseEnter={() => setI(k)}>
                  <span className="di-appicon">{x.n.slice(0, 1)}</span>
                  <b>{x.n}</b>
                </button>
              ))}
            </nav>
            <AnimatePresence mode="wait">
              <motion.article key={s.n} className="di-window" initial={{ opacity: 0, scale: 0.94, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.28, ease }}>
                <div className="di-win-bar">
                  <i />
                  <i />
                  <i />
                  <span>README.md · {s.n}</span>
                </div>
                <div className="di-win-body">
                  <header>
                    <h3>{s.n}</h3>
                    <Hand className="di-readme-tag">{s.tag}</Hand>
                  </header>
                  <div className="di-shots">
                    {s.anim === "pipe" && <PipeAnim />}
                    {s.anim === "notif" && <NotifAnim />}
                    {s.anim === "dl" && <MenuMock />}
                    {s.imgs.map((img) => (
                      <button key={img} onClick={() => open({ kind: "img", src: `${M}/tools/${img}`, t: s.n, text: s.why })}>
                        <img src={`${M}/tools/${img}`} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                  <div className="di-readme-body">
                    <div>
                      <h4>Para qué me sirve</h4>
                      <p>{s.why}</p>
                    </div>
                    <div>
                      <h4>Cómo funciona</h4>
                      <ol>
                        {s.steps.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ol>
                      <p className="di-made">
                        <b>Hecho con</b> {s.made}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
        <div className="di-pc-chin" />
        <div className="di-pc-stand" />
      </div>
    </section>
  );
}

/* ---------- 6. la caja: un carrito la tira, cae, se abre y la hoja gira ---------- */
function Car() {
  return (
    <svg viewBox="0 0 260 120" className="di-car-svg">
      <path d="M20 78 Q22 52 60 48 L92 22 Q100 16 112 16 L172 16 Q184 16 192 26 L214 50 Q244 54 246 78 L246 88 L20 88 Z" fill="#3a7268" />
      <path d="M100 26 L118 26 L118 50 L80 50 Z M126 26 L170 26 Q178 26 184 34 L196 50 L126 50 Z" fill="#cfe8df" opacity=".9" />
      <rect x="20" y="70" width="226" height="6" fill="#2a5a52" />
      <circle cx="232" cy="66" r="5" fill="#ffe2a8" />
      <g className="di-wheel" style={{ transformOrigin: "70px 90px" }}>
        <circle cx="70" cy="90" r="20" fill="#1a1714" />
        <circle cx="70" cy="90" r="8" fill="#cfc6b8" />
        <rect x="68" y="72" width="4" height="36" fill="#cfc6b8" opacity=".5" />
      </g>
      <g className="di-wheel" style={{ transformOrigin: "196px 90px" }}>
        <circle cx="196" cy="90" r="20" fill="#1a1714" />
        <circle cx="196" cy="90" r="8" fill="#cfc6b8" />
        <rect x="194" y="72" width="4" height="36" fill="#cfc6b8" opacity=".5" />
      </g>
    </svg>
  );
}

function Outro() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.45, once: true });
  const [ph, setPh] = useState(0); // 1 llega el carro · 2 cae la caja · 3 se abre · 4 la hoja gira
  useEffect(() => {
    if (!inView) return;
    const ts = [setTimeout(() => setPh(1), 50), setTimeout(() => setPh(2), 1500), setTimeout(() => setPh(3), 3300), setTimeout(() => setPh(4), 4300)];
    return () => ts.forEach(clearTimeout);
  }, [inView]);
  const skip = () => setPh((p) => (p < 3 ? 3 : 4));
  return (
    <section ref={ref} className="di-outro" id="contacto">
      <div className={`di-stage-box ph${ph}`}>
        <motion.div className="di-car" initial={{ x: "-75vw" }} animate={ph >= 1 ? { x: ph >= 2 ? "80vw" : "-6vw" } : { x: "-75vw" }} transition={ph >= 2 ? { duration: 1.1, ease: "easeIn", delay: 0.15 } : { duration: 1.1, ease: [0.2, 0.8, 0.3, 1] }}>
          <Car />
        </motion.div>
        <motion.div
          className="di-box"
          role="button"
          tabIndex={0}
          aria-label="Abrir la caja"
          onClick={skip}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && skip()}
          initial={{ x: "-75vw", y: -150, rotate: -6 }}
          animate={
            ph === 0 ? { x: "-75vw", y: -150, rotate: -6 } : ph === 1 ? { x: "-6vw", y: -150, rotate: -6 } : { x: 0, y: [-150, -320, 0, -34, 0, -8, 0], rotate: [-6, 14, 0, -3, 0, 0, 0] }
          }
          transition={ph === 1 ? { duration: 1.1, ease: [0.2, 0.8, 0.3, 1] } : { duration: 1.2, times: [0, 0.3, 0.62, 0.74, 0.86, 0.94, 1], ease: "easeOut" }}
        >
          <span className="di-box-back" />
          <motion.div className="di-box-card" initial={false} animate={ph >= 3 ? { y: -250 } : { y: 0 }} transition={{ type: "spring", stiffness: 90, damping: 14 }}>
            <motion.div className="di-card3d" animate={{ rotateY: ph >= 4 ? 180 : 0 }} transition={{ duration: 0.8, ease }}>
              <div className="di-card-face paper">
                <p>Pienso fuera de la caja.</p>
              </div>
              <div className="di-card-face di-card-back paper">
                <b className="di-hand">Es mi principal fortaleza.</b>
                <span className="di-hand">Cuéntame de tu proyecto y te cuento qué puedo sumarle a tu mirada.</span>
              </div>
            </motion.div>
          </motion.div>
          <span className="di-box-lid" />
          <span className="di-box-front">
            <small>Mi nombre es</small>
            <strong>Felipe Hincapié</strong>
          </span>
        </motion.div>
      </div>
      <motion.div className="di-out-contact" initial={{ opacity: 0, y: 20 }} animate={ph >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 0.7 }}>
        <Contact big />
      </motion.div>
    </section>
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
  const first = useRef(!sessionStorage.getItem("di-intro"));
  const [far, setFar] = useState(first.current);
  const [skip, setSkip] = useState(false);
  const [open, setOpen] = useState<Open | null>(null);
  const mobile = useMobile();

  // la cámara arranca alta sobre el escritorio y baja hasta la hoja
  useEffect(() => {
    if (!first.current) return;
    sessionStorage.setItem("di-intro", "1");
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const h = document.documentElement;
    h.style.overflow = "hidden";
    const t = setTimeout(() => setFar(false), 700);
    const u = setTimeout(() => (h.style.overflow = ""), 3500);
    const s = () => {
      setSkip(true);
      setFar(false);
      h.style.overflow = "";
    };
    addEventListener("wheel", s, { once: true });
    addEventListener("touchstart", s, { once: true });
    addEventListener("keydown", s, { once: true });
    return () => {
      clearTimeout(t);
      clearTimeout(u);
      removeEventListener("wheel", s);
      removeEventListener("touchstart", s);
      removeEventListener("keydown", s);
      h.style.overflow = "";
    };
  }, []);

  return (
    <div className="di">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </svg>
      <Desk />
      <header className="di-top">
        <a href="#inicio" className="di-hand di-logo">
          Pipe <em>te cuenta</em>
        </a>
      </header>
      <Hero open={setOpen} far={far} skip={skip} />
      <Skills />
      <Experience />
      {mobile ? <Pages open={setOpen} /> : <Book open={setOpen} />}
      <Tools open={setOpen} />
      <Outro />
      <footer className="di-foot di-hand">hecho a mano (y con Claude) · Medellín {new Date().getFullYear()}</footer>
      <Modal o={open} close={() => setOpen(null)} />
    </div>
  );
}
