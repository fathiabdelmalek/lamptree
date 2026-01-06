import React, { useEffect, useState, useMemo } from 'react'
import { generateBioreactors, generateCityHeat, scaleByTime, Bioreactor, CityZoneHeat } from '../mock/data'
import HeatMap from '../components/HeatMap'
import BioreactorMap from '../components/BioreactorMap'

export default function Dashboard() {
  const [bioreactors, setBioreactors] = useState<Bioreactor[]>(() => generateBioreactors(6))
  const [zones, setZones] = useState<CityZoneHeat[]>(() => generateCityHeat(9))
  const [time, setTime] = useState(1)

  // Calculate time multiplier based on slider (1 = Day 1, 60 = Year 5)
  const timeMultiplier = useMemo(() => {
    return 1 + Math.log(1 + (time / 60) * 10) * 0.8
  }, [time])

  // Time label
  const timeLabel = useMemo(() => {
    if (time <= 1) return 'Day 1'
    if (time <= 7) return `Day ${time}`
    if (time <= 12) return `Month ${Math.ceil((time - 7) / 1) + 1}`
    const year = Math.ceil((time - 12) / 12)
    return `Year ${year}`
  }, [time])

  useEffect(() => {
    const iv = setInterval(() => {
      setBioreactors(generateBioreactors(6))
      setZones(generateCityHeat(9))
    }, 2500)
    return () => clearInterval(iv)
  }, [])

  // Aggregated metrics scaled by time
  const aggregatedMetrics = useMemo(() => {
    const baseO2 = bioreactors.reduce((sum, b) => sum + b.o2ProducedKgPerDay, 0)
    const baseCO2 = bioreactors.reduce((sum, b) => sum + b.co2AbsorbedKgPerDay, 0)
    const baseCooling = bioreactors.reduce((sum, b) => sum + b.coolingEffectC, 0)
    const avgGrowth = bioreactors.filter(b => b.algaeGrowthStage === 'Peak' || b.algaeGrowthStage === 'Growth').length

    return {
      o2: scaleByTime(baseO2, time),
      co2: scaleByTime(baseCO2, time),
      cooling: scaleByTime(baseCooling, time),
      algaeLevel: Math.min(100, Math.round((avgGrowth / bioreactors.length * 100) * timeMultiplier)),
      biomassValue: scaleByTime(avgGrowth * 15, time)
    }
  }, [bioreactors, time, timeMultiplier])

  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        <div className="main-column">
          <div className="panel">
            <h3>City Heat Map — AI Intervention Zone</h3>
            <HeatMap zones={zones} timeMultiplier={timeMultiplier} />

            <div className="slider-panel">
              <div className="slider-header">
                <label>Growth Over Time</label>
                <span className="time-label">{timeLabel}</span>
              </div>
              <input
                type="range"
                min={1}
                max={60}
                value={time}
                onChange={e => setTime(Number(e.target.value))}
                className="time-slider"
              />
              <div className="slider-marks">
                <span>Day 1</span>
                <span>Year 1</span>
                <span>Year 3</span>
                <span>Year 5</span>
              </div>
            </div>

            <div className="growth-metrics">
              <div className="growth-metric">
                <span className="metric-icon">🌿</span>
                <div>
                  <div className="metric-value">{aggregatedMetrics.algaeLevel}%</div>
                  <div className="metric-label">Algae Growth Level</div>
                </div>
              </div>
              <div className="growth-metric">
                <span className="metric-icon">❄️</span>
                <div>
                  <div className="metric-value">{aggregatedMetrics.cooling}°C</div>
                  <div className="metric-label">Cooling Effectiveness</div>
                </div>
              </div>
              <div className="growth-metric">
                <span className="metric-icon">💨</span>
                <div>
                  <div className="metric-value">{aggregatedMetrics.o2} kg</div>
                  <div className="metric-label">O₂ Output / Day</div>
                </div>
              </div>
              <div className="growth-metric">
                <span className="metric-icon">💰</span>
                <div>
                  <div className="metric-value">€{aggregatedMetrics.biomassValue}</div>
                  <div className="metric-label">Biomass Value</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="side-column">
          <div className="panel">
            <h3>Interactive Bioreactor Map</h3>
            <p className="hint">Click a marker to view detailed metrics</p>
            <BioreactorMap reactors={bioreactors} timeMultiplier={timeMultiplier} />
          </div>

          <div className="panel">
            <h3>System Monitoring — Bioreactor Control Core</h3>
            {bioreactors.slice(0, 3).map(b => (
              <div key={b.id} className={`monitor-card ${b.aiStatus.toLowerCase()}`}>
                <div className="monitor-header">
                  <strong>{b.name}</strong>
                  <span className={`status-indicator ${b.aiStatus.toLowerCase()}`}>
                    {b.aiStatus === 'Alert' ? '🔴' : b.aiStatus === 'Watch' ? '🟡' : '🟢'} {b.aiStatus}
                  </span>
                </div>
                <div className="monitor-metrics">
                  <span>pH: {b.ph}</span>
                  <span>Temp: {b.temperatureC}°C</span>
                  <span>Nutrient: {b.nutrientLevel}%</span>
                </div>
                <div className="monitor-metrics">
                  <span>Stage: {b.algaeGrowthStage}</span>
                  <span>Bin: {b.smartBinFillLevel}%</span>
                </div>
                <div className="monitor-output">
                  O₂: {b.o2ProducedKgPerDay}kg/day • CO₂: {b.co2AbsorbedKgPerDay}kg/day
                </div>
                {b.aiStatus !== 'Normal' && b.aiNotes && (
                  <div className="ai-recommendation">
                    <strong>⚠️ AI Alert:</strong> {b.aiNotes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
