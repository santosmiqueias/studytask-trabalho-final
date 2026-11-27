interface ProgressRingProps {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  display?: string;
  color?: string;
}

/** Anel de progresso em SVG; `display` permite mostrar outro texto no centro (ex.: o cronômetro). */
export default function ProgressRing({ value, size = 120, stroke = 10, label = "concluído", display, color }: ProgressRingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const safe = Math.min(100, Math.max(0, value));
  const offset = circumference - (safe / 100) * circumference;
  return (
    <div className="progress-ring" style={{ width: size, height: size }} role="img" aria-label={`${display ?? `${safe}%`} ${label}`}>
      <svg width={size} height={size}>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} />
        <circle className="ring-value" cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset} style={color ? { stroke: color } : undefined} />
      </svg>
      <div className="ring-label"><strong>{display ?? `${safe}%`}</strong><span>{label}</span></div>
    </div>
  );
}
