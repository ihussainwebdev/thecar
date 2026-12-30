# AI Handoff & Architecture Guide — BMW M4 GT3 EVO Sunset Highway (`frontend/`)

> **Purpose of this file:** Give any future AI assistant or developer complete context of this project so you never have to re-explain the visual direction, physics, audio, optimizations, or build rules from scratch.

---

## 1. Project Summary & Visual Target
A standalone **Three.js + TypeScript + Vite** 3D coastal highway driving game featuring a **BMW M4 GT3 EVO** at golden-hour sunset, built to match **Forza Horizon / Forza Motorsport** realism and run smoothly on **desktop, low-end PCs, and mobile** (both localhost and GitHub Pages).

### Locked Visual Style (Do Not Regress)
- **Atmosphere & Sky (`src/world/skyAndLights.ts`)**: Golden-hour sunset sky cubemap with crisp sun orb on the left (controlled exposure—never blown-out white glare), soft clouds, and snow-capped alpine mountains on the right horizon.
- **Wet Coastal Road (`src/world/environment.ts`, `src/world/textures.ts`)**: Dark rain-slick asphalt with live curved `Reflector` reflections, warm golden sun-side sheen without washed-out glare, cool dark-slate right lane, cat's-eye studs, and edge contact shadows.
- **Left Ocean & Right Coast (`src/world/environment.ts`, `src/world/highwayAssets.ts`)**:
  - Left side: Animated golden-hour ocean shader with calm directional swells, sun glitter column, and shoreline foam.
  - Right side: Continuous snowy/rocky `RightCoastTerrain` mesh flush under the right curb so **zero water gap or floating rock/tree edges** appear on the coastal highway (right bay water only appears when elevated on the bridge).
  - Coastal pines have a subtle `#3a572c` olive-green tint + warm sunset bounce so they show depth instead of pure black silhouettes.
- **BMW M4 GT3 EVO (`src/standalone.ts`, `src/world/taillightFx.ts`, `src/world/tyreSprayFx.ts`)**:
  - Satin-carbon & dark matte-graphite clearcoat PBR finish (no cartoonish/toy-plastic chrome look).
  - **Taillights**: Both the **center red LED rain-light** AND the **curved left/right red LED brake strips** (`Object_112`) glow sharply with emissive bloom behind a clear outer lens (`Object_1159`), intensifying on brake/handbrake. Front headlights (`Object_844`) stay crisp white.
  - **Wet-Road Spray**: Translucent white-grey mist/spray trails behind both rear tyres (`tyreSprayFx.ts`).

---

## 2. Folder & Source Architecture

### Standalone Deployable Folder (`frontend/`)
This folder is self-contained and ready for **GitHub Pages** or any static HTTP server (`base: './'`):
```text
frontend/
├── index.html          # Built entry HTML (moved from frontend/frontend.html)
├── AI_README.md        # This handoff file
├── assets/
│   ├── frontend-*.css  # Compiled HUD & layout CSS
│   └── game-*.js       # Minified production bundle compiled from src/standalone.ts
├── models/             # 5 required GLB 3D models (~36 MB total)
│   ├── bmw.glb
│   ├── coastal_rock_ledge.glb
│   ├── highway_gantry_truss.glb
│   ├── pine_tree_cluster.glb
│   └── weathered_guardrail_segment.glb
└── audio/              # 8 required MP3 audio assets (~453 KB total)
    ├── idle.mp3
    ├── high.mp3
    ├── flutter.mp3
    ├── rev_burst.mp3
    ├── pop1.mp3
    ├── pop2.mp3
    ├── pop3.mp3
    └── pop4.mp3
```

> **Note for AIs working on this repo:** Never hand-edit the minified `frontend/assets/game-*.js`. Make all code edits in `src/`, then rebuild into `frontend/` using the exact command in Section 3.

### Source Code Map (`src/`)
| File | Responsibility |
| --- | --- |
| `src/standalone.ts` | Main `StandaloneHighwayGame` class: WebGL setup, DPR governor, BMW GLB loading & static mesh batching, 6-speed gearbox, authentic front-axle drift physics, cameras, 3-tier no-Game-Over crash controller, render loop. |
| `src/types.ts` | World constants (`CHUNK_LEN = 200`, `LANES`, `SUN_DIR_*`), camera presets, accurate `isMobile` (excludes touchscreen Windows/Chromebook laptops), `isSoftwareGl`, and `isLowEndGpu` detection. |
| `src/utils/noiseAndBend.ts` | World S-curve bend & elevation math (`applyHighwayBend` vertex shader hook used across road, sky/world, GLBs, car, traffic, FX) + streaming zone schedule (`causeway`, `underpass`, `bridge`, `overpass`). |
| `src/world/skyAndLights.ts` | Procedural sunset sky + snow-capped mountains cubemap (`768px` mobile / `1024px` desktop) + PMREM `envMap` + directional sun (`1024px` mobile/low-PC, `2048px` desktop) + hemisphere/fill lights + subtle sun flare. |
| `src/world/environment.ts` | Wet reflective asphalt + `Reflector`, optimized Ocean & `RightCoastTerrain` shaders, retaining walls, 3 overhead gantry signs (`DOWNTOWN CITY CENTER`, `AIRPORT NORTH HWY`, `EAST BOULEVARD`), streetlamps, and GTA-style streaming zone pools. |
| `src/world/highwayAssets.ts` | Loads the 4 Blender highway GLBs once, deduplicates shared steel/concrete PNG textures (`sharedTexCache`), caps huge `2048px` rock textures to `1024px` on mobile/low-PC, builds instanced guardrails (`segLen = 8.0`), gantries, rocks, and olive-tinted pines (`castShadow: false`). |
| `src/world/zoneChunks.ts` | Lazy-built streaming chunks for concrete underpass tunnels, cable-stayed bridges, and overpasses. |
| `src/world/textures.ts` | Procedural canvas textures for road asphalt/normals/roughness/wetness, highway signs, traffic plates/lights, skid tread, soft shadows, and glow/smoke sprites. |
| `src/world/traffic.ts` | 10-car streaming highway traffic (sedan, SUV, coupe, box truck), convoy pacing, static mesh merging, 2-draw-call vertex-colored wheels, and glossy `MeshStandardMaterial`. |
| `src/world/taillightFx.ts` | Optical red LED bloom overlays aligned to BMW rear curved strips + center rain-light. |
| `src/world/tyreSprayFx.ts` | Translucent wet-road rear tyre water mist particle system. |
| `src/world/exhaustFx.ts` | Backfire exhaust flame & smoke bursts synchronized with `EngineSound.onPop`. |
| `src/world/crashFx.ts` | Impact sparks and wall-scrape particle effects. |
| `src/audio/engineSound.ts` | Web Audio API multi-layer engine (idle/high/flutter/rev_burst), rapid 6-shot `pop4` crackle bursts, instant 0ms horn, tire screech, traffic whoosh, crash impacts, and tunnel convolution reverb (gated off outside tunnels). |
| `src/hud/hud.ts` | Minimal Forza-style HUD: offscreen-cached speedometer/RPM/gear dial, throttled round minimap, mute/volume toggle, crash flash, landmark/near-miss toast, and mobile-only touch buttons. |
| `src/frontend.css` | Fullscreen canvas, HUD, loader, and responsive mobile controls styling. |

---

## 3. Critical Build & Deploy Rules
1. **Must run over HTTP** (`localhost` or GitHub Pages); browsers block ES modules and GLBs on `file://`.
2. **Standalone build config:** `vite.frontend.config.ts` (`base: './'`, `outDir: 'frontend'`, `emptyOutDir: true`).
3. **WARNING (`emptyOutDir: true`):** Running Vite build wipes `frontend/`! Always back up `frontend/AI_README.md` (or copy it back) and copy **all 5 `.glb` models** and **all 8 `.mp3` audio files** into `frontend/` after every build:

```bash
cp frontend/AI_README.md /tmp/AI_README.md.bak 2>/dev/null || true
npx vite build --config vite.frontend.config.ts
mv frontend/frontend.html frontend/index.html
mkdir -p frontend/models frontend/audio
cp public/models/*.glb frontend/models/
cp public/audio/*.mp3 frontend/audio/
cp /tmp/AI_README.md.bak frontend/AI_README.md 2>/dev/null || true
npm run lint
node --check frontend/assets/game-*.js
```

---

## 4. Gameplay, Controls & HUD Rules
- **Keyboard Controls:**
  - `W` / `ArrowUp`: Accelerate (6-speed GT3 torque curve, top speed ~374 km/h)
  - `S` / `ArrowDown`: Brake (brief stop pause before engaging Reverse)
  - `A` / `D` or `ArrowLeft` / `ArrowRight`: Steer
  - `Space`: Handbrake drift
  - `H`: Horn (instant response, zero lag)
  - `C`: Toggle camera (`Chase` ↔ `Cockpit` with rotating Fanatec steering wheel & hidden glass/roll-cage obstructions)
  - `M`: Mute/unmute audio
  - Mouse drag: Orbit camera | Scroll wheel: Zoom | Double-click: Reset camera
- **Drift Physics (`src/standalone.ts`)**:
  - Uses a **front-axle pivot** (`pivotOffset = lerp(0.15, 1.32, slide)`) so when holding `Space` + Left/Right, the front wheels stay planted while the **entire rear end swings out wide**, complete with counter-steering front wheels, steering-wheel counter-steer, tire smoke, and skid marks.
- **No Game Over Crash System**:
  - 3-tier collision response (scrape → spin wobble → cinematic hit-stop + slow-mo recovery with temporary ghost immunity) so driving never gets stuck or ends abruptly.
- **Strict HUD Rules**:
  - **DO NOT add a km/distance counter or road-distance icon on screen** (explicitly removed by the user).
  - Keep HUD ultra-clean: speedometer/gear dial, minimap, mute/volume button, and brief toast messages only.

---

## 5. Performance & Quality Guarantees (Mobile + Low-End PC)
The user has an explicit non-negotiable requirement: **never let graphics become blurry/low on mobile or low-end PCs, while keeping 60 FPS smooth with zero stutter on turns, drifting, or horn.**

Implemented optimizations to preserve:
1. **No Blurry Resolution Drop**:
   - `minDpr = 1.0` on all real GPUs (never drops below native 1.0× sharpness; mobile caps at `1.5`, low-end PC `1.15–1.35`, discrete GPU `1.35–1.75`).
   - `2.5s` FPS governor warmup grace period after load so boot compilation never falsely lowers DPR.
   - `isMobile` checks mobile UA or `(pointer:coarse) && !(pointer:fine)` so touchscreen Windows/Chromebook laptops are NOT misclassified as phones.
2. **Crisp Low-Cost Visuals on Mobile & Low-End PCs**:
   - Sky cubemap: `768px` on mobile / `1024px` desktop (baked once at startup, 0 ms per frame).
   - Shadows: `1024px` `PCFShadowMap` on mobile/low-PC (`2048px` `PCFSoftShadowMap` on desktop) tightly fitted to the car, updated at **half-rate** (every 2nd moving/steering frame) on mobile & low-end PCs.
   - Road `Reflector`: `multisample: 0` (eliminates WebGL2 MSAA FBO stall), `0.46×` mobile / `0.48×` low-PC / `0.54×` desktop, frame-skip `2` desktop / `3` mobile, skipping ocean, particles, heavy rock/pine scenery, and far guardrails (`z < -150`).
3. **Draw Call, Triangle, VRAM & Shader Reductions**:
   - **BMW batching**: Static non-moving sub-meshes merged by shared material (`~288 → ~24` draw calls; skips mirrored negative-determinant meshes).
   - **Traffic wheels**: Merged from 6 meshes/wheel → **2 vertex-colored meshes/wheel** (`264 → 88` draw calls), using glossy `MeshStandardMaterial` instead of clearcoat `MeshPhysicalMaterial`.
   - **Guardrails & Scenery**: Guardrail span doubled (`segLen = 8.0`, halving guardrail triangles), `Pine_Ground_Patch` skipped, pines `castShadow = false`, far causeway guardrails & scenery distance-culled in horizon fog.
   - **VRAM savings**: Shared galvanized steel & concrete textures deduplicated across guardrail & gantry GLBs; `2048px` rock textures downscaled to `1024px` on mobile/low-PC.
   - **Fast Shaders**: Analytic swell derivatives + 1 noise tap in Ocean shader (~65% less ALU); 4-tap `RightCoastTerrain` shader (down from 10 noise taps).
   - **Zero Runtime Stutter**: Hidden particle pools pre-warmed during `renderer.compile()`, `e.repeat` guarded on `keydown`, speedometer static dial cached on offscreen canvas, minimap throttled to every 4th dirty frame, audio tunnel convolver bypassed when outside tunnels, and Web Audio params updated at 30 Hz.

---

## 6. Working Style Notes for Future AIs
- User typically chats in **Hinglish** (Hindi written in Roman script + English technical words) and prefers **short, plain-language replies (2–3 sentences)** without code dumps.
- Always verify changes with `npm run lint` (`tsc --noEmit`), full `frontend/` Vite build + asset copy, and `node --check frontend/assets/game-*.js`.
- Remind the user to push the rebuilt `frontend/` folder to GitHub whenever `frontend/` changes.
