import React from 'react'
import LiveHero from '../components/LiveHero'
import BioLoop from '../components/BioLoop'
import TechCharter from '../components/TechCharter'
import StakeholdersGateway from '../components/StakeholdersGateway'

export default function Home() {
  return (
    <div className="home-page">
      <section className="panel hero-section">
        <LiveHero />
      </section>

      <div className="home-grid">
        <section className="panel">
          <h3>The Bio-Loop — Circular Economy</h3>
          <BioLoop />
        </section>

        <section className="panel">
          <h3>Stakeholders Gateway</h3>
          <StakeholdersGateway />
        </section>
      </div>

      <section className="panel">
        <h3>Tech Charter — The Breathing Algorithm</h3>
        <TechCharter />
      </section>
    </div>
  )
}
