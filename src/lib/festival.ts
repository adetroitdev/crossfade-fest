export type Day = "Fri" | "Sat" | "Sun";
export type Stage = "Riverfront" | "Crate" | "Basement";
export type Genre = "Hip-hop" | "R&B" | "Neo-soul" | "DJ set" | "House";

export type Artist = {
  id: string;
  name: string;
  day: Day;
  stage: Stage;
  start: string; // "HH:MM", 24h
  end: string;
  genre: Genre;
  tier: 1 | 2 | 3 | 4;
  bio: string;
};

export const festival = {
  name: "Crossfade",
  dates: "August 13 to 15, 2027",
  place: "Riverside Commons",
};

export const days: { id: Day; label: string; date: string; gates: string }[] = [
  { id: "Fri", label: "Friday", date: "Aug 13", gates: "Gates 3 p.m." },
  { id: "Sat", label: "Saturday", date: "Aug 14", gates: "Gates 1 p.m." },
  { id: "Sun", label: "Sunday", date: "Aug 15", gates: "Gates 1 p.m." },
];

export const stages: { id: Stage; name: string; blurb: string }[] = [
  { id: "Riverfront", name: "Riverfront Stage", blurb: "The main stage on the big lawn, with the skyline behind it." },
  { id: "Crate", name: "Crate Stage", blurb: "A tent for rising acts and live bands, under the old rail bridge." },
  { id: "Basement", name: "The Basement", blurb: "DJs and dancing in the boathouse, sunset to close." },
];

type Row = [string, Day, Stage, string, string, Genre, Artist["tier"], string];

const rows: Row[] = [
  // Friday
  ["Deja Ricks", "Fri", "Riverfront", "16:00", "16:45", "R&B", 4, "Bedroom-recorded slow jams that sound like late-night drives."],
  ["Kwame Lattice", "Fri", "Riverfront", "17:30", "18:30", "Hip-hop", 3, "Dense, funny verses over chopped-up soul records."],
  ["Saint Marlo", "Fri", "Riverfront", "19:15", "20:30", "R&B", 2, "A falsetto built for big rooms, and a live band to match."],
  ["Odessa Moon", "Fri", "Riverfront", "21:15", "22:45", "R&B", 1, "Friday's headliner, playing her second album front to back."],
  ["Little Fennel", "Fri", "Crate", "15:30", "16:15", "Hip-hop", 4, "Seventeen-track debut, zero skips, all produced on a phone."],
  ["Tamsin Kei", "Fri", "Crate", "16:45", "17:45", "Neo-soul", 3, "Keys, harmonies and songs about her grandmother's kitchen."],
  ["Riz Calloway", "Fri", "Crate", "18:15", "19:15", "Hip-hop", 3, "Storytelling rap with a horn section."],
  ["The Velvet Rotary", "Fri", "Crate", "20:00", "21:15", "Neo-soul", 2, "A seven-piece band that turns every set into a jam session."],
  ["DJ Pocket Watch", "Fri", "Basement", "17:00", "19:00", "DJ set", 4, "Rare grooves and forgotten B-sides to open the boathouse."],
  ["Harmony Sato", "Fri", "Basement", "19:00", "21:00", "House", 3, "Soulful house with live vocals over the top."],
  ["Selector Bly", "Fri", "Basement", "21:00", "23:00", "DJ set", 3, "Two hours of '90s and 2000s R&B blends to close the night."],
  // Saturday
  ["June Fontaine", "Sat", "Riverfront", "14:30", "15:15", "R&B", 4, "Sunny, harmony-stacked R&B for the early crowd."],
  ["Neon Deacon", "Sat", "Riverfront", "16:00", "17:00", "Hip-hop", 3, "High-energy sets known for crowd call-and-response."],
  ["Big Ceci", "Sat", "Riverfront", "17:45", "19:00", "Hip-hop", 2, "Loud, warm and impossible not to dance to."],
  ["Moss & Monarch", "Sat", "Riverfront", "19:45", "21:00", "Neo-soul", 2, "A duo trading verses and vocal runs over live drums."],
  ["Yung Atlas", "Sat", "Riverfront", "21:30", "23:00", "Hip-hop", 1, "Saturday's headliner, with a full stage show and guests."],
  ["Quiet Cartel", "Sat", "Crate", "14:00", "14:45", "Hip-hop", 4, "A four-member crew with a basement-tape sound."],
  ["Amari Bloom", "Sat", "Crate", "15:15", "16:15", "R&B", 3, "Breakup songs you can somehow dance to."],
  ["Cass & the Late Fees", "Sat", "Crate", "16:45", "17:45", "Neo-soul", 3, "Brassy, funny, and always running a little behind."],
  ["Nico Varga", "Sat", "Crate", "18:30", "19:45", "Hip-hop", 3, "Bilingual bars over boom-bap and bachata samples."],
  ["DJ Lovelace", "Sat", "Basement", "15:00", "17:00", "DJ set", 4, "Classic soul and disco edits for the afternoon."],
  ["Two-Step Theory", "Sat", "Basement", "17:00", "19:00", "House", 3, "A DJ trio that never lets the tempo drop."],
  ["Mx. Rotation", "Sat", "Basement", "21:00", "23:00", "DJ set", 3, "Club rap, Jersey club and a lot of rewinds."],
  // Sunday
  ["Gospel Arcade", "Sun", "Riverfront", "14:00", "14:45", "Neo-soul", 4, "A choir-backed Sunday set to start the day right."],
  ["Ty Rosario", "Sun", "Riverfront", "15:30", "16:30", "R&B", 3, "Smooth vocals and a guitar he never puts down."],
  ["Lena Okoro", "Sun", "Riverfront", "17:15", "18:30", "R&B", 2, "Afrobeat-inflected R&B with a full dance troupe."],
  ["Brick & Honey", "Sun", "Riverfront", "19:15", "20:30", "Hip-hop", 2, "A rapper and a singer who finish each other's hooks."],
  ["Celeste Marrow", "Sun", "Riverfront", "21:00", "22:30", "R&B", 1, "The weekend's closing headliner, with a string section."],
  ["Pocket Thesis", "Sun", "Crate", "13:30", "14:15", "Hip-hop", 4, "Lo-fi beats and dry, clever lyrics."],
  ["Rae Sundays", "Sun", "Crate", "14:45", "15:45", "Neo-soul", 3, "Jazz-trained voice, front-porch songs."],
  ["Bodega Choir", "Sun", "Crate", "16:15", "17:15", "Hip-hop", 3, "A collective of six MCs and one very patient DJ."],
  ["Jules Orbit", "Sun", "Crate", "18:00", "19:15", "R&B", 3, "Synth-heavy R&B that sounds like the future in 1986."],
  ["Soft Serve Sound", "Sun", "Basement", "14:00", "16:00", "DJ set", 4, "Easy-listening edits and yacht soul."],
  ["DJ Kitchen Table", "Sun", "Basement", "16:00", "18:00", "DJ set", 4, "Cookout classics, request line open."],
  ["Afterhours Annex", "Sun", "Basement", "18:00", "20:00", "House", 3, "Deep house to send the weekend off."],
];

export const artists: Artist[] = rows.map(
  ([name, day, stage, start, end, genre, tier, bio]) => ({
    id: name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name,
    day,
    stage,
    start,
    end,
    genre,
    tier,
    bio,
  }),
);

export function minutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function clock(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "p.m." : "a.m.";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hr} ${suffix}` : `${hr}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function overlaps(a: Artist, b: Artist) {
  return (
    a.day === b.day &&
    minutes(a.start) < minutes(b.end) &&
    minutes(b.start) < minutes(a.end)
  );
}

/** Pairs of saved sets that overlap in time. */
export function clashes(saved: Artist[]) {
  const out: [Artist, Artist][] = [];
  for (let i = 0; i < saved.length; i++)
    for (let j = i + 1; j < saved.length; j++)
      if (overlaps(saved[i], saved[j])) out.push([saved[i], saved[j]]);
  return out;
}

export function stageName(s: Stage) {
  return stages.find((x) => x.id === s)!.name;
}

export function dayLabel(d: Day) {
  return days.find((x) => x.id === d)!.label;
}

export const tickets = [
  {
    id: "ga",
    name: "General admission",
    weekend: 189,
    day: 79,
    perks: ["Entry to all three stages", "Free water refill stations", "Re-entry once a day"],
  },
  {
    id: "gaplus",
    name: "GA+",
    weekend: 279,
    day: 119,
    perks: ["Everything in GA", "Shaded lounge with seating", "Upgraded restrooms", "Dedicated entry lane"],
  },
  {
    id: "vip",
    name: "VIP",
    weekend: 449,
    day: 189,
    perks: ["Everything in GA+", "Raised viewing deck at Riverfront Stage", "Two drink tickets a day", "Private bar and food stalls"],
  },
] as const;

export type TicketId = (typeof tickets)[number]["id"];
export const SERVICE_FEE = 12;
