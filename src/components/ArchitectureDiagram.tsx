// Layered architecture of Finance Reports, drawn only from facts in the brief.
// No real data, names or screenshots — this is an internal company tool.
// TODO(confirm): check the layer layout with Fuad.

interface Layer {
  label: string;
  detail: string;
}

const LAYERS: Layer[] = [
  { label: 'Frontend', detail: 'Vue · TypeScript · Tailwind · Jest' },
  { label: 'Backend API', detail: 'FastAPI · PyTest  (was Spring Boot · JUnit)' },
  { label: 'Daily reporting pipeline', detail: 'aggregation · visualization' },
  { label: 'Unified schema', detail: 'PostgreSQL · financial auditing' },
];

const W = 360;
const BOX_W = 300;
const BOX_H = 46;
const GAP = 18;
const X = (W - BOX_W) / 2;
const TOP = 40;
const SOURCES_Y = TOP + LAYERS.length * (BOX_H + GAP);
const H = SOURCES_Y + BOX_H + 44;

export function ArchitectureDiagram({ title }: { title: string }) {
  const sourceW = (BOX_W - 2 * 10) / 3;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${title}: Finance Reports`}
      className="h-auto w-full max-w-sm text-fg"
    >
      <title>{`${title}: Finance Reports`}</title>
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 0 10 5 0 10z" fill="var(--muted)" />
        </marker>
      </defs>

      {/* Docker Compose boundary */}
      <rect
        x={X - 12}
        y={TOP - 26}
        width={BOX_W + 24}
        height={SOURCES_Y - TOP + 22}
        rx="10"
        fill="none"
        stroke="var(--muted)"
        strokeDasharray="4 4"
      />
      <text x={X - 4} y={TOP - 10} fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
        docker compose
      </text>

      {LAYERS.map((layer, i) => {
        const y = TOP + i * (BOX_H + GAP);
        return (
          <g key={layer.label}>
            <rect
              x={X}
              y={y}
              width={BOX_W}
              height={BOX_H}
              rx="6"
              fill="var(--surface)"
              stroke={i === 0 ? 'var(--accent)' : 'var(--border)'}
              strokeWidth={i === 0 ? 1.5 : 1}
            />
            <text x={X + 12} y={y + 19} fontSize="13" fontWeight="600" fill="currentColor">
              {layer.label}
            </text>
            <text x={X + 12} y={y + 36} fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">
              {layer.detail}
            </text>
            {i < LAYERS.length - 1 && (
              <line
                x1={W / 2}
                y1={y + BOX_H + GAP - 2}
                x2={W / 2}
                y2={y + BOX_H + 4}
                stroke="var(--muted)"
                markerEnd="url(#arrow)"
              />
            )}
          </g>
        );
      })}

      {/* Three third-party accounting sources feeding the unified schema */}
      {[0, 1, 2].map((i) => {
        const x = X + i * (sourceW + 10);
        return (
          <g key={i}>
            <rect
              x={x}
              y={SOURCES_Y + 12}
              width={sourceW}
              height={BOX_H - 10}
              rx="6"
              fill="none"
              stroke="var(--border)"
            />
            <text
              x={x + sourceW / 2}
              y={SOURCES_Y + 34}
              textAnchor="middle"
              fontSize="10"
              fontFamily="var(--font-mono)"
              fill="var(--muted)"
            >
              source {i + 1}
            </text>
            <line
              x1={x + sourceW / 2}
              y1={SOURCES_Y + 10}
              x2={x + sourceW / 2}
              y2={SOURCES_Y - GAP + 6}
              stroke="var(--muted)"
              markerEnd="url(#arrow)"
            />
          </g>
        );
      })}
      <text
        x={W / 2}
        y={H - 10}
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="var(--muted)"
      >
        3rd-party accounting tools · reconciled
      </text>
    </svg>
  );
}
