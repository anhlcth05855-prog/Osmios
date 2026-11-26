import React, { useState } from "react";
import { TrendingUp, ArrowDownRight, ArrowUpRight, Mountain } from "lucide-react";

export function ElevationChart({ data, onHoverCoord }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  if (!data || data.length < 2) {
    return (
      <div className="elevation-empty">
        <Mountain size={28} className="text-muted" />
        <span>Chưa có dữ liệu độ cao cho cung đường</span>
      </div>
    );
  }

  const elevations = data.map(d => d.elevationM !== undefined ? d.elevationM : d[2] || 0);
  const distances = data.map((d, i) => d.distanceKm !== undefined ? d.distanceKm : i * 0.5);

  const minAlt = Math.min(...elevations);
  const maxAlt = Math.max(...elevations);
  const altRange = Math.max(20, maxAlt - minAlt);
  const totalDist = distances[distances.length - 1];

  let gain = 0;
  let loss = 0;
  for (let i = 1; i < elevations.length; i++) {
    const diff = elevations[i] - elevations[i - 1];
    if (diff > 0) gain += diff;
    else loss += Math.abs(diff);
  }

  const width = 450;
  const height = 120;
  const padding = { top: 15, bottom: 25, left: 35, right: 15 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  const points = elevations.map((alt, idx) => {
    const x = padding.left + (distances[idx] / (totalDist || 1)) * graphWidth;
    const y = padding.top + graphHeight - ((alt - minAlt) / altRange) * graphHeight;
    return { x, y, alt, dist: distances[idx], raw: data[idx] };
  });

  const pathD = points.reduce((acc, p, idx) => {
    return `${acc} ${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }, "");

  const areaD = `${pathD} L ${points[points.length - 1].x.toFixed(1)} ${height - padding.bottom} L ${padding.left} ${height - padding.bottom} Z`;

  const updateHoverAtClientX = (clientX, targetEl) => {
    const rect = targetEl.getBoundingClientRect();
    const mouseX = ((clientX - rect.left) / rect.width) * width;
    let closestIdx = 0;
    let minDiff = Infinity;
    points.forEach((p, idx) => {
      const diff = Math.abs(p.x - mouseX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setHoverIndex(closestIdx);
    if (onHoverCoord && data[closestIdx]) {
      const coord = data[closestIdx].coord || [data[closestIdx][0], data[closestIdx][1]];
      onHoverCoord(coord);
    }
  };

  const handleMouseMove = (e) => {
    updateHoverAtClientX(e.clientX, e.currentTarget);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches.length > 0) {
      updateHoverAtClientX(e.touches[0].clientX, e.currentTarget);
    }
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
    if (onHoverCoord) onHoverCoord(null);
  };

  const currentHover = hoverIndex !== null ? points[hoverIndex] : null;

  return (
    <div className="elevation-container">
      <div className="elevation-stats-bar">
        <div className="stat-pill">
          <ArrowUpRight size={14} className="text-emerald" />
          <span>+{Math.round(gain)}m</span>
        </div>
        <div className="stat-pill">
          <ArrowDownRight size={14} className="text-rose" />
          <span>-{Math.round(loss)}m</span>
        </div>
        <div className="stat-pill">
          <TrendingUp size={14} className="text-cyan" />
          <span>Cao nhất: {Math.round(maxAlt)}m</span>
        </div>
        <div className="stat-pill">
          <span>Thấp nhất: {Math.round(minAlt)}m</span>
        </div>
      </div>

      <div
        className="svg-chart-wrapper"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchMove}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseLeave}
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="elevation-svg">
          <defs>
            <linearGradient id="eleGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#065f46" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line x1={padding.left} y1={padding.top} x2={width - padding.right} y2={padding.top} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
          <line x1={padding.left} y1={padding.top + graphHeight / 2} x2={width - padding.right} y2={padding.top + graphHeight / 2} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
          <line x1={padding.left} y1={height - padding.bottom} x2={width - padding.right} y2={height - padding.bottom} stroke="rgba(255,255,255,0.2)" />

          {/* Y Axis labels */}
          <text x={padding.left - 6} y={padding.top + 4} fill="#94a3b8" fontSize="9" textAnchor="end">{Math.round(maxAlt)}m</text>
          <text x={padding.left - 6} y={height - padding.bottom + 1} fill="#94a3b8" fontSize="9" textAnchor="end">{Math.round(minAlt)}m</text>

          {/* Area & Stroke */}
          <path d={areaD} fill="url(#eleGradient)" />
          <path d={pathD} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* X Axis labels */}
          <text x={padding.left} y={height - 8} fill="#94a3b8" fontSize="9">0km</text>
          <text x={width - padding.right} y={height - 8} fill="#94a3b8" fontSize="9" textAnchor="end">{totalDist.toFixed(1)}km</text>

          {/* Hover indicator */}
          {currentHover && (
            <g>
              <line
                x1={currentHover.x}
                y1={padding.top}
                x2={currentHover.x}
                y2={height - padding.bottom}
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <circle
                cx={currentHover.x}
                cy={currentHover.y}
                r="4.5"
                fill="#38bdf8"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {currentHover && (
          <div
            className="chart-tooltip"
            style={{
              left: `${(currentHover.x / width) * 100}%`,
              transform: currentHover.x > width * 0.7 ? "translateX(-100%)" : "translateX(0)"
            }}
          >
            <div className="tooltip-alt">{Math.round(currentHover.alt)} m</div>
            <div className="tooltip-dist">{currentHover.dist.toFixed(1)} km</div>
          </div>
        )}
      </div>
    </div>
  );
}
