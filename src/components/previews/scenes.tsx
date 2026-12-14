import styles from "./scenes.module.css";

export function HarborPhoto() {
  return (
    <svg className={styles.shot} viewBox="0 0 640 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A harbor hotel at dusk">
      <rect width="640" height="140" fill="#d8c7a6" />
      <rect y="78" width="640" height="62" fill="#7f97a6" />
      <rect x="36" y="28" width="150" height="78" fill="#f3ead7" />
      <rect x="52" y="42" width="22" height="16" fill="#c9b48f" />
      <rect x="84" y="42" width="22" height="16" fill="#c9b48f" />
      <rect x="116" y="42" width="22" height="16" fill="#c9b48f" />
      <rect x="52" y="68" width="22" height="16" fill="#c9b48f" />
      <rect x="84" y="68" width="22" height="16" fill="#c9b48f" />
      <rect x="116" y="68" width="22" height="16" fill="#c9b48f" />
      <path d="M220 92c40-22 70-8 110 6 36 12 70 8 110-10 34-16 70-8 110 6v46H220z" fill="#5f7886" />
      <rect x="470" y="54" width="18" height="52" fill="#efe4cf" />
      <rect x="496" y="40" width="18" height="66" fill="#efe4cf" />
      <rect x="522" y="62" width="18" height="44" fill="#efe4cf" />
    </svg>
  );
}

export function StreetPhoto() {
  return (
    <svg className={styles.shot} viewBox="0 0 640 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A city street in daylight">
      <rect width="640" height="140" fill="#c9d6df" />
      <rect x="24" y="36" width="90" height="72" fill="#8e9aa4" />
      <rect x="126" y="18" width="110" height="90" fill="#e4d3ba" />
      <rect x="250" y="46" width="80" height="62" fill="#6d7c86" />
      <rect x="344" y="28" width="96" height="80" fill="#d7c4a4" />
      <rect x="454" y="52" width="70" height="56" fill="#9aa7b0" />
      <rect x="538" y="40" width="78" height="68" fill="#b7a48c" />
      <rect y="108" width="640" height="32" fill="#8d979c" />
      <rect y="124" width="640" height="6" fill="#f4f1ea" />
    </svg>
  );
}

export function OutdoorClip({ fill = false }: { fill?: boolean }) {
  return (
    <div className={fill ? styles.clipFill : styles.clip}>
      <svg
        className={styles.shot}
        viewBox={fill ? "0 0 220 360" : "0 0 640 108"}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A runner on an open road"
      >
        {fill ? (
          <>
            <rect width="220" height="360" fill="#f4efe6" />
            <circle cx="160" cy="54" r="22" fill="#f2d27a" />
            <rect y="230" width="220" height="130" fill="#d7c3a2" />
            <circle cx="108" cy="132" r="14" fill="#1c1c1c" />
            <path d="M96 148h24l8 46h-14l-6-28-6 28h-14z" fill="#1c1c1c" />
            <path d="M86 168l-16 24M132 168l18 20" fill="none" stroke="#1c1c1c" strokeWidth="7" />
          </>
        ) : (
          <>
            <rect width="640" height="108" fill="#f4efe6" />
            <circle cx="520" cy="28" r="14" fill="#f2d27a" />
            <rect y="62" width="640" height="46" fill="#d7c3a2" />
            <path d="M280 96l18-40 16 8 10-20 16 10-8 42z" fill="#1c1c1c" />
            <path d="M296 60l24-6 8 14" fill="none" stroke="#1c1c1c" strokeWidth="6" />
          </>
        )}
      </svg>
      <span className={styles.play} aria-hidden="true" />
    </div>
  );
}

export function PhoneStill() {
  return (
    <svg className={styles.product} viewBox="0 0 120 160" role="img" aria-label="A phone standing on a white table">
      <rect x="28" y="8" width="64" height="128" rx="10" fill="#1d1d1f" />
      <rect x="34" y="16" width="52" height="104" rx="4" fill="#d7e4ea" />
      <circle cx="60" cy="128" r="3" fill="#3a3a3c" />
      <rect x="48" y="18" width="24" height="4" rx="2" fill="#1d1d1f" />
    </svg>
  );
}

export function LampStill() {
  return (
    <svg className={styles.product} viewBox="0 0 160 120" role="img" aria-label="A lamp with a cotton shade">
      <path d="M48 18h64l10 36H38z" fill="#f7f1e4" stroke="#111" strokeWidth="3" />
      <rect x="76" y="54" width="8" height="36" fill="#111" />
      <rect x="52" y="90" width="56" height="8" rx="2" fill="#111" />
    </svg>
  );
}

const ALBUMS = [
  { sky: "#1db954", hill: "#0e7a34", sun: "#d8ffe8" },
  { sky: "#509bf5", hill: "#1d4f91", sun: "#d6e8ff" },
  { sky: "#e91429", hill: "#7a1020", sun: "#ffd0c8" },
  { sky: "#f59b23", hill: "#8a4e0d", sun: "#ffe7c2" },
];

export function AlbumArt({ index }: { index: number }) {
  const paint = ALBUMS[index % ALBUMS.length];
  return (
    <svg className={styles.album} viewBox="0 0 80 80" aria-hidden="true">
      <rect width="80" height="80" fill={paint.sky} />
      <circle cx="58" cy="22" r="10" fill={paint.sun} />
      <path d="M0 52c16-14 28-6 40 2s22 8 40-6v32H0z" fill={paint.hill} />
    </svg>
  );
}

const LISTINGS = ["#c4a574", "#6f8f73", "#e6d7b8", "#8d6e63"];

export function ListingThumb({ index }: { index: number }) {
  return (
    <svg className={styles.thumb} viewBox="0 0 64 48" aria-hidden="true">
      <rect width="64" height="48" fill={LISTINGS[index % LISTINGS.length]} />
      <rect x="8" y="16" width="28" height="20" fill="#fff6e8" />
      <path d="M8 28l10-8 8 6 10-12v22H8z" fill="#5c4a3a" />
    </svg>
  );
}

export function HingeFigure() {
  return (
    <svg className={styles.figure} viewBox="0 0 220 72" role="img" aria-label="A hinge with a short screw">
      <rect x="8" y="10" width="90" height="52" fill="#f4f1ea" stroke="#1b1b1b" />
      <rect x="122" y="10" width="90" height="52" fill="#f4f1ea" stroke="#1b1b1b" />
      <circle cx="110" cy="36" r="10" fill="#fff" stroke="#1b1b1b" strokeWidth="3" />
      <rect x="46" y="22" width="8" height="28" fill="#1b1b1b" />
      <rect x="166" y="22" width="8" height="28" fill="#1b1b1b" />
    </svg>
  );
}
