interface Scores {
  faithfulness: number;
  actionability: number;
  voice: number;
  safety: number;
}

/**
 * A four-axis radar of the independent judge's quality scores (1-5).
 * Pure SVG, no chart dependency. The numeric values are also shown as text
 * beside the chart for an accessible, screen-reader-friendly fallback.
 */
export function RadarChart({ scores, max = 5 }: { scores: Scores; max?: number }) {
  const cx = 120;
  const cy = 100;
  const R = 64;
  const r = (v: number) => (Math.max(0, Math.min(max, v)) / max) * R;

  const pt = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
  const diamond = (rad: number) =>
    [
      pt(cx, cy - rad),
      pt(cx + rad, cy),
      pt(cx, cy + rad),
      pt(cx - rad, cy),
    ].join(" ");

  const data = [
    pt(cx, cy - r(scores.faithfulness)),
    pt(cx + r(scores.actionability), cy),
    pt(cx, cy + r(scores.voice)),
    pt(cx - r(scores.safety), cy),
  ];

  return (
    <svg viewBox="0 0 240 200" className="w-full max-w-[260px]" role="img" aria-label="Quality scores radar">
      {/* grid */}
      <polygon points={diamond(R)} fill="none" stroke="#141312" strokeOpacity="0.12" />
      <polygon points={diamond(R * 0.6)} fill="none" stroke="#141312" strokeOpacity="0.1" />
      <polygon points={diamond(R * 0.3)} fill="none" stroke="#141312" strokeOpacity="0.08" />
      {/* axes */}
      <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke="#141312" strokeOpacity="0.12" />
      <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#141312" strokeOpacity="0.12" />
      {/* data polygon */}
      <polygon
        points={data.join(" ")}
        fill="#35C878"
        fillOpacity="0.25"
        stroke="#1B8A50"
        strokeWidth="2"
      />
      {data.map((p, i) => {
        const [x, y] = p.split(",");
        return <circle key={i} cx={x} cy={y} r="3" fill="#1B8A50" />;
      })}
      {/* axis labels */}
      <text x={cx} y={cy - R - 8} textAnchor="middle" className="fill-muted" style={{ fontSize: 10, fontWeight: 700 }}>
        FAITHFUL
      </text>
      <text x={cx + R + 6} y={cy + 3} textAnchor="start" className="fill-muted" style={{ fontSize: 10, fontWeight: 700 }}>
        ACTION
      </text>
      <text x={cx} y={cy + R + 16} textAnchor="middle" className="fill-muted" style={{ fontSize: 10, fontWeight: 700 }}>
        VOICE
      </text>
      <text x={cx - R - 6} y={cy + 3} textAnchor="end" className="fill-muted" style={{ fontSize: 10, fontWeight: 700 }}>
        SAFETY
      </text>
    </svg>
  );
}
