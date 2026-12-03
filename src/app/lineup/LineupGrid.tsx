"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { ArtistArt } from "@/components/ArtistArt";
import { SaveButton } from "@/components/SaveButton";
import { artists, clock, dayLabel, days, stageName, type Artist, type Day } from "@/lib/festival";
import { useSaved } from "@/lib/saved";

export function LineupGrid() {
  const [day, setDay] = useState<Day | "All">("All");
  const [open, setOpen] = useState<Artist | null>(null);
  const { has } = useSaved();
  const shown = artists
    .filter((a) => day === "All" || a.day === day)
    .sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by day">
        {(["All", ...days.map((d) => d.id)] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={day === d}
            onClick={() => setDay(d)}
            className="h-11 px-5 border-[3px] border-black font-bold aria-pressed:bg-black aria-pressed:text-amber"
          >
            {d === "All" ? "All days" : dayLabel(d)}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-8">
        {shown.map((a) => (
          <li key={a.id}>
            <button type="button" onClick={() => setOpen(a)} className="group text-left w-full">
              <div className="relative">
                <ArtistArt artist={a} className="w-full aspect-square" />
                {has(a.id) && (
                  <span className="absolute top-2 right-2 bg-white text-black text-xs font-bold px-2 py-1">
                    Saved
                  </span>
                )}
              </div>
              <p className={`mt-3 display group-hover:underline underline-offset-4 decoration-2 ${a.tier === 1 ? "text-4xl" : a.tier === 2 ? "text-3xl" : "text-2xl"}`}>
                {a.name}
              </p>
              <p className="text-sm text-gray mt-1">
                {dayLabel(a.day)}, {clock(a.start)}, {stageName(a.stage)}
              </p>
            </button>
          </li>
        ))}
      </ul>

      {open && <ArtistDialog artist={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function ArtistDialog({ artist, onClose }: { artist: Artist; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <button type="button" tabIndex={-1} aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/70" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="artist-title"
        className="relative bg-white w-full max-w-2xl grid sm:grid-cols-[14rem_1fr] max-h-[90vh] overflow-y-auto"
      >
        <ArtistArt artist={artist} className="w-full aspect-square sm:h-full" />
        <div className="p-6 sm:p-8">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 size-10 grid place-items-center bg-white hover:bg-amber-soft"
          >
            <X className="size-5" aria-hidden />
          </button>
          <p className="text-sm font-bold">{artist.genre}</p>
          <h2 id="artist-title" className="display text-5xl mt-1 pr-8">{artist.name}</h2>
          <p className="mt-4 text-lg">{artist.bio}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t-[3px] border-black pt-4">
            <div>
              <dt className="text-sm text-gray">When</dt>
              <dd className="font-bold">
                {dayLabel(artist.day)}, {clock(artist.start)} to {clock(artist.end)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-gray">Where</dt>
              <dd className="font-bold">{stageName(artist.stage)}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <SaveButton
              id={artist.id}
              name={artist.name}
              className="h-11 px-5 bg-black text-amber aria-pressed:bg-pink aria-pressed:text-black"
            />
            <Link href={`/schedule?day=${artist.day}`} className="font-bold underline underline-offset-4 decoration-2">
              See {dayLabel(artist.day)}&apos;s schedule
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
