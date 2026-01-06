import React from 'react'

export default function BioLoop() {
    return (
        <div className="bio-loop">
            <div className="bio-loop-visual">
                <svg viewBox="0 0 400 300" className="bio-loop-svg">
                    {/* Background circle track */}
                    <circle cx="200" cy="150" r="100" fill="none" stroke="rgba(0,255,153,0.1)" strokeWidth="30" />

                    {/* Animated flow ring */}
                    <circle
                        cx="200" cy="150" r="100"
                        fill="none"
                        stroke="url(#flowGradient)"
                        strokeWidth="4"
                        strokeDasharray="30 20"
                        className="flow-ring"
                    />

                    <defs>
                        <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00ff99" />
                            <stop offset="50%" stopColor="#00ccff" />
                            <stop offset="100%" stopColor="#00ff99" />
                        </linearGradient>
                    </defs>

                    {/* Step 1: Waste Container - Top */}
                    <g className="loop-node">
                        <circle cx="200" cy="50" r="28" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                        <text x="200" y="45" textAnchor="middle" fill="#00ff99" fontSize="18">🗑️</text>
                        <text x="200" y="60" textAnchor="middle" fill="#d6f8e6" fontSize="8">WASTE</text>
                    </g>

                    {/* Step 2: Nutrients - Right */}
                    <g className="loop-node">
                        <circle cx="300" cy="150" r="28" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                        <text x="300" y="145" textAnchor="middle" fill="#00ff99" fontSize="18">🧪</text>
                        <text x="300" y="160" textAnchor="middle" fill="#d6f8e6" fontSize="8">NUTRIENTS</text>
                    </g>

                    {/* Step 3: Bioreactor - Bottom */}
                    <g className="loop-node">
                        <circle cx="200" cy="250" r="28" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                        <text x="200" y="245" textAnchor="middle" fill="#00ff99" fontSize="18">🌿</text>
                        <text x="200" y="260" textAnchor="middle" fill="#d6f8e6" fontSize="8">BIOREACTOR</text>
                    </g>

                    {/* Step 4: O2 + Cooling - Left */}
                    <g className="loop-node">
                        <circle cx="100" cy="150" r="28" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                        <text x="100" y="145" textAnchor="middle" fill="#00ff99" fontSize="18">💨</text>
                        <text x="100" y="160" textAnchor="middle" fill="#d6f8e6" fontSize="8">O₂ + COOL</text>
                    </g>

                    {/* Flow arrows */}
                    <path d="M228 58 L272 122" stroke="#00ff99" strokeWidth="2" markerEnd="url(#arrow)" className="flow-arrow" />
                    <path d="M300 178 L228 242" stroke="#00ff99" strokeWidth="2" markerEnd="url(#arrow)" className="flow-arrow" />
                    <path d="M172 242 L128 178" stroke="#00ff99" strokeWidth="2" markerEnd="url(#arrow)" className="flow-arrow" />
                    <path d="M100 122 L172 58" stroke="#00ff99" strokeWidth="2" markerEnd="url(#arrow)" className="flow-arrow" />

                    <defs>
                        <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                            <path d="M0,0 L0,6 L9,3 z" fill="#00ff99" />
                        </marker>
                    </defs>
                </svg>
            </div>

            <div className="bio-loop-legend">
                <div className="legend-item"><span className="legend-num">1</span> Smart waste containers collect organic waste</div>
                <div className="legend-item"><span className="legend-num">2</span> Waste processed into nutrient solution</div>
                <div className="legend-item"><span className="legend-num">3</span> Nutrients feed TREELAMP bioreactors</div>
                <div className="legend-item"><span className="legend-num">4</span> Microalgae produce O₂ and cooling effect</div>
            </div>
        </div>
    )
}
