# Espresso Machine Anatomy

The largest interactive infographic in this portfolio — a full cutaway, exploded, and flow-diagram explorer of a semi-automatic espresso machine with 15 components, brew simulation, and analytics deck.

## Features

### Three machine views
- **Cutaway** — SVG side-view with 15 clickable components
- **Exploded** — grid of all parts with icons
- **Water Flow** — animated schematic of water path

### Brew simulator
- Live pressure & temperature gauges
- 5-phase brew cycle (idle → heat → pre-infusion → extraction → finish)
- Animated water drops during extraction
- Extraction progress slider

### 6-tab inspector
- Overview, Specs, Science, Care, Debug, History

### Analytics deck (6 panels)
- Live extraction profile chart
- Component heat map
- Water journey steps
- Machine type comparison matrix
- Anatomy layer stack with temperatures
- Shot variable sliders (dose, yield, time)

### Also includes
- 15-component guided tour
- Steam particle background
- Maintenance schedule & troubleshooting guide
- Espresso history timeline

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Interaction

1. Click parts on the cutaway or use the component index
2. Run **Brew Cycle** to animate pressure, temperature, and water flow
3. Switch to **Exploded** or **Water Flow** views
4. Explore tabs for specs, science, maintenance, and debugging
5. Adjust shot variables in the analytics deck
