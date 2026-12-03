import type { Metadata } from "next";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = { title: "Info" };

const faqs: [string, string][] = [
  ["Is there an age limit?", "All ages are welcome. Anyone under 16 needs to come with an adult who has a ticket. Kids 8 and under get in free with a paying adult."],
  ["Can I leave and come back?", "General admission includes one re-entry per day. GA+ and VIP tickets have unlimited re-entry."],
  ["What happens if it rains?", "The festival goes ahead in rain. If there's lightning, we pause sets and open the covered areas until it's safe."],
  ["Can I bring my own food?", "You can bring sealed snacks and an empty refillable water bottle. More than 40 food stalls are inside, including vegan and halal options."],
  ["Can I sell or transfer my ticket?", "Yes. Transfer it to a friend from your ticket email until August 1. Tickets bought from resellers can't be verified."],
];

export default function InfoPage() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 pt-12 pb-24">
        <h1 className="display text-7xl sm:text-8xl">Info</h1>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
          <section aria-labelledby="map-h">
            <h2 id="map-h" className="display-lower text-4xl">Site map</h2>
            <svg viewBox="0 0 400 280" className="mt-4 w-full border-[3px] border-black" role="img" aria-label="Map of Riverside Commons: Riverfront Stage on the north lawn by the river, Crate Stage under the rail bridge to the west, The Basement in the boathouse to the east, main gate on the south side.">
              <rect width="400" height="280" fill="#fff4d6" />
              <path d="M0 40 C 90 20, 160 60, 240 36 S 360 20, 400 34 V0 H0z" fill="#2b3fe0" />
              <text x="20" y="24" fill="#fff" fontSize="12" fontWeight="700">River</text>
              <rect x="40" y="60" width="18" height="190" fill="#000" opacity="0.15" />
              <text x="30" y="270" fontSize="10">Rail bridge</text>
              <rect x="150" y="62" width="120" height="44" fill="#2b3fe0" />
              <text x="210" y="89" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">RIVERFRONT</text>
              <rect x="66" y="120" width="76" height="40" fill="#ff5fa2" />
              <text x="104" y="145" textAnchor="middle" fontSize="13" fontWeight="800">CRATE</text>
              <rect x="300" y="110" width="80" height="44" fill="#000" />
              <text x="340" y="137" textAnchor="middle" fill="#ffb000" fontSize="12" fontWeight="800">BASEMENT</text>
              <rect x="170" y="150" width="80" height="34" fill="none" stroke="#000" strokeWidth="2" strokeDasharray="4 3" />
              <text x="210" y="171" textAnchor="middle" fontSize="11">Food stalls</text>
              <circle cx="290" cy="200" r="10" fill="none" stroke="#000" strokeWidth="2" />
              <text x="290" y="204" textAnchor="middle" fontSize="11" fontWeight="700">+</text>
              <text x="306" y="204" fontSize="10">First aid</text>
              <rect x="190" y="248" width="40" height="18" fill="#000" />
              <text x="210" y="261" textAnchor="middle" fill="#ffb000" fontSize="10" fontWeight="700">GATE</text>
              <path d="M210 246 V190" stroke="#000" strokeWidth="2" strokeDasharray="2 4" />
            </svg>
          </section>

          <section aria-labelledby="getting-h">
            <h2 id="getting-h" className="display-lower text-4xl">Getting there</h2>
            <dl className="mt-4 space-y-4">
              {[
                ["By bus", "Routes 4 and 16 stop at the main gate. Extra buses run until 1 a.m. each night."],
                ["By bike", "Free valet bike parking next to the main gate, open from gates until close."],
                ["By car", "There's no parking on site. The garage on Water Street is a 10-minute walk; book ahead."],
                ["Rideshare", "Drop-off and pick-up are at the marked zone on Commons Avenue, east of the gate."],
              ].map(([k, v]) => (
                <div key={k} className="border-b-[3px] border-black pb-4">
                  <dt className="font-bold text-lg">{k}</dt>
                  <dd className="text-gray">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10">
          <section>
            <h2 className="display-lower text-4xl">Bring</h2>
            <ul className="mt-4 space-y-2 text-lg">
              {["Your ticket on your phone, charged", "An empty refillable water bottle", "Sunscreen and a hat", "Earplugs, especially for the Basement", "A small clear bag (12 × 12 inches or less)"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-2.5 size-2.5 bg-cobalt shrink-0" aria-hidden />{x}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="display-lower text-4xl">Leave at home</h2>
            <ul className="mt-4 space-y-2 text-lg">
              {["Large bags and backpacks", "Glass and cans", "Folding chairs and umbrellas", "Professional cameras with detachable lenses", "Pets (service animals are welcome)"].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-2.5 size-2.5 bg-pink shrink-0" aria-hidden />{x}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-16 bg-amber-soft p-6 sm:p-8">
          <h2 className="display-lower text-4xl">Accessibility</h2>
          <p className="mt-3 text-lg max-w-3xl">
            Every stage has a raised, step-free viewing platform, and paths
            between them are paved. ASL interpreters are on the Riverfront Stage
            for every headliner. Quiet tents are next to first aid. A companion
            gets in free with any accessible ticket.
          </p>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="display-lower text-4xl">Questions</h2>
          <div className="mt-4 border-t-[3px] border-black">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b-[3px] border-black py-4">
                <summary className="cursor-pointer list-none flex justify-between gap-4 font-bold text-lg">
                  {q}
                  <span className="display text-2xl group-open:rotate-45 transition-transform" aria-hidden>+</span>
                </summary>
                <p className="mt-2 text-gray">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
