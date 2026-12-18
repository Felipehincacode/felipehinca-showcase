// Objetos del escritorio vistos desde arriba. Todo en SVG para que pese poco.
import { M } from "./data";

export function Lamp() {
  return (
    <svg viewBox="0 0 420 420" className="ob-svg">
      <defs>
        <radialGradient id="lshade" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#4a4540" />
          <stop offset=".7" stopColor="#24201c" />
          <stop offset="1" stopColor="#120f0c" />
        </radialGradient>
        <radialGradient id="lbulb" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6e0" />
          <stop offset=".35" stopColor="#ffd9a0" />
          <stop offset="1" stopColor="#ffb86b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="larm" x1="0" x2="1">
          <stop offset="0" stopColor="#5a544c" />
          <stop offset=".5" stopColor="#9a9186" />
          <stop offset="1" stopColor="#3a352f" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="320" r="62" fill="#1b1815" />
      <circle cx="90" cy="320" r="54" fill="#2b2622" />
      <circle cx="90" cy="320" r="10" fill="#5a544c" />
      <rect x="84" y="170" width="12" height="150" rx="6" fill="url(#larm)" transform="rotate(38 90 320)" />
      <rect x="190" y="120" width="12" height="120" rx="6" fill="url(#larm)" transform="rotate(-62 196 240)" />
      <circle cx="280" cy="150" r="92" fill="url(#lshade)" />
      <circle cx="280" cy="150" r="92" fill="none" stroke="#6b645a" strokeWidth="3" opacity=".5" />
      <circle cx="280" cy="150" r="40" fill="url(#lbulb)" />
    </svg>
  );
}

export function Camera() {
  return (
    <svg viewBox="0 0 360 240" className="ob-svg">
      <defs>
        <linearGradient id="cbody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3632" />
          <stop offset=".5" stopColor="#1c1a17" />
          <stop offset="1" stopColor="#0d0c0b" />
        </linearGradient>
        <linearGradient id="clens" x1="0" x2="1">
          <stop offset="0" stopColor="#141210" />
          <stop offset=".45" stopColor="#3b3732" />
          <stop offset="1" stopColor="#141210" />
        </linearGradient>
        <radialGradient id="cglass" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#7fa7ff" stopOpacity=".9" />
          <stop offset=".3" stopColor="#2b3b6b" />
          <stop offset="1" stopColor="#05060a" />
        </radialGradient>
      </defs>
      <rect x="20" y="40" width="320" height="96" rx="16" fill="url(#cbody)" />
      <rect x="40" y="26" width="58" height="22" rx="6" fill="#26231f" />
      <circle cx="69" cy="37" r="9" fill="#55504a" />
      <rect x="150" y="18" width="60" height="30" rx="5" fill="#2a2723" />
      <circle cx="262" cy="34" r="16" fill="#3e3a35" />
      <circle cx="262" cy="34" r="11" fill="#1a1816" stroke="#77706a" strokeDasharray="2 2" />
      <rect x="120" y="132" width="120" height="96" rx="8" fill="url(#clens)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={124 + i * 13} y="150" width="4" height="60" fill="#0b0a09" opacity=".7" />
      ))}
      <rect x="116" y="216" width="128" height="16" rx="5" fill="#0a0908" />
      <ellipse cx="180" cy="225" rx="52" ry="6" fill="url(#cglass)" />
      <text x="290" y="100" fill="#cfc6b8" fontSize="11" fontFamily="Inter" letterSpacing="2">2003</text>
    </svg>
  );
}

export function Cup() {
  return (
    <svg viewBox="0 0 260 260" className="ob-svg">
      <defs>
        <radialGradient id="cof" cx="45%" cy="40%" r="60%">
          <stop offset="0" stopColor="#7a4a2a" />
          <stop offset=".55" stopColor="#3b2012" />
          <stop offset="1" stopColor="#1e0f08" />
        </radialGradient>
        <radialGradient id="sau" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fbf6ee" />
          <stop offset="1" stopColor="#cfc5b6" />
        </radialGradient>
      </defs>
      <circle cx="125" cy="130" r="118" fill="url(#sau)" />
      <circle cx="125" cy="130" r="98" fill="none" stroke="#b8ad9d" strokeWidth="2" opacity=".6" />
      <rect x="190" y="112" width="62" height="36" rx="18" fill="#efe8dc" stroke="#c9bfb0" strokeWidth="3" />
      <circle cx="125" cy="130" r="76" fill="#f6f1e8" stroke="#d6cdbf" strokeWidth="4" />
      <circle cx="125" cy="130" r="62" fill="url(#cof)" />
      <ellipse cx="108" cy="112" rx="22" ry="9" fill="#c9a27a" opacity=".35" transform="rotate(-25 108 112)" />
    </svg>
  );
}

export function Pencil() {
  return (
    <svg viewBox="0 0 400 40" className="ob-svg">
      <polygon points="0,20 34,6 34,34" fill="#e8c9a0" />
      <polygon points="0,20 12,15 12,25" fill="#2a2622" />
      <rect x="34" y="6" width="300" height="28" fill="#2f2b27" />
      <rect x="34" y="6" width="300" height="9" fill="#4a4540" />
      <rect x="334" y="5" width="30" height="30" fill="#b7b0a5" />
      <rect x="364" y="6" width="30" height="28" rx="6" fill="#d98c8c" />
    </svg>
  );
}

export function Clip() {
  return (
    <svg viewBox="0 0 40 110" className="ob-svg">
      <path d="M12 96V24a10 10 0 0120 0v66a6 6 0 01-12 0V30" fill="none" stroke="#b9b4ad" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function FilmStrip({ imgs }: { imgs: string[] }) {
  return (
    <div className="ob-film">
      {imgs.map((s) => (
        <img key={s} src={`${M}/${s}`} alt="" />
      ))}
    </div>
  );
}

export function Sd() {
  return (
    <svg viewBox="0 0 60 80" className="ob-svg">
      <path d="M4 4h38l14 14v58H4z" fill="#1c2b4a" />
      <rect x="10" y="40" width="40" height="24" fill="#e9e2d6" />
      <text x="13" y="56" fontSize="9" fontFamily="Inter" fill="#1c2b4a">64 GB</text>
      {Array.from({ length: 7 }).map((_, i) => (
        <rect key={i} x={8 + i * 6} y="8" width="3.5" height="12" fill="#d9b25c" />
      ))}
    </svg>
  );
}
