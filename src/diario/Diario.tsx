import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring, MotionValue, AnimatePresence, useInView } from "framer-motion";
import { M, hero, links, pins, skills, chapters, igCount, igPosts, portfolios, sara, saraGear, brands, systems, reels, ff, films, more, retitle, fullfaceReels, fullfaceTags, saraTags } from "./data";
import { Lamp, Camera, Cup, Pencil, Clip, FilmStrip, Sd } from "./objects";
import { play, soundOn, setSound } from "./sound";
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
      mx.set((e.clientX / innerWidth - 0.5) * 160);
      my.set((e.clientY / innerHeight - 0.5) * 120);
    };
    addEventListener("pointermove", m, { passive: true });
    return () => removeEventListener("pointermove", m);
  }, [mx, my]);
  const scale = useTransform(p, [0, 1], [1.04, 1.12]);
  return (
    <div className="di-desk" aria-hidden>
      <motion.div className="di-wood" style={{ scale }} />
      <motion.div className="di-lamp" style={{ x: sx, y: sy }} />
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
  return (
    <section className="di-hero" id="inicio">
      <motion.div
        className="di-world"
        initial={far ? { scale: 0.34, rotate: -6, y: 40 } : false}
        animate={far ? { scale: 0.34, rotate: -6, y: 40 } : { scale: 1, rotate: 0, y: 0 }}
        transition={{ duration: skip ? 0.6 : 3, ease }}
        onAnimationComplete={() => !far && !skip && play("shutter")}
      >
        <div className="di-scene" aria-hidden />
        <div className="di-beam" aria-hidden />
        <div className="di-pins">
          {pins.map((p) => (
            <Pin key={p.t} p={p} scrollY={scrollY} />
          ))}
        </div>

        <div className="di-hero-stage">
          <article className="di-hero-card paper">
            <button className="di-hero-photo" onClick={() => (play("photo"), open({ kind: "img", src: `${M}/p/felipe.png`, t: hero.name, text: hero.essence }))} aria-label="Ver foto">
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
          </article>
        </div>
      </motion.div>
      <p className="di-scroll di-hand">baja despacio ↓</p>
    </section>
  );
}

function Pin({ p, scrollY }: { p: (typeof pins)[number]; scrollY: MotionValue<number> }) {
  const y = useTransform(scrollY, [0, 900], [0, -p.z * 3]);
  return (
    <motion.a href={p.go} onHoverStart={() => play("pin")} className="di-pin" style={{ left: p.x, top: p.y, y, ["--z" as string]: p.z / 10 }} initial={{ rotate: p.rot }} whileHover={{ rotate: 0, scale: 1.1, zIndex: 9 }}>
      <i className="di-thumbtack" />
      <img src={`${M}/${p.img}`} alt="" />
      <span>{p.t}</span>
    </motion.a>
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
            href={`https://www.instagram.com/p/${igPosts[idx]}/`}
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

// los reels repartidos sobre la hoja, como fotos pegadas sin orden: tamaños y giros distintos
const slots = [
  [1, 6, 23, -6], [25, 0, 20, 4], [46, 9, 25, -2], [72, 1, 22, 7],
  [7, 44, 21, 5], [32, 47, 24, -5], [58, 41, 20, 3], [79, 49, 19, -8],
];
function Arc({ ks, open, ratio = 1.3, seed = 0 }: { ks: string[]; open: (o: Open) => void; size?: number; ratio?: number; seed?: number }) {
  const list = ks.map((k) => allReels.find((r) => r.k === k)!).filter(Boolean);
  return (
    <div className="di-scatter" style={{ aspectRatio: ratio }}>
      {list.map((r, i) => {
        const [x, y, w, rot] = slots[(i + seed) % slots.length];
        return <ReelCard key={r.k} r={r} open={open} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, rotate: rot, zIndex: i + 1 }} />;
      })}
    </div>
  );
}

function Palette({ c }: { c: string[][] }) {
  return (
    <div className="di-pal">
      {c.map(([n, h], i) => (
        <div key={n}>
          <svg viewBox="0 0 64 28" className="di-brush" style={{ transform: `rotate(${(i % 3) * 3 - 3}deg)` }}>
            <path d="M3 15 C 7 6, 21 4, 35 5 S 57 3, 61 9 C 64 14, 59 20, 50 21 S 23 25, 12 23 C 5 22, 1 19, 3 15 Z" fill={h} />
            <path d="M8 11 C 22 9, 40 9, 56 10 M10 17 C 24 16, 40 17, 54 15" stroke="#fff" strokeOpacity=".22" strokeWidth="1.2" fill="none" />
            <path d="M3 15 C 7 6, 21 4, 35 5 S 57 3, 61 9 C 64 14, 59 20, 50 21 S 23 25, 12 23 C 5 22, 1 19, 3 15 Z" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth=".8" />
          </svg>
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
  const v = useRef<HTMLVideoElement>(null);
  return (
    <motion.button className="di-ep" onHoverStart={() => v.current?.play().catch(() => {})} onHoverEnd={() => v.current?.pause()} style={{ rotate: (i - 2) * 2 }} whileHover={{ y: -10, rotate: 0, scale: 1.08, zIndex: 9 }} onClick={() => open({ kind: "frame", src: drive(id), t, sub: "Sara se pregunta", ratio: "v" })}>
      <video ref={v} src={`${M}/v/s/sara${i + 1}.mp4`} poster={`${M}/v/sara${i + 1}.jpg`} muted loop playsInline preload="none" />
      <b>{String(i + 1).padStart(2, "0")}</b>
      <span>{t}</span>
    </motion.button>
  );
}

function SkillsPage() {
  const [on, setOn] = useState(0);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched) return;
    const t = setInterval(() => setOn((i) => (i + 1) % skills.length), 3500);
    return () => clearInterval(t);
  }, [touched]);
  const pick = (i: number, sound: "tick" | "select") => {
    setTouched(true);
    if (i !== on) play(sound);
    setOn(i);
  };
  const s = skills[on];
  return (
    <div className="di-skp">
      {skills.map((x, i) => (
        <div key={x.n} className={`di-skill ${i === on ? "on" : ""}`} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i, "tick")} onClick={() => pick(i, "select")}>
          <i className="di-vf" />
          <div className="di-skill-top">
            <b>{x.n}</b>
            <div className="di-bar-track">
              <motion.div className="di-bar-fill" initial={{ width: 0 }} whileInView={{ width: `${x.v}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.08, ease }} />
            </div>
            <span className="di-lvl">{x.v}</span>
          </div>
        </div>
      ))}
      <div className="di-chips-stage">
        <AnimatePresence initial={false}>
          <motion.ul key={s.n} className="di-tools-chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            {s.tools.map((t, k) => (
              <motion.li key={t} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.04 * k, duration: 0.25 }}>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Tags({ t }: { t: string[] }) {
  return (
    <ul className="di-tags">
      {t.map((x) => (
        <li key={x}>#{x}</li>
      ))}
    </ul>
  );
}

function Media({ id, open }: { id: string; open: (o: Open) => void }) {
  switch (id) {
    case "quien":
      return <SkillsPage />;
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
          <Arc ks={fullfaceReels} open={open} ratio={1.25} seed={0} />
          <Tags t={fullfaceTags} />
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
          <Tags t={saraTags} />
          <ul className="di-gear">
            {saraGear.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      );
    case "amare":
    case "celis": {
      const b = brands[id];
      return (
        <div className="di-col">
          <Arc ks={b.reels} open={open} ratio={1.18} seed={id === "celis" ? 3 : 1} />
          <div className="di-brand">
            <Palette c={b.palette} />
            <div>
              <p className="di-brand-voice">{b.voice}</p>
              <Tags t={b.tags} />
            </div>
          </div>
        </div>
      );
    }
  }
  return null;
}

/* ==así== se resalta con marcador rosado */
function Ink({ text }: { text: string }) {
  return (
    <>
      {text.split("==").map((part, i) =>
        i % 2 ? (
          <mark key={i} className="di-hl">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Underline() {
  return (
    <svg className="di-uline" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
      <path d="M2 8 C 60 3, 120 10, 180 6 S 270 4, 298 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Text({ c, n }: { c: (typeof chapters)[number]; n: number }) {
  return (
    <div className="di-pagetext">
      {c.doodle && <img className={`di-doodle d-${c.doodle}`} src={`${M}/doodle/${c.doodle}.png`} alt="" aria-hidden />}
      <p className="di-running">Diario de creación</p>
      <p className="di-kicker">{c.kicker}</p>
      <h2>
        {c.t}
        <Underline />
      </h2>
      {c.body.map((b, k) => (
        <p key={k} className={k === 0 ? "di-lead" : "di-body"}>
          <Ink text={b} />
        </p>
      ))}
      {c.note && (
        <p className={`di-postit p${n % 3}`}>
          <i className="di-tape-mini" />
          {c.note}
        </p>
      )}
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
  useMotionValueEvent(pos, "change", (v) => {
    const c = Math.round(v);
    setCur((p) => {
      if (p !== c) play("page");
      return c;
    });
  });
  const go = (i: number) => {
    const el = ref.current;
    if (!el || i < 0) return;
    scrollTo({ top: el.offsetTop + (i / (n - 1)) * (el.offsetHeight - innerHeight) + 1, behavior: "smooth" });
  };

  // las páginas se asientan solas: imanes de scroll en cada hoja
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
                <button key={c.id} className={cur === i ? "on" : ""} style={{ top: `${2 + i * 10.8}%` }} onClick={() => go(i)}>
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
        <nav className="di-tl" aria-label="Etapas">
          <i className="di-tl-rail" />
          {chapters.map((c, i) => (
            <button key={c.id} className={cur === i ? "on" : i < cur ? "past" : ""} onClick={() => go(i)}>
              <i />
              <b>{c.kicker.split(" · ")[0]}</b>
              <span>{c.tab}</span>
            </button>
          ))}
        </nav>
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
  const th = ["ig/t/08.jpg", "ig/t/20.jpg", "ig/t/03.jpg", "ig/t/30.jpg", "ig/t/14.jpg", "ig/t/05.jpg"];
  return (
    <div className="di-dl">
      <div className="dl-browser">
        <div className="dl-url">pinterest.com/pin/…</div>
        <img src={`${M}/${th[0]}`} alt="" />
        <span className="dl-copy">Copiar enlace</span>
        <i className="dl-cursor" />
      </div>
      <div className="dl-card">
        <img src={`${M}/${th[0]}`} alt="" />
        <div>
          <b>Descargando…</b>
          <span className="dl-bar">
            <i />
          </span>
        </div>
      </div>
      <img className="dl-fly" src={`${M}/${th[0]}`} alt="" />
      <div className="dl-folder">
        <b>Referencias/</b>
        <div className="dl-grid">
          {th.slice(1).map((t) => (
            <img key={t} src={`${M}/${t}`} alt="" />
          ))}
          <img className="dl-new" src={`${M}/${th[0]}`} alt="" />
        </div>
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
        <b>Cortes</b>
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

function AppIcon({ n }: { n: string }) {
  const g: Record<string, [string, ReactNode]> = {
    Cortes: ["linear-gradient(160deg,#4f7cf0,#2f5bd3)", <path d="M6 6l12 12M6 18L18 6M3.5 6a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0zm0 12a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0z" />],
    Gargantua: ["linear-gradient(160deg,#2b3a66,#1c2847)", <><circle cx="12" cy="12" r="3.6" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(-20 12 12)" /></>],
    "Feed Simulator": ["linear-gradient(160deg,#7fd3e0,#4fb3c8)", <path d="M4 4h4.5v4.5H4zM9.75 4h4.5v4.5h-4.5zM15.5 4H20v4.5h-4.5zM4 9.75h4.5v4.5H4zM9.75 9.75h4.5v4.5h-4.5zM15.5 9.75H20v4.5h-4.5zM4 15.5h4.5V20H4zM9.75 15.5h4.5V20h-4.5zM15.5 15.5H20V20h-4.5z" />],
    Descargador: ["linear-gradient(160deg,#ffffff,#dfe7f5)", <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />],
    "Looper 24": ["linear-gradient(160deg,#30343f,#14161c)", <path d="M3 12h2l2-5 3 10 3-12 3 9 2-2h3" />],
  };
  const [bg, p] = g[n] ?? ["#ccc", null];
  const dark = n !== "Descargador";
  return (
    <span className="di-appicon2" style={{ background: bg }}>
      <svg viewBox="0 0 24 24" fill="none" stroke={dark ? "#fff" : "#2f5bd3"} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {p}
      </svg>
    </span>
  );
}

function Apple() {
  // una manzana sencilla, de las nuestras
  return (
    <svg viewBox="0 0 40 48" className="di-boot-apple" aria-hidden>
      <path d="M20 13c-3-3.5-12-4-14 5-2 9 4 24 9 24 2.2 0 3-1.3 5-1.3S22.8 42 25 42c5 0 11-15 9-24-2-9-11-8.5-14-5z" fill="#fff" />
      <path d="M20 12c0-5 3-8 7-9-1 4-3 7-7 9z" fill="#fff" />
    </svg>
  );
}

// ?still=1 deja la escena congelada en el cuadro exacto donde arranca el video (para capturarlo)
const STILL = typeof location !== "undefined" && new URLSearchParams(location.search).has("still");

function Tools({ open }: { open: (o: Open) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const seen = useInView(ref, { amount: 0.4, once: true });
  const [boot, setBoot] = useState<"off" | "logo" | "desk">(STILL ? "desk" : "off");
  const [app, setApp] = useState<number | null>(null);
  const [hand, setHand] = useState(false); // la cámara sale del computador al mundo real
  useEffect(() => {
    if (!seen || STILL) return;
    const ts = [setTimeout(() => setBoot("logo"), 300), setTimeout(() => (setBoot("desk"), play("select")), 2400), setTimeout(() => (setApp(0), play("app")), 3200)];
    return () => ts.forEach(clearTimeout);
  }, [seen]);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (STILL) return;
    if (p > 0.42 && !hand) {
      setBoot("desk");
      setApp(null);
      setHand(true);
    } else if (p < 0.2 && hand) setHand(false);
  });
  useEffect(() => {
    document.documentElement.classList.toggle("di-hand", hand);
    const v = vid.current;
    if (!v) return;
    if (hand) {
      v.currentTime = 0;
      v.muted = !soundOn();
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    } else v.pause();
  }, [hand]);
  useEffect(() => {
    if (!STILL) return;
    const t = setTimeout(() => sec.current && scrollTo({ top: sec.current.offsetTop + 2, behavior: "instant" as ScrollBehavior }), 300);
    document.documentElement.classList.add("di-still");
    return () => clearTimeout(t);
  }, []);
  const s = app === null ? null : systems[app];
  const launch = (k: number) => {
    play("app");
    setApp(k);
  };
  return (
    <section ref={sec} className={`di-tools-sec ${hand ? "hand" : ""}`} id="herramientas">
      <div className="di-tools-stick">
      <div className="di-tools-head">
        <h2 className="di-h2 on-dark">Mis herramientas</h2>
        <p>Para mí no basta con contar una buena historia. Me importan los flujos de trabajo y ser óptimo para sostener estándares de calidad. Por eso construí estas herramientas.</p>
      </div>
      <div className="di-pc" ref={ref}>
        <div className={`di-screen boot-${boot}`}>
          <AnimatePresence mode="wait">
            {boot !== "desk" ? (
              <motion.div key="boot" className="di-boot" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                {boot === "logo" && (
                  <motion.div className="di-boot-in" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
                    <Apple />
                    <span className="di-boot-bar">
                      <i />
                    </span>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div key="desk" className="di-desktop2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
                <div className="di-menubar">
                  <b></b>
                  <span>Pipe te cuenta</span>
                  <i>{s ? s.n : "Escritorio"}</i>
                </div>
                <div className="di-icons">
                  {systems.map((x, k) => (
                    <motion.button key={x.n} className="di-iconbtn" onClick={() => launch(k)} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + k * 0.08 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }}>
                      <AppIcon n={x.n} />
                      <span>{x.n}</span>
                    </motion.button>
                  ))}
                </div>
                <AnimatePresence>
                  {s && (
                    <motion.article
                      key={s.n}
                      className="di-window"
                      initial={{ opacity: 0, scale: 0.3, x: -220 + (app ?? 0) * 0, y: -120 }}
                      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                      exit={{ opacity: 0, scale: 0.4, y: 80 }}
                      transition={{ type: "spring", stiffness: 160, damping: 20 }}
                    >
                      <div className="di-win-bar">
                        <button className="di-win-close" onClick={() => setApp(null)} aria-label="Cerrar" />
                        <i />
                        <i />
                        <span>{s.n}</span>
                      </div>
                      <div className="di-win-body">
                        <header>
                          <AppIcon n={s.n} />
                          <h3>{s.n}</h3>
                          <span className="di-readme-tag">{s.tag}</span>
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
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="di-pc-chin" />
        <div className="di-pc-stand" />
      </div>
      <div className={`di-handoff ${hand ? "on" : ""}`} aria-hidden={!hand}>
        <img src={`${M}/v/handoff.jpg`} alt="" />
        <video ref={vid} src={`${M}/v/handoff.mp4`} playsInline preload="auto" />
      </div>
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

// vidrio roto: líneas que salen del golpe y anillos que las cruzan
function Cracks() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const cx = 500, cy = 290, n = 15;
  const ang = Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2 + rnd() * 0.3);
  const pt = (a: number, r: number) => `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r * 0.8).toFixed(1)}`;
  const rays = ang.map((a) => {
    const pts = [0, 90, 200, 330, 520, 760].map((r, k) => pt(a + (k ? (rnd() - 0.5) * 0.12 : 0), r + rnd() * 30));
    return `M${pts.join(" L")}`;
  });
  const rings = [55, 130, 240].map((r) => `M${ang.map((a) => pt(a, r + rnd() * 25)).join(" L")} Z`);
  return (
    <svg className="di-cracks" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[...rays, ...rings].map((d, i) => (
          <motion.path key={i} d={d} stroke="rgba(255,255,255,.85)" strokeWidth={i < n ? 1.6 : 1} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.18 + (i % 4) * 0.04, ease: "easeOut" }} />
        ))}
        <circle cx={cx} cy={cy} r="16" fill="rgba(255,255,255,.35)" />
      </g>
    </svg>
  );
}

function Outro() {
  const ref = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.55, once: true });
  // 1 el carro se acerca · 2 choca · 3 a través del vidrio: el video · 4 cae la caja · 5 sale la hoja con el viento · 6 tará
  const [ph, setPh] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const at = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
  useEffect(() => {
    if (!inView) return;
    at(100, () => (setPh(1), play("rush")));
    at(1450, () => (setPh(2), play("crash")));
    at(1650, () => play("scream"));
    at(3100, () => setPh(3)); // un silencio incómodo antes
    at(11000, () => setPh((p) => (p < 4 ? 4 : p))); // por si el video no termina
    return () => timers.current.forEach(clearTimeout);
  }, [inView]);
  useEffect(() => {
    if (ph === 3 && vid.current) {
      const v = vid.current;
      v.muted = !soundOn();
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => setPh(4));
      });
    }
    if (ph === 4) {
      play("thud");
      at(250, () => play("land"));
      at(1000, () => (setPh(5), play("lid")));
    }
    if (ph === 5) at(1500, () => (setPh(6), play("page")));
  }, [ph]);
  const skip = () => setPh(6);
  return (
    <section ref={ref} className={`di-outro ph${ph}`} id="contacto">
      <motion.div className="di-outro-stage" animate={ph === 2 ? { x: [0, -14, 12, -8, 6, -3, 0], y: [0, 8, -10, 6, -4, 2, 0] } : {}} transition={{ duration: 0.45 }}>
        {(ph === 1 || ph === 2) && (
          <motion.div className="di-car" initial={{ scale: 0.06, y: -40, opacity: 0.4, filter: "blur(2px)" }} animate={ph === 1 ? { scale: 3.6, y: 60, opacity: 1, filter: "blur(0px)" } : { scale: 3.6, y: 900, rotate: 14 }} transition={ph === 1 ? { duration: 1.35, ease: [0.7, 0, 1, 0.6] } : { duration: 0.9, delay: 0.7, ease: "easeIn" }}>
            <Car />
          </motion.div>
        )}
        <AnimatePresence>
          {ph === 3 && (
            <motion.div className="di-outro-video" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <video ref={vid} src={`${M}/v/outro.mp4`} playsInline preload="auto" onEnded={() => setPh(4)} />
            </motion.div>
          )}
        </AnimatePresence>
        {ph >= 4 && (
          <div className="di-stage-box">
            <motion.div className="di-box" initial={{ y: -700, rotate: -18 }} animate={{ y: [-700, 0, -46, 0, -10, 0], rotate: [-18, 4, -2, 0, 0, 0] }} transition={{ duration: 1, times: [0, 0.45, 0.62, 0.78, 0.9, 1], ease: "easeIn" }} onClick={skip}>
              <span className="di-box-back" />
              <motion.div
                className="di-box-card"
                initial={false}
                animate={ph >= 5 ? { y: [-0, -320, -260], x: [0, 60, -10], rotate: [0, 14, -4] } : { y: 0 }}
                transition={{ duration: 1.3, ease: "easeOut" }}
              >
                <motion.div className="di-card3d" animate={ph >= 5 && ph < 6 ? { rotateZ: [0, 6, -5, 4, 0] } : { rotateY: ph >= 6 ? 180 : 0 }} transition={ph >= 6 ? { duration: 0.8, ease } : { duration: 1.4, ease: "easeInOut" }}>
                  <div className="di-card-face paper">
                    <p>Pienso fuera de la caja.</p>
                  </div>
                  <div className="di-card-face di-card-back paper">
                    <b>Es mi principal fortaleza.</b>
                    <span>Cuéntame de tu proyecto y te cuento qué puedo sumarle a tu mirada.</span>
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
        )}
        {ph === 6 && <motion.span className="di-tara" initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.3, 1], opacity: 1 }} transition={{ duration: 0.5 }}>¡tará!</motion.span>}
      </motion.div>
      {ph >= 2 && <Cracks />}
      {ph === 2 && <motion.i className="di-flash" initial={{ opacity: 0.95 }} animate={{ opacity: 0 }} transition={{ duration: 0.35 }} />}
      {ph >= 1 && ph < 6 && (
        <button className="di-skip" onClick={skip}>
          saltar →
        </button>
      )}
      <motion.div className="di-out-contact" initial={{ opacity: 0, y: 20 }} animate={ph >= 6 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: 0.9 }}>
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

function SoundToggle() {
  const [on, setOn] = useState(soundOn());
  return (
    <button
      className={`di-sound ${on ? "on" : ""}`}
      onClick={() => {
        setSound(!on);
        setOn(!on);
        if (!on) play("select");
      }}
      aria-label={on ? "Silenciar" : "Activar sonido"}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        {on ? <path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" /> : <path d="M16 9l5 6M21 9l-5 6" />}
      </svg>
      <span className="di-hand">{on ? "sonido" : "sin sonido"}</span>
    </button>
  );
}

export default function Diario() {
  // en celular no hay bajada de cámara: entra directo a la hoja
  const first = useRef(!STILL && !sessionStorage.getItem("di-intro") && !matchMedia("(max-width: 860px)").matches);
  const [far, setFar] = useState(first.current);
  const [skip, setSkip] = useState(false);
  const [open, setOpen] = useState<Open | null>(null);
  const mobile = useMobile();
  // el CSS viejo pone scroll suave en toda la página; aquí estorba a los saltos de hoja
  useEffect(() => {
    const h = document.documentElement;
    const prev = h.style.scrollBehavior;
    h.style.scrollBehavior = "auto";
    return () => {
      h.style.scrollBehavior = prev;
    };
  }, []);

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
        <span />
        <SoundToggle />
      </header>
      <Hero open={setOpen} far={far} skip={skip} />
      {mobile ? <Pages open={setOpen} /> : <Book open={setOpen} />}
      <Tools open={setOpen} />
      <Outro />
      <footer className="di-foot di-hand">hecho a mano (y con Claude) · Medellín {new Date().getFullYear()}</footer>
      <Modal o={open} close={() => setOpen(null)} />
    </div>
  );
}
