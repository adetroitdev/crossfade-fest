"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { SaveButton } from "@/components/SaveButton";
import {
  artists,
  clashes,
  clock,
  dayLabel,
  days,
  minutes,
  stageName,
  stages,
  type Artist,
  type Day,
  type Stage,
} from "@/lib/festival";
import { useSaved } from "@/lib/saved";

const PPM = 1.5; // pixels per minute on the desktop grid
const END = 23 * 60;
const startOf = (d: Day) => (d === "Fri" ? 15 * 60 : 13 * 60);

const blockStyle: Record<Stage, string> = {
  Riverfront: "bg-cobalt text-white",
  Crate: "bg-pink text-black",
  Basement: "bg-black text-amber",
};

export function Timetable() {
  const params = useSearchParams();
  const pathname = usePathname();
  const { has, ids, ready } = useSaved();

  const dayParam = params.get("day") as Day | null;
  const day: Day = dayParam && days.some((d) => d.id === dayParam) ? dayParam : "Fri";
  const onlySaved = params.get("mine") === "1";

  function set(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  }

  const saved = artists.filter((a) => ids.has(a.id));
  const conflicts = clashes(saved);
  const dayStart = startOf(day);
  const hours: number[] = [];
  for (let m = dayStart; m <= END; m += 60) hours.push(m);

  const visible = (a: Artist) => a.day === day && (!onlySaved || has(a.id));
  const savedToday = saved.filter((a) => a.day === day).length;

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a day">
          {days.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={day === d.id}
              onClick={() => set("day", d.id === "Fri" ? null : d.id)}
              className="h-12 px-5 border-[3px] border-black font-bold aria-pressed:bg-black aria-pressed:text-amber text-left leading-tight"
            >
              {d.label} <span className="font-normal">{d.date}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 font-semibold">
          <input
            type="checkbox"
            checked={onlySaved}
            onChange={(e) => set("mine", e.target.checked ? "1" : null)}
            className="size-5 accent-black"
          />
          Only my saved sets{ready && ` (${savedToday} on ${dayLabel(day)})`}
        </label>
      </div>

      {conflicts.length > 0 && (
        <div role="status" className="mt-6 border-[3px] border-black bg-amber-soft p-4 sm:p-5">
          <p className="flex items-center gap-2 font-bold">
            <AlertTriangle className="size-5" aria-hidden />
            {conflicts.length === 1
              ? "Two of your saved sets overlap"
              : `${conflicts.length} of your saved sets overlap`}
          </p>
          <ul className="mt-2 space-y-1">
            {conflicts.map(([a, b]) => (
              <li key={a.id + b.id}>
                {dayLabel(a.day)}: <strong>{a.name}</strong> ({clock(a.start)}, {stageName(a.stage)}) and{" "}
                <strong>{b.name}</strong> ({clock(b.start)}, {stageName(b.stage)})
              </li>
            ))}
          </ul>
        </div>
      )}

      {onlySaved && savedToday === 0 && (
        <p className="mt-8 border-[3px] border-dashed border-black p-6 text-lg">
          You haven&apos;t saved any {dayLabel(day)} sets yet. Turn off
          &ldquo;Only my saved sets&rdquo; and tap the star on the sets you want.
        </p>
      )}

      {/* Desktop grid: stages as columns, time running down */}
      <div className="hidden md:grid mt-8 grid-cols-[4rem_repeat(3,1fr)] gap-x-3">
        <div />
        {stages.map((s) => (
          <h2 key={s.id} className="display-lower text-2xl pb-3 border-b-[3px] border-black">
            {s.name}
          </h2>
        ))}
        <div className="relative" style={{ height: (END - dayStart) * PPM }}>
          {hours.map((m) => (
            <span
              key={m}
              className="absolute right-2 -translate-y-1/2 text-sm text-gray"
              style={{ top: (m - dayStart) * PPM }}
            >
              {clock(`${Math.floor(m / 60)}:00`)}
            </span>
          ))}
        </div>
        {stages.map((s) => (
          <div
            key={s.id}
            className="relative border-l border-black/10"
            style={{ height: (END - dayStart) * PPM }}
          >
            {hours.map((m) => (
              <div
                key={m}
                className="absolute left-0 right-0 border-t border-black/10"
                style={{ top: (m - dayStart) * PPM }}
                aria-hidden
              />
            ))}
            {artists
              .filter((a) => a.stage === s.id && visible(a))
              .map((a) => {
                const top = (minutes(a.start) - dayStart) * PPM;
                const height = (minutes(a.end) - minutes(a.start)) * PPM - 3;
                const isSaved = has(a.id);
                const short = height < 80;
                return (
                  <article
                    key={a.id}
                    className={`absolute left-1 right-1 p-2.5 flex overflow-hidden ${
                      short ? "items-start justify-between gap-2" : "flex-col justify-between"
                    } ${blockStyle[s.id]} ${isSaved ? "ring-4 ring-offset-2 ring-black" : ""}`}
                    style={{ top, height }}
                  >
                    <div className="min-w-0">
                      <h3 className={`display leading-none ${a.tier <= 2 ? "text-2xl" : "text-xl"}`}>{a.name}</h3>
                      <p className="text-xs mt-1 opacity-90">
                        {clock(a.start)} to {clock(a.end)}
                      </p>
                    </div>
                    <SaveButton
                      id={a.id}
                      name={a.name}
                      compact={short}
                      className={`text-sm ${short ? "shrink-0 size-8 justify-center -m-1" : "self-start"}`}
                    />
                  </article>
                );
              })}
          </div>
        ))}
      </div>

      {/* Mobile: one running list, in time order */}
      <ol className="md:hidden mt-8 border-t-[3px] border-black">
        {artists
          .filter(visible)
          .sort((a, b) => minutes(a.start) - minutes(b.start))
          .map((a) => (
            <li key={a.id} className="border-b border-black/20 py-4 grid grid-cols-[5rem_1fr_auto] gap-3 items-start">
              <span className="font-bold">{clock(a.start)}</span>
              <div>
                <h3 className="display text-2xl">{a.name}</h3>
                <p className="text-sm text-gray">
                  <span className={`inline-block size-2.5 mr-1.5 align-middle ${blockStyle[a.stage].split(" ")[0]}`} aria-hidden />
                  {stageName(a.stage)}, until {clock(a.end)}
                </p>
              </div>
              <SaveButton
                id={a.id}
                name={a.name}
                compact
                className="size-11 justify-center border-[3px] border-black aria-pressed:bg-pink"
              />
            </li>
          ))}
      </ol>
    </div>
  );
}
