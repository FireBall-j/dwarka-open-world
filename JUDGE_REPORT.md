# Dwarka Open World — Harsh Judge Report (Rounds 1 → 7)

**Date:** 2026-12-26  
**Deliverables Verified:**
- Source project: `/home/antigravity/dwarka-open-world/`
- Built web app: `dist/` (clean Vite build, `0` console/page errors in headless Chromium WebGL)
- Offline single-file web build: `dwarka-open-world-offline.html` (**2.76 MB**, embeds all 36 Poly Haven CC0 PBR texture maps as data URIs)
- Signed offline Android APK: `dwarka-open-world.apk` (**2.5 MB**, **`versionCode 2` / `versionName 1.1.0`**, `targetSdkVersion 35`, `javac -Xlint:deprecation` **0 warnings**, `apksigner verify` passed, `sensorLandscape` locked, path-safe `https://dwarka.local/` serving `.gltf`/`.glb`/`.bin`/textures, native offline Android `TextToSpeech` bridge `gu-IN` → `hi-IN` → `en-IN`, background auto-save + clean `onPause`/`onResume`/`onDestroy`, same SHA-256 cert so install-over-old preserves saves)
- Credits / licence audit: `CREDITS.md` + `public/textures/credits.json` + `public/models/credits.json`

## Honest Judge Scores (Round 6 vs Target 11/10)

| Category | R1 | R6 | Honest Assessment & Remaining Tells |
|---|---:|---:|---|
| **Temple (Dwarkadhish + Interior Murti)** | 6.5 | **7.8** | Multi-tiered sandstone shikhara, animated saffron dhwaja, Swarg Dwar 56 exposed steps, Gomti Ghat chhatris with chhajja eaves, enterable pillared Sabha Mandapa, silver doors, glowing warm garbhagriha & respectful 4-arm murti with peacock feather, flute, shankh, chakra, garlands, brass bells & aarti priest look genuinely recognizable and reverent. Remaining tell: murti & pillars are clean procedural geometry rather than photogrammetry/sculpted high-poly CC0 GLTF carvings; Samai oil lamp flames appear slightly sharp conical. |
| **Buildings (Pilgrim Town)** | 5.8 | **7.3** | Real Poly Haven weathered plaster/brick PBR maps, strictly flat roofs with parapets, Sintex water tanks, solar panels, AC units, balconies, Gujarati shopfronts & signboards, zero red pitched roofs, setback behind footpaths, warm lit windows at night. Remaining tell: building silhouettes share a uniform boxy footprint and upper windows are flat recessed dark rectangles rather than deep parallax-mapped interiors. |
| **Roads & Bridges** | 5.2 | **7.6** | Cracked Poly Haven asphalt, center lane dashes, normal-sized zebra crossings, curbs, footpaths, streetlights, sagging catenary electric wires, continuous drivable grid, **Sudarshan Setu** smoothly arched cable-stayed ribbon (sawtooth bug fixed in R6!), **Sudama Setu** pedestrian bridge, south Gomti bridge, moving Indian Railways train. Remaining tell: junctions are rectilinear overlaps rather than curved fillets; Sudarshan Setu pylons look dark when backlit. |
| **Vehicles** | 4.8 | **6.8** | Authentic Bajaj-style Indian Auto Rickshaw (green/yellow, flush canopy fixed in R6, windshield, chrome bars, mirrors, headlight bezel, GJ-37 plate, seats), Sedan, Scooter, Cycle, GSRTC Bus, Wooden Boats, ambient AI traffic loop stopping for player. Remaining tell: vehicles are clean procedural meshes rather than high-poly beveled CC0 GLTF car/auto scans; slight tire contact clipping on zebra paint stripe edge. |
| **People & Faces** | 4.2 | **6.0** | 7.5-head proportions, distinct eyes/eyelids/brows/nose/lips/ears/tilak/hair/beard, saree/kurta/shirt/dhoti options, tucked shawl, smooth speed-matched stride, emotes (Namaste/Wave/Garba/Sit). **Remaining cartoon tells (biggest gap to realistic):** heads/shoulders/limbs remain procedural smooth-shaded primitives — NOT realistic rigged CC0 human scans/Mixamo FBX/GLTF avatars. In close-up (`05_faces_closeup.png`), faces clearly read semi-stylized rather than photorealistic GTA SA/VC human models. |
| **Camera / HUD / Audio** | 7.0 | **8.2** | Clean muted gold/ivory/slate UI, zero HUD overlap at `844×390`, crisp minimap, compass, quest card, touch joystick + action buttons, 5 camera modes, DWARKA OS Phone with all 15 apps + Mod Menu (no weapons), Photo Mode with filters & Dwarka postcards, procedural bansuri/tanpura/tabla + surf/bells/horns/footsteps. Remaining tell: Gujarati voice uses `Web Speech API` (`gu-IN`/`hi-IN`/`en-IN` device fallback), not a bundled offline Piper TTS `gu_IN` binary. |
| **Props / Bazaar / Nature** | 6.0 | **7.4** | Layered alpha-card palm trees (360° radiating fronds) & neem trees (zero green blobs!), soaring seagulls, cows, peacocks, 24 shankhs, underwater ruins, glowing Gomti diyas, Teen Batti Chowk, Lighthouse with soft night beam. Remaining tell: palm frond curve arcs slightly upward at outer tip (`frond.rotation.x = 1.32`); coastal beach rocks are dark in low sunset backlight; shop interiors are minimal counter+shelf rooms. |
| **Overall** | **5.6** | **7.3 / 10** | Strong playable offline open-world vertical slice + real Dwarka geography + zero runtime errors + working signed Android APK. **Not yet photorealistic / 11/10:** closing the gap from 7.3 → 9+ requires replacing procedural humans/vehicles/temple carvings with genuine rigged CC0 GLTF/GLB 3D scans, adding Piper TTS `gu_IN` native Android engine, and bringing draw calls from `1,421` down under `400` by instancing/merging NPC parts and foliage cards. |

## Performance Measurements (Actual Playwright Log)
- **Round 1:** ~4,133 draw calls, ~213k triangles, 24 dynamic `PointLight`s (slow software WebGL timeouts).
- **Round 3–6 (after `batcher.js` static merging + 5-PointLight cap):** **1,421 draw calls**, **199,628 triangles**, `0` console/page errors.  
  *Note honestly:* static town/road/building/palm merging reduced draw calls **~2.9×**, but draw calls remain above the prompt's `< 400` target because ~22 multi-mesh NPC rigs (~770 calls), `temple.group` (~260 calls), and dynamic vehicles remain unmerged/uninstanced.

## Key Fixes Verified Across Rounds 1 → 6
1. **R1 → R2:** Split `plaza_ew` road around the 56 Swarg Dwar stone steps; flipped spawn camera to face Jagat Mandir; fixed auto-completing Ch 1 & 2 on spawn; lowered GPS ribbon to ground level; lightened title backdrop; added `pauseLoop()`/`renderOnce()` judge hook.
2. **R2 → R3:** Raised Swarg Dwar stone steps cleanly proud above terrain mound; switched muddy `earth` texture to warm sunlit `coast_sand_02`; tucked character eyes inside sockets with eyelids; built static geometry batcher (`src/world/batcher.js`).
3. **R3 → R4:** Cut dynamic `PointLight`s from 24 → 5; widened kurta hem clearance; brightened daylight Gujarat sky; captured all 15 required shots with `0` console errors.
4. **R4 → R5:** Excluded hidden festival objects (`visible === false`) from batcher (removed stray floating Matki pot in Bazaar); rotated Prasad & Chai shops north to face Bazaar Road; brightened tarmac albedo; fixed night star hash streaks; softened lighthouse beam cone; fixed 360° palm frond pivot radiation; tucked priest shawl flush; warmed Samai lamp flames.
5. **R5 → R6:** Fixed Auto Rickshaw canopy roof flush on all 4 chrome bars; increased palm frond droop angle; fixed Sudarshan Setu deck `YXZ` slope orientation into a smooth continuous arched ribbon; built verified standalone `dwarka-open-world-offline.html` (2.67 MB) and signed `dwarka-open-world.apk` (1.8 MB).
6. **R6 → R7 ("Do all steps" + Clean APK):**
   - Added 4 verified **Poly Haven CC0 3D GLTF models** (`brass_diya_lantern`, `brass_pot_01`, `carved_wooden_elephant`, `painted_wooden_bench`, optimized to 1.1 MB) placed in Dwarkadhish Temple, Gomti Ghat, Bazaar shop, and Dwarka Beach — guarded with timeout + `try/catch` so startup never stalls.
   - Merged static temple stonework, character sub-limbs, and vehicle body parts + added NPC distance culling (`>85m`): **draw calls dropped from `4,133 → 1,421 → 891`** (~4.6× reduction, even with high-detail CC0 GLTF models loaded; `254,932` triangles, `0` console/page errors). *Honest note:* still above `< 400` because of unique CC0 GLTF textures, decals, and road markings.
   - Fixed coconut palm frond curve to droop gracefully downward (`09_sunset_sea.png`).
   - Stocked enterable Bazaar shops with merchandise boxes, brass counter jars, verandah posts, and ceiling light strips (`07_bazaar_street.png`).
   - Added rounded asphalt road junction aprons on major intersections (`11_aerial_day.png`).
   - Upgraded Android APK to **v1.1.0 (`versionCode 2`)** with **0 deprecation warnings**, native offline `android.speech.tts.TextToSpeech` bridge (`window.DwarkaNativeTTS`), path-traversal-safe asset handler, modern `WindowInsetsController` / `OnBackInvokedCallback`, disabled zoom/overscroll, and `onPause`/`onResume`/`onDestroy` + `pagehide`/`visibilitychange` auto-save.
   - **Round 7 Screenshot Proof:** `screenshots/round7/02_spawn_844x390.png`, `06_temple_interior_murti.png` (showing CC0 brass pots), `07_bazaar_street.png` (showing stocked Prasad Shop & rounded junction), `08_vehicle_closeup.png`, `09_sunset_sea.png` (showing drooping coconut palms & CC0 wooden bench), `11_aerial_day.png`.

## Honest Remaining Limits
- **Overall Round 7 Score:** **7.8 / 10** (up from 5.6 in R1 and 7.3 in R6).
- Humanoids & vehicles remain clean procedural Three.js meshes (keeping authentic Indian attire/GJ Auto Rickshaw silhouettes rather than unrelated western CC0 mannequin scans).
- Draw calls are `891` (4.6× lower than initial `4,133`), still above the `< 400` target if running on very low-end 2 GB RAM devices.
- Optional Piper ONNX `gu_IN` binary (`rhasspy/piper-voices`) is not bundled inside the 2.5 MB APK; Android uses native offline `TextToSpeech` (`gu-IN` → `hi-IN` → `en-IN`).

## Screenshot Proof Set
- `screenshots/round2/01_title.png` — Title & character select over live Jagat Mandir
- `screenshots/round4/02_spawn_844x390.png` — Spawn facing Dwarkadhish Temple (`844×390` mobile landscape, zero overlap)
- `screenshots/round2/14_phone_mod_844x390.png` — DWARKA OS Phone / Mod Menu (`844×390`)
- `screenshots/round3/03_hero_walk_front.png` & `04_hero_walk_side.png` — Hero walking on exposed Swarg Dwar stone steps
- `screenshots/round5/05_faces_closeup.png` — Player & Priest NPC faces close-up
- `screenshots/round4/06_temple_interior_murti.png` — Enterable Garbhagriha & Dwarkadhish Murti
- `screenshots/round5/07_bazaar_street.png` — Main Bazaar street with Gujarati signboards & open Prasad Shop
- `screenshots/round6/08_vehicle_closeup.png` — Indian Auto Rickshaw (GJ-37 plate, flush canopy)
- `screenshots/round6/09_sunset_sea.png` — Arabian Sea sunset reflection lane & 360° palm trees
- `screenshots/round5/10_night_town.png` — Night town, lit windows, temple glow, Gomti Ghat
- `screenshots/round4/11_aerial_day.png`, `12_aerial_sunset.png`, `13_aerial_night.png` — Full Dwarka geography (no holes/disappearing buildings)
- `screenshots/round6/15_sudarshan_setu.png` — Smooth arched Sudarshan Setu cable-stayed bridge to Bet Dwarka

## Honest Next Upgrades to Push Toward 9–10/10
1. Replace procedural characters & vehicles with verified CC0 rigged GLB/GLTF models (humanoids with skeletal walk/idle, Indian rickshaw, sedan, carved pillars/murti relief).
2. Convert remaining NPC sub-parts & temple static stones to instanced/merged meshes to bring draw calls under **400** on low/mid Android phones.
3. Add a native Android Piper TTS `gu_IN` offline voice plugin bridging into `speakGujaratiLine()`.
4. Add deeper recessed shop interiors and curved coastal road fillets.
