import React from 'react'

export default function TechCharter() {
    return (
        <div className="tech-charter">
            <div className="charter-intro">
                <p>The <strong>Breathing Algorithm</strong> enables TREELAMP to respond dynamically to environmental conditions, just like a living organism.</p>
            </div>

            <svg viewBox="0 0 500 200" className="charter-diagram">
                {/* Sensors Box */}
                <g>
                    <rect x="10" y="60" width="120" height="80" rx="8" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                    <text x="70" y="90" textAnchor="middle" fill="#00ff99" fontSize="12" fontWeight="bold">SENSORS</text>
                    <text x="70" y="108" textAnchor="middle" fill="#9aa5b1" fontSize="9">Air Quality</text>
                    <text x="70" y="120" textAnchor="middle" fill="#9aa5b1" fontSize="9">pH Level</text>
                    <text x="70" y="132" textAnchor="middle" fill="#9aa5b1" fontSize="9">Temperature</text>
                </g>

                {/* Arrow 1 */}
                <path d="M130 100 L180 100" stroke="#00ff99" strokeWidth="2" markerEnd="url(#chartArrow)" className="flow-arrow" />

                {/* AI Brain Box */}
                <g>
                    <rect x="190" y="40" width="120" height="120" rx="8" fill="#0f1720" stroke="#00ccff" strokeWidth="2" className="ai-brain" />
                    <text x="250" y="75" textAnchor="middle" fill="#00ccff" fontSize="14" fontWeight="bold">AI CORE</text>
                    <text x="250" y="100" textAnchor="middle" fill="#d6f8e6" fontSize="10">Analyzes data</text>
                    <text x="250" y="115" textAnchor="middle" fill="#d6f8e6" fontSize="10">Predicts needs</text>
                    <text x="250" y="130" textAnchor="middle" fill="#d6f8e6" fontSize="10">Detects anomalies</text>
                    <text x="250" y="145" textAnchor="middle" fill="#d6f8e6" fontSize="10">Triggers alerts</text>
                </g>

                {/* Arrow 2 */}
                <path d="M310 100 L360 100" stroke="#00ff99" strokeWidth="2" markerEnd="url(#chartArrow)" className="flow-arrow" />

                {/* Actuators Box */}
                <g>
                    <rect x="370" y="60" width="120" height="80" rx="8" fill="#0f1720" stroke="#00ff99" strokeWidth="2" />
                    <text x="430" y="90" textAnchor="middle" fill="#00ff99" fontSize="12" fontWeight="bold">ACTUATORS</text>
                    <text x="430" y="108" textAnchor="middle" fill="#9aa5b1" fontSize="9">Nutrient Pump</text>
                    <text x="430" y="120" textAnchor="middle" fill="#9aa5b1" fontSize="9">LED Lighting</text>
                    <text x="430" y="132" textAnchor="middle" fill="#9aa5b1" fontSize="9">Alert System</text>
                </g>

                {/* Feedback loop */}
                <path d="M430 140 L430 180 L70 180 L70 140" stroke="rgba(0,255,153,0.3)" strokeWidth="1" strokeDasharray="4 2" fill="none" />
                <text x="250" y="193" textAnchor="middle" fill="#9aa5b1" fontSize="9">Continuous Feedback Loop</text>

                <defs>
                    <marker id="chartArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <path d="M0,0 L0,6 L9,3 z" fill="#00ff99" />
                    </marker>
                </defs>
            </svg>

            <div className="charter-details">
                <div className="detail-item">
                    <span className="detail-icon">📡</span>
                    <div>
                        <strong>Sensors</strong> continuously monitor air quality, pH, temperature, nutrient levels, and algae growth.
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🧠</span>
                    <div>
                        <strong>AI Core</strong> processes sensor data, predicts optimal conditions, and detects anomalies in real-time.
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">⚙️</span>
                    <div>
                        <strong>Actuators</strong> regulate nutrient injection timing, adjust lighting, and trigger alerts when needed.
                    </div>
                </div>
            </div>
        </div>
    )
}
