import * as React from "react"

type Species = {
  name: string
  genus: string
  reference_workers: number
  harvest_area_m2_day_reference: number
  harvest_basis: string
  substrate_note: string
  scientific_note: string
  heat_tolerance: number
  rain_tolerance: number
  obstacle_handling: number
  disease_resistance: number
}

type Preset = {
  label: string
  temperature: number
  humidity: number
  rainfall: number
  predatorPressure: number
  terrainDifficulty: number
  foodAbundance: number
  fungusHealth: number
  season: string
  stormSeverity: number
  heatwaveSeverity: number
  diseaseSeverity: number
  humanSeverity: number
  competitionSeverity: number
}

type Payload = {
  scenarioName: string
  speciesKey: string
  antCount: number
  season: string
  temperature: number
  humidity: number
  rainfall: number
  predatorPressure: number
  terrainDifficulty: number
  foodAbundance: number
  fungusHealth: number
  diseaseSeverity: number
  stormSeverity: number
  heatwaveSeverity: number
  humanSeverity: number
  competitionSeverity: number
  days: number
}

type FormState = {
  scenarioName: string
  speciesKey: string
  season: string
  antCount: string
  temperature: string
  humidity: string
  rainfall: string
  predatorPressure: string
  terrainDifficulty: string
  foodAbundance: string
  fungusHealth: string
  diseaseSeverity: string
  stormSeverity: string
  heatwaveSeverity: string
  humanSeverity: string
  competitionSeverity: string
  days: string
}

const BASELINE_ATTA_COLOMBICA_AREA_M2_PER_DAY = 10.2

const SPECIES_DB: Record<string, Species> = {
  atta_colombica: {
    name: "Atta colombica",
    genus: "Atta",
    reference_workers: 2_000_000,
    harvest_area_m2_day_reference: BASELINE_ATTA_COLOMBICA_AREA_M2_PER_DAY,
    harvest_basis: "Observed field daily green-leaf harvest baseline",
    substrate_note: "Primarily tree leaves",
    scientific_note: "Reference species for the harvest baseline.",
    heat_tolerance: 0.82,
    rain_tolerance: 0.72,
    obstacle_handling: 0.8,
    disease_resistance: 0.74,
  },
  atta_cephalotes: {
    name: "Atta cephalotes",
    genus: "Atta",
    reference_workers: 5_000_000,
    harvest_area_m2_day_reference:
      BASELINE_ATTA_COLOMBICA_AREA_M2_PER_DAY * ((5_000_000 / 2_000_000) ** 0.93) * 0.98,
    harvest_basis: "Scaled from Atta colombica baseline using colony-size scaling",
    substrate_note: "Primarily tree leaves",
    scientific_note: "Large mature colonies can exceed five million workers.",
    heat_tolerance: 0.84,
    rain_tolerance: 0.68,
    obstacle_handling: 0.82,
    disease_resistance: 0.75,
  },
  acromyrmex_echinatior: {
    name: "Acromyrmex echinatior",
    genus: "Acromyrmex",
    reference_workers: 137_500,
    harvest_area_m2_day_reference:
      BASELINE_ATTA_COLOMBICA_AREA_M2_PER_DAY * ((137_500 / 2_000_000) ** 0.93) * 0.78,
    harvest_basis:
      "Scaled from Atta colombica baseline using colony-size scaling and Acromyrmex correction",
    substrate_note: "More herbaceous leaves and flowers than Atta",
    scientific_note: "Mean colony size reported around 137,500 workers.",
    heat_tolerance: 0.73,
    rain_tolerance: 0.79,
    obstacle_handling: 0.76,
    disease_resistance: 0.82,
  },
  acromyrmex_octospinosus: {
    name: "Acromyrmex octospinosus",
    genus: "Acromyrmex",
    reference_workers: 35_000,
    harvest_area_m2_day_reference:
      BASELINE_ATTA_COLOMBICA_AREA_M2_PER_DAY * ((35_000 / 2_000_000) ** 0.93) * 0.76,
    harvest_basis:
      "Scaled from Atta colombica baseline using colony-size scaling and Acromyrmex correction",
    substrate_note: "More herbaceous leaves and flowers than Atta",
    scientific_note: "Acromyrmex colonies are generally smaller than mature Atta colonies.",
    heat_tolerance: 0.71,
    rain_tolerance: 0.8,
    obstacle_handling: 0.75,
    disease_resistance: 0.83,
  },
}

const CLIMATE_PRESETS: Record<string, Preset> = {
  amazon_wet_forest: {
    label: "Amazon Wet Forest",
    temperature: 27,
    humidity: 88,
    rainfall: 22,
    predatorPressure: 0.35,
    terrainDifficulty: 0.3,
    foodAbundance: 0.95,
    fungusHealth: 0.92,
    season: "wet",
    stormSeverity: 0.25,
    heatwaveSeverity: 0.08,
    diseaseSeverity: 0.18,
    humanSeverity: 0.08,
    competitionSeverity: 0.12,
  },
  dry_tropical_forest: {
    label: "Dry Tropical Forest",
    temperature: 31,
    humidity: 58,
    rainfall: 4,
    predatorPressure: 0.2,
    terrainDifficulty: 0.35,
    foodAbundance: 0.7,
    fungusHealth: 0.75,
    season: "dry",
    stormSeverity: 0.05,
    heatwaveSeverity: 0.35,
    diseaseSeverity: 0.08,
    humanSeverity: 0.12,
    competitionSeverity: 0.1,
  },
  montane_forest: {
    label: "Montane Forest",
    temperature: 20,
    humidity: 80,
    rainfall: 14,
    predatorPressure: 0.18,
    terrainDifficulty: 0.55,
    foodAbundance: 0.72,
    fungusHealth: 0.84,
    season: "spring",
    stormSeverity: 0.18,
    heatwaveSeverity: 0.02,
    diseaseSeverity: 0.12,
    humanSeverity: 0.05,
    competitionSeverity: 0.08,
  },
  disturbed_farmland_edge: {
    label: "Disturbed Farmland Edge",
    temperature: 29,
    humidity: 66,
    rainfall: 8,
    predatorPressure: 0.1,
    terrainDifficulty: 0.25,
    foodAbundance: 0.86,
    fungusHealth: 0.68,
    season: "summer",
    stormSeverity: 0.08,
    heatwaveSeverity: 0.22,
    diseaseSeverity: 0.15,
    humanSeverity: 0.42,
    competitionSeverity: 0.14,
  },
  urban_garden_patch: {
    label: "Urban Garden Patch",
    temperature: 26,
    humidity: 62,
    rainfall: 6,
    predatorPressure: 0.08,
    terrainDifficulty: 0.18,
    foodAbundance: 0.8,
    fungusHealth: 0.7,
    season: "summer",
    stormSeverity: 0.06,
    heatwaveSeverity: 0.18,
    diseaseSeverity: 0.1,
    humanSeverity: 0.35,
    competitionSeverity: 0.1,
  },
}

const IMPACT_TEXTS: Record<number, string> = {
  1: "A single leaf-cutter ant has an almost invisible impact on the ecosystem, yet it still participates in the vast web of life.",
  10: "With ten leaf-cutter ants, the impact on the ecosystem begins to take on a faint but noticeable structure.",
  60: "At sixty ants, the colony begins to function as a coordinated system rather than a loose collection of individuals.",
  100: "With one hundred ants, the colony becomes a small but clearly visible ecological force.",
  500: "A colony of five hundred ants represents a transition into a more complex ecological role.",
  1000: "At one thousand ants, the colony operates as a powerful and coordinated biological system.",
  5000: "At five thousand ants, the colony becomes a dominant local ecosystem engineer.",
  10000: "With ten thousand ants, the colony’s impact expands beyond localized influence into a broader environmental footprint.",
  50000: "At fifty thousand ants, the colony becomes a powerful ecological force capable of reshaping significant portions of its environment.",
  125000: "A colony of one hundred twenty-five thousand ants operates as a large-scale ecosystem engineer with far-reaching effects.",
  250000: "At two hundred fifty thousand ants, the colony reaches a scale where its presence defines the local ecosystem.",
  500000: "With five hundred thousand ants, the colony becomes an immense ecological engine.",
  1000000: "At one million ants, the colony reaches a truly massive scale, functioning as a biome-level force within its environment.",
}

function clamp(value: number, low: number, high: number) {
  return Math.max(low, Math.min(high, value))
}

function nearestImpactSize(antCount: number) {
  const keys = Object.keys(IMPACT_TEXTS).map(Number)
  return keys.reduce((best, current) =>
    Math.abs(current - antCount) < Math.abs(best - antCount) ? current : best
  )
}

function seasonModifier(season: string) {
  const table: Record<string, number> = {
    spring: 1.04,
    summer: 1.0,
    autumn: 0.94,
    fall: 0.94,
    winter: 0.82,
    wet: 1.03,
    dry: 0.94,
  }
  return table[(season || "").toLowerCase().trim()] ?? 1.0
}

function temperatureModifier(tempC: number, species: Species) {
  const heatTolerance = species.heat_tolerance
  if (tempC >= 22 && tempC <= 28) return 1.0
  if (tempC < 22) return clamp(1.0 - (22 - tempC) * 0.018, 0.58, 1.0)
  const penalty = (tempC - 28) * (0.02 * (1.2 - heatTolerance))
  return clamp(1.0 - penalty, 0.45, 1.0)
}

function humidityModifier(humidity: number) {
  if (humidity >= 65 && humidity <= 90) return 1.0
  if (humidity < 65) return clamp(1.0 - (65 - humidity) * 0.004, 0.72, 1.0)
  return clamp(1.0 - (humidity - 90) * 0.003, 0.78, 1.0)
}

function rainfallModifier(rainfall: number, species: Species) {
  const rainTolerance = species.rain_tolerance
  if (rainfall <= 5) return 1.0
  if (rainfall <= 20) {
    const penalty = (rainfall - 5) * 0.009 * (1.1 - rainTolerance)
    return clamp(1.0 - penalty, 0.78, 1.0)
  }
  const penalty = 0.1 + (rainfall - 20) * 0.01 * (1.2 - rainTolerance)
  return clamp(1.0 - penalty, 0.38, 1.0)
}

function predatorModifier(predatorPressure: number) {
  return clamp(1.0 - predatorPressure * 0.28, 0.62, 1.0)
}

function terrainModifier(terrainDifficulty: number, species: Species) {
  const obstacleHandling = species.obstacle_handling
  const penalty = terrainDifficulty * (0.26 * (1.15 - obstacleHandling))
  return clamp(1.0 - penalty, 0.6, 1.0)
}

function foodAbundanceModifier(foodAbundance: number) {
  return clamp(0.55 + 0.55 * foodAbundance, 0.55, 1.1)
}

function fungusHealthModifier(fungusHealth: number) {
  return clamp(0.52 + 0.58 * fungusHealth, 0.52, 1.1)
}

function colonySizeScaling(antCount: number, species: Species) {
  return (Math.max(1, antCount) / species.reference_workers) ** 0.93
}

function problemPenalty(name: string, severity: number, species: Species) {
  const cleanSeverity = clamp(severity, 0, 1)
  const diseaseResistance = species.disease_resistance
  const rainTolerance = species.rain_tolerance
  const heatTolerance = species.heat_tolerance
  const cleanName = name.toLowerCase().trim()

  if (["disease", "fungal infection", "parasite"].includes(cleanName)) {
    return cleanSeverity * (0.24 * (1.1 - diseaseResistance))
  }
  if (["predators", "predator attack"].includes(cleanName)) {
    return cleanSeverity * 0.18
  }
  if (["flooding", "storm"].includes(cleanName)) {
    return cleanSeverity * (0.22 * (1.1 - rainTolerance))
  }
  if (["heatwave", "extreme heat"].includes(cleanName)) {
    return cleanSeverity * (0.25 * (1.1 - heatTolerance))
  }
  if (["rough terrain", "fallen branches", "obstacles"].includes(cleanName)) {
    return cleanSeverity * 0.16
  }
  if (["human disturbance", "pesticides", "human"].includes(cleanName)) {
    return cleanSeverity * 0.26
  }
  if (["competition"].includes(cleanName)) {
    return cleanSeverity * 0.14
  }
  return cleanSeverity * 0.15
}

function problemModifier(problemMap: Record<string, number>, species: Species) {
  let modifier = 1.0
  for (const [name, severity] of Object.entries(problemMap)) {
    modifier *= 1.0 - problemPenalty(name, severity, species)
  }
  return clamp(modifier, 0.25, 1.0)
}

function simulateLeafGathering(payload: Payload) {
  const antCount = Number(payload.antCount)
  const speciesKey = String(payload.speciesKey || "atta_colombica")
  if (antCount <= 0) throw new Error("antCount must be greater than 0")
  if (!SPECIES_DB[speciesKey]) throw new Error("Unknown speciesKey")

  const species = SPECIES_DB[speciesKey]
  const problems = {
    disease: Number(payload.diseaseSeverity || 0),
    storm: Number(payload.stormSeverity || 0),
    heatwave: Number(payload.heatwaveSeverity || 0),
    human: Number(payload.humanSeverity || 0),
    competition: Number(payload.competitionSeverity || 0),
  }

  const modifiers = {
    season: seasonModifier(payload.season || "summer"),
    temperature: temperatureModifier(Number(payload.temperature || 27), species),
    humidity: humidityModifier(Number(payload.humidity || 78)),
    rainfall: rainfallModifier(Number(payload.rainfall || 12), species),
    predators: predatorModifier(Number(payload.predatorPressure || 0.3)),
    terrain: terrainModifier(Number(payload.terrainDifficulty || 0.4), species),
    food_abundance: foodAbundanceModifier(Number(payload.foodAbundance || 0.85)),
    fungus_health: fungusHealthModifier(Number(payload.fungusHealth || 0.9)),
    problems: problemModifier(problems, species),
  }

  let environmentModifier = 1.0
  Object.values(modifiers).forEach((value) => {
    environmentModifier *= value
  })
  environmentModifier = clamp(environmentModifier, 0.08, 2.25)

  const colonyScaling = colonySizeScaling(antCount, species)
  const estimatedLeafAreaM2PerDay =
    species.harvest_area_m2_day_reference * colonyScaling * environmentModifier
  const matched = nearestImpactSize(antCount)

  return {
    speciesKey,
    species: species.name,
    genus: species.genus,
    antCount,
    referenceWorkers: species.reference_workers,
    harvestBasis: species.harvest_basis,
    scientificNote: species.scientific_note,
    substrateNote: species.substrate_note,
    colonyScaling: Number(colonyScaling.toFixed(4)),
    environmentModifier: Number(environmentModifier.toFixed(4)),
    estimatedLeafAreaM2PerDay: Number(estimatedLeafAreaM2PerDay.toFixed(3)),
    estimatedLeafAreaCm2PerDay: Math.round(estimatedLeafAreaM2PerDay * 10000),
    breakdown: Object.fromEntries(
      Object.entries(modifiers).map(([k, v]) => [k, Number(v.toFixed(4))])
    ),
    impactClosestCount: matched,
    impactNarrative: IMPACT_TEXTS[matched],
    inputs: payload,
  }
}

function simulateOverTime(payload: Payload, days: number) {
  const totalDays = Math.max(1, Math.min(days, 365))
  const results = [] as Array<{
    date: string
    leaf_area_m2_day: number
    temperature_c: number
    rainfall_mm: number
  }>

  for (let i = 0; i < totalDays; i++) {
    const varied = { ...payload }
    const season = String(payload.season || "summer").toLowerCase().trim()
    let tempShift = Math.sin(i / 4) * 1.2
    let rainShift = Math.max(0, Math.cos(i / 3.2) * 2.4)
    const foodShift = Math.sin(i / 8) * 0.04
    const fungusShift = Math.cos(i / 10) * 0.03

    if (season === "winter") tempShift -= 2.2
    else if (season === "summer") tempShift += 1.2
    else if (season === "wet") rainShift += 3.5
    else if (season === "dry") rainShift = Math.max(0, rainShift - 1.3)

    varied.temperature = Number((Number(payload.temperature || 27) + tempShift).toFixed(2))
    varied.rainfall = Number(Math.max(0, Number(payload.rainfall || 12) + rainShift).toFixed(2))
    varied.foodAbundance = Number(clamp(Number(payload.foodAbundance || 0.85) + foodShift, 0, 1).toFixed(3))
    varied.fungusHealth = Number(clamp(Number(payload.fungusHealth || 0.9) + fungusShift, 0, 1).toFixed(3))

    const sim = simulateLeafGathering(varied)
    const date = new Date()
    date.setDate(date.getDate() + i)

    results.push({
      date: date.toISOString().slice(0, 10),
      leaf_area_m2_day: sim.estimatedLeafAreaM2PerDay,
      temperature_c: varied.temperature,
      rainfall_mm: varied.rainfall,
    })
  }

  return results
}

function TextInput(props: {
  label: string
  value: string
  placeholder?: string
  onChange: (value: string) => void
}) {
  return (
    <label style={{ display: "grid", gap: 6, minWidth: 0 }}>
      <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>{props.label}</span>
      <input
        value={props.value}
        placeholder={props.placeholder}
        onChange={(e) => props.onChange(e.target.value)}
        style={inputStyle}
      />
    </label>
  )
}

function NumberInput(props: {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (value: number) => void
}) {
  return (
    <label style={{ display: "grid", gap: 6, minWidth: 0 }}>
      <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>{props.label}</span>
      <input
        type="number"
        value={props.value}
        min={props.min}
        max={props.max}
        step={props.step}
        onChange={(e) => props.onChange(Number(e.target.value))}
        style={inputStyle}
      />
    </label>
  )
}

const inputStyle: React.CSSProperties = {
  background: "#111",
  color: "#f5f5f5",
  border: "1px solid rgba(0,199,255,.4)",
  borderRadius: 8,
  padding: "8px 12px",
  fontFamily: '"Courier New", monospace',
  fontSize: 14,
}

const cardStyle: React.CSSProperties = {
  background: "rgba(0,20,40,.85)",
  border: "1px solid rgba(0,199,255,.3)",
  borderRadius: 12,
  padding: 16,
}

export default function LeafcutterFramerSimulator() {
  const [form, setForm] = React.useState<Payload>({
    scenarioName: "Field Scenario 1",
    speciesKey: "atta_colombica",
    antCount: 2_000_000,
    season: "summer",
    temperature: 27,
    humidity: 78,
    rainfall: 12,
    predatorPressure: 0.3,
    terrainDifficulty: 0.4,
    foodAbundance: 0.85,
    fungusHealth: 0.9,
    diseaseSeverity: 0.1,
    stormSeverity: 0,
    heatwaveSeverity: 0,
    humanSeverity: 0,
    competitionSeverity: 0,
    days: 30,
  })

  const result = React.useMemo(() => simulateLeafGathering(form), [form])
  const series = React.useMemo(() => simulateOverTime(form, form.days), [form])

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        background: "#000",
        color: "#f5f5f5",
        padding: 20,
        fontFamily: '"Courier New", monospace',
      }}
    >
      <div
        style={{
          background: "#03c",
          color: "#ffe100",
          border: "3px solid #ffe100",
          padding: 16,
          marginBottom: 16,
          textTransform: "uppercase",
          fontWeight: 700,
          fontSize: 44,
        }}
      >
        Leafcutter Ecosystem Simulator
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 16 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <div style={cardStyle}>
            <div style={{ color: "#ffe100", marginBottom: 12, fontWeight: 700, textTransform: "uppercase" }}>
              Run Calculator
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>Scenario Name</span>
                <input
                  value={form.scenarioName}
                  onChange={(e) => setForm({ ...form, scenarioName: e.target.value })}
                  style={inputStyle}
                />
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>Climate Preset</span>
                <select
                  value=""
                  onChange={(e) => {
                    const key = e.target.value
                    if (!key) return
                    const p = CLIMATE_PRESETS[key]
                    setForm({ ...form, ...p, scenarioName: p.label })
                  }}
                  style={inputStyle}
                >
                  <option value="">Custom</option>
                  {Object.entries(CLIMATE_PRESETS).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.label}
                    </option>
                  ))}
                </select>
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>Leafcutter Species</span>
                <select
                  value={form.speciesKey}
                  onChange={(e) => setForm({ ...form, speciesKey: e.target.value })}
                  style={inputStyle}
                >
                  {Object.entries(SPECIES_DB).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.name}
                    </option>
                  ))}
                </select>
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span style={{ color: "#7ae4ff", fontSize: 14, textTransform: "uppercase" }}>Season</span>
                <select
                  value={form.season}
                  onChange={(e) => setForm({ ...form, season: e.target.value })}
                  style={inputStyle}
                >
                  {[
                    "spring",
                    "summer",
                    "autumn",
                    "winter",
                    "wet",
                    "dry",
                  ].map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </label>

              <NumberInput label="Colony Size (workers)" value={form.antCount} min={1} step={1} onChange={(v) => setForm({ ...form, antCount: v })} />
              <NumberInput label="Temperature (°C)" value={form.temperature} step={0.1} onChange={(v) => setForm({ ...form, temperature: v })} />
              <NumberInput label="Humidity (%)" value={form.humidity} min={0} max={100} step={0.1} onChange={(v) => setForm({ ...form, humidity: v })} />
              <NumberInput label="Rainfall (mm/day)" value={form.rainfall} min={0} step={0.1} onChange={(v) => setForm({ ...form, rainfall: v })} />
              <NumberInput label="Predator Pressure (0–1)" value={form.predatorPressure} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, predatorPressure: v })} />
              <NumberInput label="Terrain Difficulty (0–1)" value={form.terrainDifficulty} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, terrainDifficulty: v })} />
              <NumberInput label="Food Abundance (0–1)" value={form.foodAbundance} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, foodAbundance: v })} />
              <NumberInput label="Fungus Health (0–1)" value={form.fungusHealth} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, fungusHealth: v })} />
              <NumberInput label="Disease Severity (0–1)" value={form.diseaseSeverity} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, diseaseSeverity: v })} />
              <NumberInput label="Storm Severity (0–1)" value={form.stormSeverity} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, stormSeverity: v })} />
              <NumberInput label="Heatwave Severity (0–1)" value={form.heatwaveSeverity} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, heatwaveSeverity: v })} />
              <NumberInput label="Human Disturbance (0–1)" value={form.humanSeverity} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, humanSeverity: v })} />
              <NumberInput label="Competition Severity (0–1)" value={form.competitionSeverity} min={0} max={1} step={0.01} onChange={(v) => setForm({ ...form, competitionSeverity: v })} />
              <NumberInput label="Time-Series Days" value={form.days} min={1} max={365} step={1} onChange={(v) => setForm({ ...form, days: v })} />
            </div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#ffe100", marginBottom: 12, fontWeight: 700, textTransform: "uppercase" }}>
              Results
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
              {[
                ["Scenario", result.inputs.scenarioName],
                ["Species", result.species],
                ["Colony Size", `${result.antCount.toLocaleString()} workers`],
                ["Reference Colony", `${result.referenceWorkers.toLocaleString()} workers`],
                ["Leaf Harvest", `${result.estimatedLeafAreaM2PerDay.toFixed(3)} m²/day`],
                ["Leaf Harvest", `${result.estimatedLeafAreaCm2PerDay.toLocaleString()} cm²/day`],
                ["Environment Modifier", `${result.environmentModifier} unitless`],
                ["Colony Scaling", `${result.colonyScaling} unitless`],
              ].map(([label, value]) => (
                <div key={String(label) + String(value)} style={{ border: "2px solid #ffe100", background: "#00134d", padding: 12, borderRadius: 12 }}>
                  <div style={{ color: "#00c7ff", fontSize: 14, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ border: "2px solid #ff38a5", background: "rgba(255,56,165,.08)", padding: 12, marginTop: 14, borderRadius: 12 }}>
              <div><strong>Harvest basis:</strong> {result.harvestBasis}</div>
              <div style={{ marginTop: 6 }}><strong>Substrate note:</strong> {result.substrateNote}</div>
              <div style={{ marginTop: 6 }}><strong>Scientific note:</strong> {result.scientificNote}</div>
            </div>

            <div style={{ border: "2px solid #00ff87", background: "rgba(0,255,135,.07)", padding: 12, marginTop: 14, borderRadius: 12 }}>
              <div style={{ color: "#00ff87", textTransform: "uppercase", fontSize: 14, marginBottom: 8 }}>
                Closest ecological narrative: {result.impactClosestCount.toLocaleString()} ants
              </div>
              <div>{result.impactNarrative}</div>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gap: 16 }}>
          <div style={cardStyle}>
            <div style={{ color: "#ffe100", marginBottom: 12, fontWeight: 700, textTransform: "uppercase" }}>
              Modifier Breakdown
            </div>
            <div style={{ display: "grid", gap: 8 }}>
              {Object.entries(result.breakdown).map(([key, value]) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", gap: 12, borderBottom: "1px solid rgba(0,199,255,.25)", paddingBottom: 6 }}>
                  <span style={{ textTransform: "capitalize" }}>{key.replaceAll("_", " ")}</span>
                  <span>{Number(value).toFixed(4)}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#ffe100", marginBottom: 12, fontWeight: 700, textTransform: "uppercase" }}>
              Harvest Through Time
            </div>
            <div style={{ display: "grid", gap: 8, maxHeight: 420, overflow: "auto" }}>
              {series.map((row) => (
                <div key={row.date} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, fontSize: 14, borderBottom: "1px solid rgba(0,199,255,.25)", paddingBottom: 6 }}>
                  <span>{row.date}</span>
                  <span>{row.leaf_area_m2_day.toFixed(3)} m²/day</span>
                  <span>{row.temperature_c.toFixed(1)}°C / {row.rainfall_mm.toFixed(1)} mm</span>
                </div>
              ))}
            </div>
          </div>

          <div style={cardStyle}>
            <div style={{ color: "#ffe100", marginBottom: 12, fontWeight: 700, textTransform: "uppercase" }}>
              Species Reference
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              {Object.values(SPECIES_DB).map((species) => (
                <div key={species.name} style={{ border: "1px solid rgba(0,199,255,.3)", padding: 12, borderRadius: 12 }}>
                  <div style={{ fontWeight: 700 }}>{species.name}</div>
                  <div style={{ fontSize: 14, color: "#7ae4ff", marginTop: 4 }}>{species.genus}</div>
                  <div style={{ fontSize: 14, marginTop: 8 }}>{species.reference_workers.toLocaleString()} reference workers</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>{species.substrate_note}</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>{species.scientific_note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

