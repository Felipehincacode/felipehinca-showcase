// Sonidos hechos con Earshot. Suenan bajito y solo si el sonido está encendido.
const names = ["tick", "select", "page", "shutter", "photo", "app", "pin", "car", "land", "thud", "lid", "crash", "scream", "rush"] as const;
export type Sfx = (typeof names)[number];
const vol: Partial<Record<Sfx, number>> = { tick: 0.35, select: 0.5, page: 0.7, pin: 0.5, app: 0.5, car: 0.6, land: 0.8, thud: 0.6, lid: 0.6, shutter: 0.8, photo: 0.7, crash: 0.9, scream: 0.7, rush: 0.6 };
const cache = new Map<Sfx, HTMLAudioElement>();
let on = typeof localStorage === "undefined" || localStorage.getItem("di-sound") !== "off";
let last = 0;

export const soundOn = () => on;
export function setSound(v: boolean) {
  on = v;
  localStorage.setItem("di-sound", v ? "on" : "off");
}
export function play(n: Sfx) {
  if (!on) return;
  const now = performance.now();
  if (n === "tick" && now - last < 60) return; // no ametrallar con el hover
  last = now;
  let a = cache.get(n);
  if (!a) {
    a = new Audio(`/media/sfx/${n}.mp3`);
    a.preload = "auto";
    cache.set(n, a);
  }
  const c = a.cloneNode() as HTMLAudioElement;
  c.volume = vol[n] ?? 0.6;
  c.play().catch(() => {});
}
