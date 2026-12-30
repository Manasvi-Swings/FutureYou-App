export function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="chart-overlay" role="tooltip">
      <p className="chart-overlay-title">{point.label}</p>
      <div className="chart-overlay-rows">
        <div className="chart-overlay-row">
          <span className="chart-swatch" style={{ background: point.fill }} aria-hidden="true" />
          <span>{point.name}</span>
          <strong>{point.display}</strong>
        </div>
      </div>
      {point.detail ? <p className="chart-overlay-note">{point.detail}</p> : null}
    </div>
  );
}
