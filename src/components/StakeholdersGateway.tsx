import React, { useState } from 'react'

type Tab = 'municipality' | 'investor' | 'citizen'

export default function StakeholdersGateway() {
    const [activeTab, setActiveTab] = useState<Tab>('municipality')

    return (
        <div className="stakeholders-gateway">
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'municipality' ? 'active' : ''}`}
                    onClick={() => setActiveTab('municipality')}
                >
                    🏛️ Municipality
                </button>
                <button
                    className={`tab ${activeTab === 'investor' ? 'active' : ''}`}
                    onClick={() => setActiveTab('investor')}
                >
                    📈 Investor
                </button>
                <button
                    className={`tab ${activeTab === 'citizen' ? 'active' : ''}`}
                    onClick={() => setActiveTab('citizen')}
                >
                    👤 Citizen
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'municipality' && (
                    <div className="stakeholder-view">
                        <h4>City-Level Environmental Impact</h4>
                        <div className="metrics-grid">
                            <div className="metric-card">
                                <div className="metric-value">847 kg</div>
                                <div className="metric-label">CO₂ Absorbed / Day</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">2.4°C</div>
                                <div className="metric-label">Urban Cooling Effect</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">18%</div>
                                <div className="metric-label">Energy Savings</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">12</div>
                                <div className="metric-label">Active Bioreactors</div>
                            </div>
                        </div>
                        <p className="stakeholder-desc">
                            TREELAMP units reduce urban heat islands, lower HVAC costs, and improve air quality across city zones.
                        </p>
                    </div>
                )}

                {activeTab === 'investor' && (
                    <div className="stakeholder-view">
                        <h4>Biomass Production & Returns</h4>
                        <div className="metrics-grid">
                            <div className="metric-card">
                                <div className="metric-value">156 kg</div>
                                <div className="metric-label">Biomass / Week</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">€4,200</div>
                                <div className="metric-label">Weekly Value</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">23%</div>
                                <div className="metric-label">Projected ROI</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">18 mo</div>
                                <div className="metric-label">Payback Period</div>
                            </div>
                        </div>
                        <p className="stakeholder-desc">
                            Harvested microalgae biomass has commercial value for biofuels, animal feed, and cosmetics industries.
                        </p>
                    </div>
                )}

                {activeTab === 'citizen' && (
                    <div className="stakeholder-view">
                        <h4>My Local Environment</h4>
                        <div className="metrics-grid">
                            <div className="metric-card good">
                                <div className="metric-value">Good</div>
                                <div className="metric-label">Air Quality Index</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">-1.8°C</div>
                                <div className="metric-label">Temp vs. City Avg</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">245</div>
                                <div className="metric-label">Green Points Earned</div>
                            </div>
                            <div className="metric-card">
                                <div className="metric-value">3</div>
                                <div className="metric-label">Units Nearby</div>
                            </div>
                        </div>
                        <p className="stakeholder-desc">
                            Your neighborhood benefits from 3 TREELAMP units. Keep recycling organic waste to earn more green points!
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
