# Dwarka Open World — Credits & Licences

All external assets used in this project are **100% free, verified CC0 1.0 Universal (Public Domain)** or **MIT open-source**. No paid assets, no signup-gated assets, and no copyrighted GTA/Rockstar assets are used.

## Code & Engine
- **Three.js** (`^0.172.0`) — MIT License — https://threejs.org/
- **Vite** (`^6.0.0`) — MIT License — https://vitejs.dev/

## 3D PBR Photo Textures (Poly Haven — CC0 1.0 Public Domain)
Every texture set below includes diffuse/albedo, OpenGL normal (`nor_gl`), and roughness maps, resized to 512×512 JPEG for fast mobile offline performance.

| Local Name | Poly Haven ID | Licence | URL |
|---|---|---|---|
| `asphalt` | `asphalt_02` | CC0 1.0 Public Domain | https://polyhaven.com/a/asphalt_02 |
| `sandstone` | `sandstone_blocks_04` | CC0 1.0 Public Domain | https://polyhaven.com/a/sandstone_blocks_04 |
| `plaster_cream` | `painted_plaster_wall` | CC0 1.0 Public Domain | https://polyhaven.com/a/painted_plaster_wall |
| `plaster_damaged` | `damaged_plaster` | CC0 1.0 Public Domain | https://polyhaven.com/a/damaged_plaster |
| `marble` | `marble_01` | CC0 1.0 Public Domain | https://polyhaven.com/a/marble_01 |
| `sand` | `coast_sand_02` | CC0 1.0 Public Domain | https://polyhaven.com/a/coast_sand_02 |
| `paving` | `precast_stone_paving` | CC0 1.0 Public Domain | https://polyhaven.com/a/precast_stone_paving |
| `wood` | `dark_wooden_planks` | CC0 1.0 Public Domain | https://polyhaven.com/a/dark_wooden_planks |
| `rock` | `coast_sand_rocks_02` | CC0 1.0 Public Domain | https://polyhaven.com/a/coast_sand_rocks_02 |
| `concrete` | `brushed_concrete` | CC0 1.0 Public Domain | https://polyhaven.com/a/brushed_concrete |
| `earth` | `brown_mud_dry` | CC0 1.0 Public Domain | https://polyhaven.com/a/brown_mud_dry |
| `grass` | `dry_ground_01` | CC0 1.0 Public Domain | https://polyhaven.com/a/dry_ground_01 |

Exact author attributions fetched from Poly Haven API are preserved in `public/textures/credits.json`.

## 3D Photo-Scanned Models (Poly Haven — CC0 1.0 Public Domain)
All 4 models below are verified CC0 1.0 GLTF assets with textures resized to 512px for fast offline mobile loading. Author metadata preserved in `public/models/credits.json`.

| Local Key | Poly Haven ID | Placement | Licence | URL |
|---|---|---|---|---|
| `diya` | `brass_diya_lantern` | Dwarkadhish Sabha Mandapa & Garbhagriha doorway | CC0 1.0 Public Domain | https://polyhaven.com/a/brass_diya_lantern |
| `pot` | `brass_pot_01` | Sanctum throne & courtyard | CC0 1.0 Public Domain | https://polyhaven.com/a/brass_pot_01 |
| `elephant` | `carved_wooden_elephant` | Swarg Dwar entrance & Souvenir Shop | CC0 1.0 Public Domain | https://polyhaven.com/a/carved_wooden_elephant |
| `bench` | `painted_wooden_bench` | Gomti Ghat & Dwarka Beach promenade | CC0 1.0 Public Domain | https://polyhaven.com/a/painted_wooden_bench |

## Procedural Original Assets (Created for this project — CC0)
- All 3D architecture (Dwarkadhish Temple, Garbhagriha & Murti, Gomti Ghat & Chhatris, Sudama Setu, Sudarshan Setu, flat-roof town street-walls, stocked enterable shops, Teen Batti Chowk, Railway Station, Lighthouse, Nageshwar, Rukmini, ISKCON, Bet Dwarka, rounded road junction fillets, etc.)
- All procedural canvas textures (Gujarati shop signboards, layered alpha-card palm fronds, neem leaf clusters, rangoli, zebra crossings, road lane dashes, GJ-37 number plate, contact shadow decal)
- Custom GLSL shaders (atmospheric sky dome with clouds/sun/moon/stars & Arabian Sea waves with Fresnel golden-hour reflection lane)
- Procedural rigged characters (7.5-head proportions, face, clothes, emotes), vehicles (Auto Rickshaw, Sedan, Scooter, Cycle, Bus, Boat), cows, peacocks, seagulls
- Procedural Web Audio soundscape (tanpura drone, bansuri melody, tabla pulse, surf, temple bells, footsteps, horns, chimes)

## Voice / Speech
- **Android APK (`v1.1.0`):** Uses native offline `android.speech.tts.TextToSpeech` via `@JavascriptInterface` bridge (`window.DwarkaNativeTTS.speak`), selecting `gu-IN` → `hi-IN` → `en-IN` → `en` with matched pitch/rate per male/female/elder speaker.
- **Web build:** Uses browser `Web Speech API` (`gu-IN` / `hi-IN` / `en-IN` fallback).
- *Note:* An optional standalone Piper ONNX voice (`gu/gu_IN/google/medium/gu_IN-google-medium.onnx`) is confirmed available on HuggingFace (`rhasspy/piper-voices`) but intentionally not bundled inside the 2.5 MB APK to avoid ~60 MB binary bloat; native Android TTS works offline with installed device language packs.
