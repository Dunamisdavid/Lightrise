/* Specks of light drifting up through the hero photo (deterministic, so server and browser match) */
export default function Motes({ count = 22 }) {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const motes = Array.from({ length: count }, () => {
    const size = 2 + rnd() * 4;
    return { left: 40 + rnd() * 58, size, dur: 8 + rnd() * 10, delay: -rnd() * 18 };
  });
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {motes.map((m, i) => (
        <i key={i} className="mote" style={{ left: `${m.left.toFixed(1)}%`, width: m.size, height: m.size, animationDuration: `${m.dur.toFixed(1)}s`, animationDelay: `${m.delay.toFixed(1)}s` }} />
      ))}
    </div>
  );
}