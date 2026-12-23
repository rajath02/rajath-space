/* The mat itself: a fixed blue board inside a black bezel, with centimetre rulers printed along
 * the top and left edges and a grid that draws itself in on load. Page content scrolls over it. */

const TOP = Array.from({ length: 48 }, (_, i) => i + 1);
const LEFT = Array.from({ length: 30 }, (_, i) => i + 1);

export default function Frame() {
  return (
    <>
      <div className="mat" aria-hidden>
        <div className="mat__grid" />
        <div className="mat__ruler mat__ruler--top">
          {TOP.map((n) => <span key={n} style={{ left: `calc(${n} * var(--cm))` }}>{n}</span>)}
        </div>
        <div className="mat__ruler mat__ruler--left">
          {LEFT.map((n) => <span key={n} style={{ top: `calc(${n} * var(--cm))` }}>{n}</span>)}
        </div>
      </div>
      <div className="bezel" aria-hidden />
    </>
  );
}
