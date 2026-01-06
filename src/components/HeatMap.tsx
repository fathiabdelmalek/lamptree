import React from 'react'
import { CityZoneHeat } from '../mock/data'

interface HeatMapProps {
  zones: CityZoneHeat[]
  timeMultiplier?: number
}

export default function HeatMap({ zones, timeMultiplier = 1 }: HeatMapProps) {
  const cols = 3

  return (
    <div className="heatmap-grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 8 }}>
      {zones.map((z, i) => {
        const heatPct = Math.round(z.heatIndex * 100)
        const congestionPct = Math.round(z.congestionIndex * 100)
        const interventionPct = Math.round(z.aiInterventionLevel * 100 * timeMultiplier)
        const isHighHeat = heatPct > 70
        const isIntervening = interventionPct > 30

        // Color based on heat level
        const heatColor = isHighHeat
          ? `rgba(255, ${Math.max(0, 200 - heatPct)}, 100, 0.3)`
          : `rgba(0, ${120 + heatPct}, 100, 0.15)`

        return (
          <div
            key={z.zoneId}
            className={`heatmap-zone panel ${isHighHeat ? 'heat-spike' : ''} ${isIntervening ? 'ai-active' : ''}`}
            style={{
              padding: 12,
              background: heatColor,
              borderLeft: isIntervening ? '3px solid #00ccff' : 'none'
            }}
          >
            <div className="zone-header">
              <span className="zone-name">Zone {i + 1}</span>
              {isHighHeat && <span className="heat-alert">🔥</span>}
              {isIntervening && <span className="ai-badge">AI</span>}
            </div>
            <div className="zone-metrics">
              <div>Heat: <strong style={{ color: isHighHeat ? '#ff6b6b' : '#00ff99' }}>{heatPct}%</strong></div>
              <div>Congestion: <strong>{congestionPct}%</strong></div>
              {isIntervening && (
                <div className="mitigation">
                  Mitigation: <strong style={{ color: '#00ccff' }}>{Math.min(100, interventionPct)}%</strong>
                  <div className="mitigation-bar">
                    <div
                      className="mitigation-fill"
                      style={{ width: `${Math.min(100, interventionPct)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
