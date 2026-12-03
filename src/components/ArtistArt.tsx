import type { Artist } from "@/lib/festival";

const palettes: Record<Artist["stage"], [string, string]> = {
  Riverfront: ["#2b3fe0", "#ffb000"],
  Crate: ["#ff5fa2", "#000000"],
  Basement: ["#000000", "#ffb000"],
};

function hash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Generated cover art: equalizer bars, rings or a dot grid, colored by stage. */
export function ArtistArt({ artist, className }: { artist: Artist; className?: string }) {
  const [bg, fg] = palettes[artist.stage];
  const h = hash(artist.id);
  const kind = h % 3;
  const r = (i: number) => ((h >>> (i % 24)) ^ (i * 2654435761)) % 100 / 100;

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <rect width="100" height="100" fill={bg} />
      {kind === 0 &&
        Array.from({ length: 9 }, (_, i) => {
          const hgt = 18 + Math.abs(r(i + 3)) * 64;
          return <rect key={i} x={8 + i * 9.6} y={92 - hgt} width="6" height={hgt} rx="1" fill={fg} />;
        })}
      {kind === 1 &&
        [44, 34, 24, 14].map((rad, i) => (
          <circle
            key={rad}
            cx={40 + (h % 21)}
            cy={40 + ((h >> 5) % 21)}
            r={rad}
            fill="none"
            stroke={fg}
            strokeWidth={i % 2 ? 3 : 7}
          />
        ))}
      {kind === 2 &&
        Array.from({ length: 36 }, (_, i) => {
          const cx = 12 + (i % 6) * 15.2;
          const cy = 12 + Math.floor(i / 6) * 15.2;
          const size = 1.5 + Math.abs(r(i)) * 5.5;
          return <circle key={i} cx={cx} cy={cy} r={size} fill={fg} />;
        })}
    </svg>
  );
}
