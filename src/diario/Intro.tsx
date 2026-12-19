import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { soundOn } from "./sound";

/* Entrada: montaje de cortes rápidos con riser, golpe a negro y "pipe te cuenta"
   calado: las letras son huecos por donde se ve el escritorio. */

const T_TITLE = 3.767; // fin de los cortes (igual que el video)
const T_FLY = 4.82; // las letras vuelan hacia la cámara
const T_END = 5.6;

type Ph = "load" | "cut" | "title" | "fly";

export default function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: (skipped: boolean) => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const [ph, setPh] = useState<Ph>("load");
  const [out, setOut] = useState(false);
  const ended = useRef(false);
  const portrait = useRef(matchMedia("(max-aspect-ratio: 1/1)").matches);

  const finish = (skipped: boolean) => {
    if (ended.current) return;
    ended.current = true;
    if (skipped) {
      v.current?.pause();
      setOut(true);
      setTimeout(() => onDone(true), 280);
    } else onDone(false);
  };

  // arrancar el video; si el navegador no deja sonido, va en silencio
  useEffect(() => {
    const el = v.current!;
    let raf = 0;
    const tick = () => {
      const t = el.currentTime;
      setPh((p) => {
        if (t >= T_FLY && p !== "fly") return "fly";
        if (t >= T_TITLE && p === "cut") return "title";
        return p;
      });
      if (t >= T_END || el.ended) return finish(false);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      setPh("cut");
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("playing", start, { once: true });
    el.addEventListener("error", () => finish(true), { once: true });
    const go = async () => {
      el.muted = !soundOn();
      try {
        await el.play();
      } catch {
        el.muted = true;
        el.play().catch(() => finish(true));
      }
    };
    go();
    // si la red está lenta, no hacemos esperar a nadie
    const slow = setTimeout(() => el.currentTime === 0 && finish(true), 3500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(slow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (ph === "fly") onReveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ph]);

  // cualquier toque, rueda o tecla salta la entrada
  useEffect(() => {
    const s = () => finish(true);
    addEventListener("wheel", s, { once: true });
    addEventListener("pointerdown", s, { once: true });
    addEventListener("keydown", s, { once: true });
    return () => {
      removeEventListener("wheel", s);
      removeEventListener("pointerdown", s);
      removeEventListener("keydown", s);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const words = portrait.current ? ["pipe te", "cuenta"] : ["pipe te cuenta"];
  const title = ph === "title" || ph === "fly";

  return (
    <motion.div className="di-intro" animate={{ opacity: out ? 0 : 1 }} transition={{ duration: 0.28 }} aria-hidden>
      <video
        ref={v}
        className="di-intro-v"
        src={`/media/v/intro-${portrait.current ? "m" : "d"}.mp4`}
        playsInline
        preload="auto"
        style={{ visibility: title ? "hidden" : "visible" }}
      />
      {title && (
        <motion.svg
          className="di-intro-ko"
          initial={false}
          animate={ph === "fly" ? { scale: 9, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={ph === "fly" ? { scale: { duration: 0.75, ease: [0.7, 0, 0.84, 0] }, opacity: { duration: 0.45, delay: 0.3 } } : { duration: 0 }}
        >
          <defs>
            <mask id="di-ko">
              <rect width="100%" height="100%" fill="#fff" />
              <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="#000" className="di-intro-word">
                {words.map((w, i) => (
                  <tspan key={w} x="50%" dy={i === 0 ? `${-(words.length - 1) * 0.45}em` : "0.9em"}>
                    {w}
                  </tspan>
                ))}
              </text>
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="#000" mask="url(#di-ko)" />
        </motion.svg>
      )}
      {ph !== "fly" && <span className="di-intro-skip di-hand">toca para saltar</span>}
    </motion.div>
  );
}
