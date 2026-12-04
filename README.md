# Mana Wars

Non-commercial, single-player medieval fantasy conquest game built on OpenFrontIO. The current playable version is a standalone browser game (v0.1).

**Play:** https://okasama3.github.io/Mana-Wars/

Open `index.html` directly or use GitHub Pages. The upstream preparation workflow below is retained for historical development purposes and is not required to play.

## Current game

- Skirmish: four AI difficulty levels, configurable rivals, procedural and geographic maps.
- Campaign: guided First Conquest tutorial and Alexander the Great scenario.
- Economy: Mana Siphons, allied maritime trade, Academies, research and permanent vassal alliances.
- Victory: territorial conquest or diplomatic submission in Skirmish; mission-specific goals in Campaign.
- Heraldry: selectable flags and matching territorial colours.

## Engine regression and simulation

Run `node scripts/simulate-v01.mjs` to reproduce ten seeded headless matches. The harness uses a 320×208 simplified battlefield, scales placement spacing and coast width, and controls the player with the AI routine. Each run stops when a kingdom reaches 75% of land, only one regular kingdom remains, or 600 simulated seconds elapse. Rendering, browser interaction and the periodic autonomous invasion scheduler are excluded. Timing is environment-dependent; results are not production-resolution FPS benchmarks or human win rates.

## Legacy upstream preparation (optional)

Install Git, Node.js 24.15+ (24.x), and npm 12.1+ (12.x). In PowerShell:

```powershell
git clone https://github.com/Okasama3/Mana-Wars.git
cd Mana-Wars
node scripts/prepare.mjs
cd upstream
npm run inst
npm run dev
```

Open http://localhost:9000 and select single player if the upstream development server starts. Do not use production or staging modes. The generated checkout is ignored by this repository. No dependency installation or browser execution has been verified yet. Missing assets or upstream service dependencies may prevent launch.

## Design contract

| OpenFront | Mana Wars |
|---|---|
| Gold | Siphoned Mana |
| City | Castle |
| Factory | Mana Siphon |
| Port | Dockyard |
| Defense Post | Mana-Infused Walls |
| Missile Silo | Arcane Tower |
| SAM Launcher | Arcane Ward |
| Atom Bomb | Fireball |
| Hydrogen Bomb | Meteor |
| MIRV | Apocalypse |
| Warship | Mana Galleon |
| Troops | Infantry |
| Railroads / trains | Roads / galloping horses |

No planes; single human against configurable AI difficulty; no monetization. Preserve initial engine rules and balance. Lore is reserved for the project owner. The game includes an original regional Warhammer-inspired fan map and faction references; no original Warhammer game assets are included.

## Legacy preparation script scope

The preparation script pins an upstream revision, excludes the proprietary directory from checkout, updates English gameplay strings without altering engine IDs or format placeholders, and converts rail rendering to a dirt-colored line. It does not yet replace train sprites/animation, building art, sound, magic effects, or fully remove multiplayer/account/monetization services. The original OpenFront UI may still appear in places. This describes the legacy preparation workflow, not the current standalone game.

## Attribution and licensing

Based on [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO), itself derived from WarFront.io. © OpenFront and Contributors. Upstream code is AGPL-3.0; open resources are CC BY-SA 4.0 with attribution. The generated checkout retains upstream license and credits files. No proprietary assets are copied into this repository. Review upstream LICENSE, LICENSE-ASSETS and LICENSING.md before distributing a build. The preparation code is offered under AGPL-3.0 as well.

## Historical acceptance gates (legacy workflow)

1. Launch local single-player game and verify all four difficulties.
2. Remove remaining external services, multiplayer and monetization UI.
3. Replace assets with original medieval artwork, including horse gallop and spell effects; verify actual renderer atlases.
4. Verify balance parity, then implement custom maps and test saves.
