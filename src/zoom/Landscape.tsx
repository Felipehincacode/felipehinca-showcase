import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

// Fondo en capas: el valle de Medellín dibujado en 2D.
// Cada capa se mueve a su propia velocidad y el cielo va del amanecer (2017) a la noche (hoy).

const stops = [0, 0.1, 0.4, 0.62, 0.8, 1];
const skyTop = ["#f7b98f", "#8fcbed", "#6fb0e6", "#ef7d52", "#3a2a5c", "#0b0d1f"];
const skyBottom = ["#ffe6c7", "#f3f9fb", "#e4f2fa", "#ffcf8f", "#a0567a", "#1c1838"];
const far = ["#d79c8f", "#9cc0d6", "#8fb4cf", "#c47d6f", "#4a3a66", "#1d1f3a"];
const mid = ["#b07484", "#6fa38a", "#5c9a7a", "#9a5468", "#342a52", "#14162c"];
const near = ["#7a4a62", "#3c7656", "#2f6b4e", "#62344f", "#221c3c", "#0b0c1c"];

function useColor(p: MotionValue<number>, c: string[]) {
  return useTransform(p, stops, c);
}

export default function Landscape() {
  const { scrollYProgress: p } = useScroll();
  const top = useColor(p, skyTop);
  const bottom = useColor(p, skyBottom);
  const bg = useTransform([top, bottom] as MotionValue[], ([a, b]) => `linear-gradient(180deg, ${a}, ${b})`);
  const cFar = useColor(p, far);
  const cMid = useColor(p, mid);
  const cNear = useColor(p, near);

  // Sol que sube y baja; luna y estrellas al final
  const sunY = useTransform(p, [0, 0.3, 0.7], ["62%", "14%", "78%"]);
  const sunX = useTransform(p, [0, 0.7], ["18%", "78%"]);
  const sunO = useTransform(p, [0.66, 0.74], [1, 0]);
  const moonO = useTransform(p, [0.74, 0.86], [0, 1]);
  const starsO = useTransform(p, [0.72, 0.9], [0, 0.9]);
  const lightsO = useTransform(p, [0.68, 0.85], [0, 1]);
  const cloudsO = useTransform(p, [0.6, 0.78], [1, 0.12]);

  const yFar = useTransform(p, [0, 1], ["0%", "-6%"]);
  const yMid = useTransform(p, [0, 1], ["0%", "-12%"]);
  const yNear = useTransform(p, [0, 1], ["0%", "-20%"]);
  const xClouds = useTransform(p, [0, 1], ["0%", "-35%"]);
  const xClouds2 = useTransform(p, [0, 1], ["-10%", "20%"]);

  return (
    <div className="zo-land" aria-hidden>
      <motion.div className="zo-sky" style={{ background: bg }} />
      <motion.div className="zo-stars" style={{ opacity: starsO }} />
      <motion.div className="zo-sun" style={{ top: sunY, left: sunX, opacity: sunO }} />
      <motion.div className="zo-moon" style={{ opacity: moonO }} />

      <motion.svg className="zo-layer zo-clouds" style={{ x: xClouds, opacity: cloudsO }} viewBox="0 0 2400 400" preserveAspectRatio="none">
        <g fill="#fff" opacity=".55">
          <ellipse cx="260" cy="120" rx="150" ry="28" /><ellipse cx="330" cy="98" rx="80" ry="34" />
          <ellipse cx="1100" cy="190" rx="190" ry="26" /><ellipse cx="1180" cy="166" rx="90" ry="32" />
          <ellipse cx="1900" cy="110" rx="160" ry="24" /><ellipse cx="1960" cy="92" rx="70" ry="28" />
        </g>
      </motion.svg>
      <motion.svg className="zo-layer zo-clouds" style={{ x: xClouds2, top: "22%", opacity: cloudsO }} viewBox="0 0 2400 400" preserveAspectRatio="none">
        <g fill="#fff" opacity=".35">
          <ellipse cx="700" cy="140" rx="210" ry="22" /><ellipse cx="1600" cy="80" rx="140" ry="20" />
        </g>
      </motion.svg>

      <motion.svg className="zo-layer zo-far" style={{ y: yFar }} viewBox="0 0 1440 400" preserveAspectRatio="none">
        <motion.path style={{ fill: cFar }} d="M0 230 L120 170 L230 205 L360 120 L470 180 L600 140 L720 190 L860 110 L990 175 L1120 135 L1250 185 L1360 150 L1440 175 V400 H0Z" />
      </motion.svg>
      <motion.svg className="zo-layer zo-mid" style={{ y: yMid }} viewBox="0 0 1440 400" preserveAspectRatio="none">
        <motion.path style={{ fill: cMid }} d="M0 260 C140 210 240 250 380 205 S640 240 760 215 S1020 170 1150 220 S1360 230 1440 205 V400 H0Z" />
      </motion.svg>
      <motion.svg className="zo-layer zo-near" style={{ y: yNear }} viewBox="0 0 1440 400" preserveAspectRatio="none">
        <motion.path style={{ fill: cNear }} d="M0 300 C200 270 300 320 480 290 S820 330 980 296 S1280 280 1440 310 V400 H0Z" />
        {/* la ciudad en el fondo del valle */}
        <motion.g style={{ fill: cNear }}>
          {Array.from({ length: 34 }).map((_, i) => {
            const x = 300 + i * 26;
            const h = 18 + ((i * 37) % 46);
            return <rect key={i} x={x} y={306 - h} width="20" height={h + 4} rx="2" />;
          })}
        </motion.g>
        <motion.g style={{ opacity: lightsO }} fill="#ffd38a">
          {Array.from({ length: 60 }).map((_, i) => (
            <rect key={i} x={306 + ((i * 53) % 870)} y={268 + ((i * 29) % 34)} width="3" height="3" />
          ))}
        </motion.g>
      </motion.svg>
      <div className="zo-grain" />
    </div>
  );
}
