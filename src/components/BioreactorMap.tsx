import React, { useState } from 'react'
import type { Bioreactor } from '../mock/data'

interface BioreactorMapProps {
  reactors: Bioreactor[]
  timeMultiplier?: number
}

export default function BioreactorMap({ reactors, timeMultiplier = 1 }: BioreactorMapProps) {
  const [selected, setSelected] = useState<Bioreactor | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Alert': return '#ff6b6b'
      case 'Watch': return '#ffd166'
      default: return '#00ff99'
    }
  }

  return (
    <div className="bioreactor-map">
      <svg viewBox="0 0 300 180" className="map-svg">
        <rect x={0} y={0} width={300} height={180} fill="#071018" rx={8} />

        {/* Grid lines for map effect */}
        {[1, 2, 3, 4].map(i => (
          <line key={`h${i}`} x1={0} y1={i * 36} x2={300} y2={i * 36} stroke="rgba(0,255,153,0.05)" />
        ))}
        {[1, 2, 3, 4, 5].map(i => (
          <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={180} stroke="rgba(0,255,153,0.05)" />
        ))}

        {reactors.map((r, i) => {
          const x = 50 + (i % 3) * 100
          const y = 50 + Math.floor(i / 3) * 80
          const color = getStatusColor(r.aiStatus)
          const isSelected = selected?.id === r.id

          return (
            <g
              key={r.id}
              onClick={() => setSelected(isSelected ? null : r)}
              style={{ cursor: 'pointer' }}
              className="reactor-marker"
            >
              {/* Glow effect */}
              <circle cx={x} cy={y} r={isSelected ? 22 : 18} fill={color} opacity={0.15} className="marker-glow" />

              {/* Main marker */}
              <circle
                cx={x} cy={y} r={14}
                fill="#0f1720"
                stroke={color}
                strokeWidth={isSelected ? 3 : 2}
              />

              {/* Status indicator */}
              <circle cx={x} cy={y} r={6} fill={color} className="status-dot" />

              {/* Label */}
              <text x={x} y={y + 28} fontSize={9} fill="#d6f8e6" textAnchor="middle">
                {r.name.replace('TREELAMP ', 'T')}
              </text>
            </g>
          )
        })}
      </svg>

      {/* Detail Panel */}
      {selected && (
        <div className="reactor-detail panel">
          <div className="detail-header">
            <h4>{selected.name}</h4>
            <span
              className={`status-badge ${selected.aiStatus.toLowerCase()}`}
              style={{ background: getStatusColor(selected.aiStatus) }}
            >
              {selected.aiStatus}
            </span>
          </div>

          <div className="detail-grid">
            <div className="detail-item">
              <span className="label">pH</span>
              <span className="value">{selected.ph}</span>
            </div>
            <div className="detail-item">
              <span className="label">Temperature</span>
              <span className="value">{selected.temperatureC}°C</span>
            </div>
            <div className="detail-item">
              <span className="label">Nutrients</span>
              <span className="value">{selected.nutrientLevel}%</span>
            </div>
            <div className="detail-item">
              <span className="label">Growth Stage</span>
              <span className="value">{selected.algaeGrowthStage}</span>
            </div>
          </div>

          <div className="impact-metrics">
            <div className="impact-item">
              <span className="impact-icon">🌬️</span>
              <div>
                <div className="impact-value">{(selected.o2ProducedKgPerDay * timeMultiplier).toFixed(2)} kg/day</div>
                <div className="impact-label">O₂ Produced</div>
              </div>
            </div>
            <div className="impact-item">
              <span className="impact-icon">🌡️</span>
              <div>
                <div className="impact-value">{(selected.coolingEffectC * timeMultiplier).toFixed(2)}°C</div>
                <div className="impact-label">Cooling Effect</div>
              </div>
            </div>
            <div className="impact-item">
              <span className="impact-icon">♻️</span>
              <div>
                <div className="impact-value">{(selected.co2AbsorbedKgPerDay * timeMultiplier).toFixed(2)} kg/day</div>
                <div className="impact-label">CO₂ Absorbed</div>
              </div>
            </div>
          </div>

          <div className="waste-level">
            <span>Smart Bin Level: {selected.smartBinFillLevel}%</span>
            <div className="fill-bar">
              <div
                className="fill-level"
                style={{
                  width: `${selected.smartBinFillLevel}%`,
                  background: selected.smartBinFillLevel > 80 ? '#ff6b6b' : '#00ff99'
                }}
              />
            </div>
          </div>

          {selected.aiStatus !== 'Normal' && (
            <div className={`ai-alert ${selected.aiStatus.toLowerCase()}`}>
              <strong>⚠️ AI Detected Anomaly</strong>
              <p>
                {selected.aiStatus === 'Alert'
                  ? 'Critical: Immediate attention required. Check pH and temperature levels.'
                  : 'Watch: Parameters approaching threshold. Monitor closely.'}
              </p>
            </div>
          )}

          <button className="close-btn" onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  )
}
