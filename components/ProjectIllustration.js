/**
 * Monochrome technical sketches for project cards. Each sketch shows what the
 * project does, not a logo. All strokes use currentColor.
 */

const common = {
  viewBox: "0 0 300 150",
  fill: "none",
  "aria-hidden": true,
  className: "h-full w-full",
};

/** Cosine similarity: a query vector and its nearest neighbours in feature space. */
function Similarity() {
  const ox = 46;
  const oy = 128;
  const vectors = [
    [258, 40, 0.18],
    [232, 22, 0.18],
    [270, 86, 0.18],
    [176, 18, 0.18],
  ];
  const dots = [
    [210, 60], [228, 70], [198, 42], [246, 102], [160, 50], [262, 58], [150, 30], [188, 88],
    [120, 46], [220, 110], [240, 34],
  ];
  return (
    <svg {...common}>
      <path d={`M${ox} 14V${oy}H290`} stroke="currentColor" strokeOpacity=".22" />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="currentColor" fillOpacity=".28" />
      ))}
      {vectors.map(([x, y, o]) => (
        <path key={`${x}-${y}`} d={`M${ox} ${oy}L${x} ${y}`} stroke="currentColor" strokeOpacity={o} />
      ))}
      {/* query and best match */}
      <path d={`M${ox} ${oy}L244 52`} stroke="currentColor" strokeWidth="1.4" />
      <path d={`M${ox} ${oy}L250 72`} stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="244" cy="52" r="3" fill="currentColor" />
      <circle cx="250" cy="72" r="3" fill="var(--color-card)" stroke="currentColor" strokeWidth="1.4" />
      <path d="M132.8 104.2A90 90 0 00130 96" stroke="currentColor" strokeOpacity=".6" />
      <text x="138" y="106" fill="currentColor" fillOpacity=".6" className="font-serif" fontSize="13" fontStyle="italic">
        θ
      </text>
      <text x="214" y="142" fill="currentColor" fillOpacity=".45" className="font-mono" fontSize="8" letterSpacing=".6">
        cos θ = 0.94
      </text>
    </svg>
  );
}

/** OCR: a label with detected ingredient tokens boxed and a scan line passing over it. */
function Scanner() {
  const rows = [
    [[0, 34], [40, 52], [98, 26]],
    [[0, 58], [64, 30], [100, 22]],
    [[0, 24], [30, 46], [82, 40]],
    [[0, 44], [50, 36], [92, 30]],
    [[0, 30], [36, 60]],
  ];
  const boxed = new Set(["0-1", "1-0", "3-1"]);
  const left = 92;
  return (
    <svg {...common}>
      <g transform="translate(-26 0)">
      <rect x="78" y="10" width="144" height="130" rx="10" stroke="currentColor" strokeOpacity=".28" />
      <path d="M92 26h46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeOpacity=".7" />
      {rows.map((row, r) =>
        row.map(([x, w], c) => {
          const y = 48 + r * 17;
          const key = `${r}-${c}`;
          return (
            <g key={key}>
              <path
                d={`M${left + x} ${y}h${w}`}
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeOpacity={boxed.has(key) ? 0.75 : 0.2}
              />
              {boxed.has(key) && (
                <rect
                  x={left + x - 4}
                  y={y - 6}
                  width={w + 8}
                  height="12"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              )}
            </g>
          );
        })
      )}
      <path d="M62 82H238" stroke="currentColor" strokeWidth="1" strokeDasharray="1 3" strokeOpacity=".55" />
      <path d="M62 78v8M238 78v8" stroke="currentColor" strokeOpacity=".55" />
      <text x="244" y="50" fill="currentColor" fillOpacity=".45" className="font-mono" fontSize="8">+ niacinamide</text>
      <text x="244" y="67" fill="currentColor" fillOpacity=".45" className="font-mono" fontSize="8">– fragrance</text>
      </g>
    </svg>
  );
}

/** Weighted grades: assessment bars sized by weight, with the running average traced over them. */
function Weights() {
  const items = [
    [0.08, 0.82],
    [0.12, 0.74],
    [0.1, 0.9],
    [0.25, 0.78],
    [0.15, 0.88],
    [0.3, 0.84],
  ];
  const x0 = 34;
  const width = 232;
  const base = 128;
  const height = 100;
  let x = x0;
  let sumW = 0;
  let sumWS = 0;
  const bars = [];
  const avg = [];
  items.forEach(([w, s], i) => {
    const bw = w * width;
    bars.push({ x, w: bw - 4, h: s * height, key: i });
    sumW += w;
    sumWS += w * s;
    avg.push([x + bw - 2, base - (sumWS / sumW) * height]);
    x += bw;
  });
  return (
    <svg {...common}>
      <path d={`M${x0 - 6} ${base}H${x0 + width + 6}`} stroke="currentColor" strokeOpacity=".3" />
      <path d={`M${x0 - 6} ${base - 0.8 * height}H${x0 + width + 6}`} stroke="currentColor" strokeOpacity=".2" strokeDasharray="2 4" />
      {bars.map((b) => (
        <rect key={b.key} x={b.x} y={base - b.h} width={b.w} height={b.h} rx="3" fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeOpacity=".22" />
      ))}
      <path d={`M${avg.map((p) => p.join(" ")).join("L")}`} stroke="currentColor" strokeWidth="1.4" />
      {avg.map(([ax, ay], i) => (
        <circle key={i} cx={ax} cy={ay} r={i === avg.length - 1 ? 3 : 2} fill={i === avg.length - 1 ? "currentColor" : "var(--color-card)"} stroke="currentColor" strokeWidth="1.2" />
      ))}
      <text x={x0 - 6} y="140" fill="currentColor" fillOpacity=".45" className="font-mono" fontSize="8">weight →</text>
      <text x="236" y={avg[avg.length - 1][1] - 8} fill="currentColor" fillOpacity=".55" className="font-mono" fontSize="8">avg</text>
    </svg>
  );
}

/** Smart mirror: the mirror frame with its widgets — clock, weather, headlines, now playing. */
function Mirror() {
  return (
    <svg {...common}>
      <rect x="96" y="6" width="108" height="138" rx="54" stroke="currentColor" strokeOpacity=".3" />
      <rect x="102" y="12" width="96" height="126" rx="48" stroke="currentColor" strokeOpacity=".12" />
      <text x="150" y="52" textAnchor="middle" fill="currentColor" className="font-serif" fontSize="22" fontStyle="italic">
        7:30
      </text>
      <text x="150" y="64" textAnchor="middle" fill="currentColor" fillOpacity=".45" className="font-mono" fontSize="6" letterSpacing=".8">
        ALARM · 4°C
      </text>
      <path d="M126 80h48M126 88h38M126 96h44" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
      <path d="M128 114h44" stroke="currentColor" strokeOpacity=".2" strokeWidth="2" strokeLinecap="round" />
      <path d="M128 114h26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M146 121.5l5 3-5 3z" fill="currentColor" fillOpacity=".6" />
      <path d="M40 75h44M216 75h44" stroke="currentColor" strokeOpacity=".15" strokeDasharray="2 4" />
    </svg>
  );
}

const sketches = { similarity: Similarity, scanner: Scanner, weights: Weights, mirror: Mirror };

export default function ProjectIllustration({ name }) {
  const Sketch = sketches[name];
  return Sketch ? <Sketch /> : null;
}
