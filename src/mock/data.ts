export type AlgaeStage = 'Inoculation' | 'Growth' | 'Peak' | 'Harvest' | 'Recovery'

export type Bioreactor = {
  id: string
  name: string
  lat: number
  lon: number
  ph: number
  temperatureC: number
  nutrientLevel: number
  algaeGrowthStage: AlgaeStage
  co2AbsorbedKgPerDay: number
  o2ProducedKgPerDay: number
  coolingEffectC: number
  smartBinFillLevel: number
  aiStatus: 'Normal' | 'Watch' | 'Alert'
  aiNotes?: string
  lastUpdatedISO: string
}

export type CityZoneHeat = {
  zoneId: string
  heatIndex: number
  congestionIndex: number
  aiInterventionLevel: number
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

const aiAlertNotes = [
  'pH levels fluctuating beyond optimal range',
  'Temperature spike detected - cooling system activated',
  'Nutrient depletion warning - injection scheduled',
  'Algae growth rate below expected threshold',
  'Sensor calibration may be required'
]

export function generateBioreactors(count = 6): Bioreactor[] {
  const stages: AlgaeStage[] = ['Inoculation', 'Growth', 'Peak', 'Harvest', 'Recovery']
  const br: Bioreactor[] = []

  for (let i = 0; i < count; i++) {
    const ph = +(rand(6.5, 8.2).toFixed(2))
    const temp = +(rand(18, 34).toFixed(1))
    const nutrient = Math.round(rand(10, 95))
    const stage = stages[Math.floor(rand(0, stages.length))]
    const aiStatus = Math.random() > 0.9 ? 'Alert' : (Math.random() > 0.75 ? 'Watch' : 'Normal')

    br.push({
      id: `br-${i + 1}`,
      name: `TREELAMP ${i + 1}`,
      lat: 0 + rand(-0.05, 0.05),
      lon: 0 + rand(-0.05, 0.05),
      ph,
      temperatureC: temp,
      nutrientLevel: nutrient,
      algaeGrowthStage: stage,
      co2AbsorbedKgPerDay: +rand(0.5, 5).toFixed(2),
      o2ProducedKgPerDay: +rand(0.3, 3).toFixed(2),
      coolingEffectC: +rand(0.1, 1.8).toFixed(2),
      smartBinFillLevel: Math.round(rand(5, 98)),
      aiStatus,
      aiNotes: aiStatus !== 'Normal' ? aiAlertNotes[Math.floor(rand(0, aiAlertNotes.length))] : undefined,
      lastUpdatedISO: new Date().toISOString()
    })
  }
  return br
}

export function generateCityHeat(zones = 9): CityZoneHeat[] {
  const out: CityZoneHeat[] = []

  for (let i = 0; i < zones; i++) {
    const heatIndex = +rand(0, 1).toFixed(3)
    // AI intervention level based on heat intensity
    const aiInterventionLevel = heatIndex > 0.7 ? +rand(0.4, 0.9).toFixed(3) : +rand(0, 0.3).toFixed(3)

    out.push({
      zoneId: `zone-${i + 1}`,
      heatIndex,
      congestionIndex: +rand(0, 1).toFixed(3),
      aiInterventionLevel
    })
  }
  return out
}

// Helper to calculate scaled metrics based on time progression (Day 1 to Year 5)
export function scaleByTime(baseValue: number, time: number, maxTime: number = 60): number {
  // time: 1 = Day 1, 60 = Year 5
  // Growth follows logarithmic curve - rapid early growth, then stabilizing
  const progress = time / maxTime
  const growthMultiplier = 1 + Math.log(1 + progress * 10) * 0.8
  return +(baseValue * growthMultiplier).toFixed(2)
}
