/** Tells visitors on every page that this business isn't real. */
export function ConceptBanner() {
  return (
    <p
      role="note"
      className="bg-cobalt text-white px-4 py-2 text-center text-sm leading-snug"
    >
      <strong className="font-bold">Concept project.</strong> Crossfade is a made-up festival, built as a portfolio piece. No tickets are sold.
    </p>
  );
}
