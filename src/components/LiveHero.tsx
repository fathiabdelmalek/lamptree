import React, { useEffect, useState } from 'react'
import { generateBioreactors } from '../mock/data'

export default function LiveHero() {
  const [o2, setO2] = useState(0)
  const [co2, setCo2] = useState(0)
  const [cooling, setCooling] = useState(0)

  useEffect(() => {
    const iv = setInterval(() => {
      const next = generateBioreactors(4)
      const o2sum = next.reduce((s, r) => s + r.o2ProducedKgPerDay, 0)
      const co2sum = next.reduce((s, r) => s + r.co2AbsorbedKgPerDay, 0)
      const cool = next.reduce((s, r) => s + r.coolingEffectC, 0)
      setO2(+o2sum.toFixed(2))
      setCo2(+co2sum.toFixed(2))
      setCooling(+cool.toFixed(2))
    }, 1500)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="live-hero">
      <div className="hero-content">
        <h2>TREELAMP Control Unit</h2>
        <p className="hero-subtitle">Bio City OS — Real-time environmental monitoring</p>
        <div className="ticker">
          <div className="kv pulse">
            <span className="kv-label">O₂ Produced</span>
            <strong className="kv-value">{o2} kg/day</strong>
          </div>
          <div className="kv pulse">
            <span className="kv-label">CO₂ Absorbed</span>
            <strong className="kv-value">{co2} kg/day</strong>
          </div>
          <div className="kv pulse">
            <span className="kv-label">Temp Reduced</span>
            <strong className="kv-value">{cooling} °C</strong>
          </div>
        </div>
      </div>

      <div className="treelamp-3d">
        <div className="treelamp-unit">
          <div className="treelamp-glow"></div>
          <svg viewBox="0 0 100 140" className="treelamp-svg">
            {/* Base */}
            <rect x="35" y="120" width="30" height="15" rx="2" fill="#1a1a1a" stroke="#00ff99" strokeWidth="1" />

            {/* Stem */}
            <rect x="45" y="50" width="10" height="70" fill="#0a2a1a" stroke="#00ff99" strokeWidth="1" />

            {/* Bioreactor chamber */}
            <ellipse cx="50" cy="45" rx="30" ry="35" fill="url(#algaeGrad)" stroke="#00ff99" strokeWidth="2" className="chamber" />

            {/* Bubbles */}
            <circle cx="40" cy="50" r="3" fill="rgba(0,255,153,0.4)" className="bubble b1" />
            <circle cx="55" cy="40" r="2" fill="rgba(0,255,153,0.4)" className="bubble b2" />
            <circle cx="60" cy="55" r="2.5" fill="rgba(0,255,153,0.4)" className="bubble b3" />
            <circle cx="45" cy="35" r="2" fill="rgba(0,255,153,0.4)" className="bubble b4" />

            {/* Top cap */}
            <ellipse cx="50" cy="12" rx="20" ry="8" fill="#1a1a1a" stroke="#00ff99" strokeWidth="1" />

            <defs>
              <radialGradient id="algaeGrad" cx="30%" cy="30%">
                <stop offset="0%" stopColor="#00ff99" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#007744" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#003322" stopOpacity="0.8" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  )
}
