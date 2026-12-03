import Link from "next/link";
import { Nav } from "@/components/Nav";
import { artists, dayLabel, days, festival, stages, tickets } from "@/lib/festival";

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden>
      <path d="M10 0l2.6 7.4H20l-6 4.6 2.3 7.4L10 14.8 3.7 19.4 6 12 0 7.4h7.4z" fill="currentColor" />
    </svg>
  );
}

/** One billing tier, broken into fixed poster lines so no line starts with a separator. */
function PosterRow({
  names,
  perLine,
  className,
  starClass,
  delay,
}: {
  names: string[];
  perLine: number;
  className: string;
  starClass: string;
  delay: number;
}) {
  const lines: string[][] = [];
  for (let i = 0; i < names.length; i += perLine) lines.push(names.slice(i, i + perLine));
  return (
    <div className={`poster-line space-y-1 ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {lines.map((line) => (
        <p key={line[0]} className="flex flex-wrap justify-center items-center gap-x-[0.7em] sm:gap-x-[0.35em]">
          {line.map((n, i) => (
            <span key={n} className="inline-flex items-center gap-x-[0.35em] whitespace-nowrap">
              {i > 0 && <Star className={`hidden sm:block ${starClass}`} />}
              <span>{n}</span>
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export default function Home() {
  const byTier = (t: number) => artists.filter((a) => a.tier === t).map((a) => a.name);
  const headliners = artists.filter((a) => a.tier === 1);

  return (
    <>
      <Nav onAmber />
      <main id="main" className="flex-1">
        <section className="bg-amber pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 text-center">
            <p className="display-lower text-2xl sm:text-3xl">
              {festival.dates}
            </p>
            <h1 className="display text-[clamp(5rem,19vw,15rem)] mt-2 tracking-tight">
              Crossfade
            </h1>
            <p className="font-semibold text-lg mt-2">
              Hip-hop, R&amp;B and soul at {festival.place}
            </p>

            {/* The poster: billing size follows the tier */}
            <div className="mt-12 space-y-5" aria-label="Lineup">
              <div className="poster-line grid sm:grid-cols-3 gap-6 sm:gap-4">
                {headliners.map((h) => (
                  <div key={h.id}>
                    <p className="text-sm font-bold">{dayLabel(h.day)}</p>
                    <p className="display text-[clamp(2.75rem,6.5vw,5rem)] text-cobalt">
                      {h.name}
                    </p>
                  </div>
                ))}
              </div>
              <PosterRow
                names={byTier(2)}
                perLine={3}
                className="display text-[clamp(1.9rem,4vw,3.25rem)]"
                starClass="size-[0.45em] text-pink"
                delay={150}
              />
              <PosterRow
                names={byTier(3)}
                perLine={4}
                className="display text-[clamp(1.3rem,2.5vw,2rem)] max-w-4xl mx-auto"
                starClass="size-[0.5em] text-cobalt"
                delay={300}
              />
              <PosterRow
                names={byTier(4)}
                perLine={5}
                className="display text-[clamp(1rem,1.8vw,1.4rem)] max-w-3xl mx-auto"
                starClass="size-[0.5em]"
                delay={450}
              />
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <Link
                href="/tickets"
                className="h-14 px-8 bg-black text-amber font-bold text-lg grid place-items-center hover:bg-cobalt hover:text-white"
              >
                Get tickets from $79
              </Link>
              <Link
                href="/schedule"
                className="h-14 px-8 border-[3px] border-black font-bold text-lg grid place-items-center hover:bg-black hover:text-amber"
              >
                Plan your weekend
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-black text-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
            <h2 className="display text-6xl sm:text-7xl text-amber">Three stages</h2>
            <div className="mt-10 grid md:grid-cols-3 gap-px bg-white/20">
              {stages.map((s, i) => {
                const count = artists.filter((a) => a.stage === s.id).length;
                const color = ["bg-cobalt", "bg-pink text-black", "bg-amber text-black"][i];
                return (
                  <article key={s.id} className="bg-black p-6 sm:p-8">
                    <span className={`inline-block px-2 py-0.5 text-sm font-bold ${color}`}>
                      {count} sets
                    </span>
                    <h3 className="mt-4 display-lower text-4xl">{s.name}</h3>
                    <p className="mt-2 text-white/75">{s.blurb}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="display text-6xl">Days</h2>
            <ul className="mt-8 border-t-[3px] border-black">
              {days.map((d) => {
                const head = artists.find((a) => a.day === d.id && a.tier === 1)!;
                return (
                  <li key={d.id} className="border-b-[3px] border-black py-5 flex flex-wrap justify-between items-baseline gap-3">
                    <div>
                      <p className="display-lower text-3xl">{d.label}, {d.date}</p>
                      <p className="text-gray">{d.gates}</p>
                    </div>
                    <p className="font-semibold">Headliner: {head.name}</p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h2 className="display text-6xl">Tickets</h2>
            <ul className="mt-8 space-y-3">
              {tickets.map((t) => (
                <li key={t.id} className="flex justify-between items-baseline gap-4 bg-amber-soft px-5 py-4">
                  <span className="font-bold text-lg">{t.name}</span>
                  <span>
                    Weekend <strong className="text-xl">${t.weekend}</strong>
                    <span className="text-gray"> or ${t.day} a day</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/tickets" className="mt-6 inline-block font-bold underline underline-offset-4 decoration-2">
              Choose your tickets
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
