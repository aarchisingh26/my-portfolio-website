/**
 * Monochrome technical sketches for project cards. Each sketch shows what the
 * project does, not a logo. All strokes use currentColor; output is deterministic
 * so server and client render identically.
 */

const common = {
  viewBox: "0 0 300 150",
  fill: "none",
  "aria-hidden": true,
  className: "h-full w-full",
};

const mono = { className: "font-mono", fontSize: 7, letterSpacing: 0.6, fill: "currentColor", fillOpacity: 0.5 };

/**
 * KueueLite: a workload queue (with a gang-scheduled group) admitted onto nodes,
 * whose CPU / memory / GPU bars are shared by two tenants; one block is preempted.
 */
function Scheduler() {
  const queue = [
    { y: 28, w: 44 },
    { y: 44, w: 30, gang: true },
    { y: 60, w: 30, gang: true },
    { y: 76, w: 52 },
    { y: 92, w: 24 },
    { y: 108, w: 38 },
  ];
  // per node: [cpu, mem, gpu] as [tenantA, tenantB] fractions of capacity
  const nodes = [
    [[0.45, 0.3], [0.35, 0.4], [0.6, 0.2]],
    [[0.25, 0.5], [0.5, 0.25], [0.3, 0.55]],
    [[0.55, 0.15], [0.3, 0.3], [0.4, 0.35]],
  ];
  const top = 26;
  const h = 92;
  return (
    <svg {...common}>
      {/* queue */}
      <text x="16" y="18" {...mono}>QUEUE</text>
      {queue.map((q) => (
        <rect key={q.y} x="16" y={q.y} width={q.w} height="10" rx="2" stroke="currentColor" strokeOpacity={q.gang ? 0.9 : 0.35} fill="currentColor" fillOpacity={q.gang ? 0.12 : 0} />
      ))}
      <path d="M52 44h4v26h-4" stroke="currentColor" strokeOpacity=".6" />
      <text x="60" y="60" {...mono}>gang</text>

      {/* admission */}
      <path d="M84 72h22" stroke="currentColor" strokeOpacity=".5" />
      <path d="M102 68.5l4 3.5-4 3.5" stroke="currentColor" strokeOpacity=".5" strokeLinecap="round" strokeLinejoin="round" />

      {/* nodes */}
      {nodes.map((bars, n) => {
        const x = 120 + n * 58;
        return (
          <g key={n}>
            <rect x={x} y={top - 6} width="48" height={h + 12} rx="6" stroke="currentColor" strokeOpacity=".3" />
            {bars.map(([a, b], i) => {
              const bx = x + 7 + i * 13;
              const base = top + h;
              const preempt = n === 2 && i === 2;
              return (
                <g key={i}>
                  <rect x={bx} y={top} width="8" height={h} rx="1.5" stroke="currentColor" strokeOpacity=".15" />
                  <rect x={bx} y={base - a * h} width="8" height={a * h} rx="1.5" fill="currentColor" fillOpacity=".75" />
                  <rect
                    x={bx}
                    y={base - (a + b) * h}
                    width="8"
                    height={b * h - 1.5}
                    rx="1.5"
                    fill="currentColor"
                    fillOpacity={preempt ? 0 : 0.2}
                    stroke={preempt ? "currentColor" : "none"}
                    strokeDasharray="2 2"
                    strokeOpacity=".7"
                  />
                </g>
              );
            })}
            <text x={x + 24} y={top + h + 18} textAnchor="middle" {...mono}>{`node-${n + 1}`}</text>
          </g>
        );
      })}
      <text x="16" y="138" {...mono}>DRF · cpu / mem / gpu</text>
    </svg>
  );
}

/** Deterministic pseudo-random generator (LCG) so paths are identical on every render. */
function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Approximate standard normal from uniforms (sum of 4, centred). */
function normal(rand) {
  return (rand() + rand() + rand() + rand() - 2) * 1.7;
}

const MC = (() => {
  const rand = lcg(7);
  const x0 = 24;
  const x1 = 214;
  const y0 = 76;
  const steps = 36;
  const paths = Array.from({ length: 16 }, () => {
    let y = y0;
    const pts = [[x0, y]];
    for (let i = 1; i <= steps; i++) {
      y = Math.min(134, Math.max(16, y + normal(rand) * 3.4));
      pts.push([x0 + ((x1 - x0) * i) / steps, y]);
    }
    return pts;
  });
  return { paths, x0, x1, y0 };
})();

/** QuantKernel: Monte Carlo price paths and the terminal distribution with its VaR tail. */
function MonteCarlo() {
  const { paths, x0, x1, y0 } = MC;
  const toD = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
  const dx = 226;
  const pdf = (y) => dx + 52 * Math.exp(-(((y - y0) / 21) ** 2) / 2);
  const ys = Array.from({ length: 57 }, (_, i) => 18 + i * 2);
  const varY = y0 + 1.645 * 21;
  const curve = `M${ys.map((y) => `${pdf(y).toFixed(1)} ${y}`).join("L")}`;
  const tailYs = ys.filter((y) => y >= varY);
  const tail = `M${dx} ${varY}L${tailYs.map((y) => `${pdf(y).toFixed(1)} ${y}`).join("L")}L${dx} ${tailYs[tailYs.length - 1]}Z`;
  return (
    <svg {...common}>
      <path d={`M${x0} 14V136H${x1}`} stroke="currentColor" strokeOpacity=".2" />
      {paths.map((pts, i) => (
        <path key={i} d={toD(pts)} stroke="currentColor" strokeOpacity={i === 3 ? 1 : 0.18} strokeWidth={i === 3 ? 1.3 : 1} />
      ))}
      <path d={`M${dx} 16V136`} stroke="currentColor" strokeOpacity=".25" />
      <path d={tail} fill="currentColor" fillOpacity=".25" />
      <path d={curve} stroke="currentColor" strokeWidth="1.2" />
      <path d={`M${dx} ${varY}H${dx + 56}`} stroke="currentColor" strokeDasharray="2 2" strokeOpacity=".7" />
      <text x={dx + 18} y={varY + 12} {...mono}>VaR 95%</text>
      <text x={x0 + 4} y="146" {...mono}>t →</text>
      <text x={x0 + 4} y="22" {...mono}>S(t)</text>
    </svg>
  );
}

const sketches = { scheduler: Scheduler, montecarlo: MonteCarlo };

export default function ProjectIllustration({ name }) {
  const Sketch = sketches[name];
  return Sketch ? <Sketch /> : null;
}
