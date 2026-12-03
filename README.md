# Medieval Front

Non-commercial, single-player medieval fantasy conquest game built on OpenFrontIO. Draft v0.0.1 is a source preparation layer, not a finished playable release.

## Windows / local setup

Install Git, Node.js 24.15+ (24.x), and npm 12.1+ (12.x). In PowerShell:

```powershell
git clone https://github.com/Okasama3/Medieval-Front.git
cd Medieval-Front
node scripts/prepare.mjs
cd upstream
npm run inst
npm run dev
```

Open http://localhost:9000 and select single player if the upstream development server starts. Do not use production or staging modes. The generated checkout is ignored by this repository. No dependency installation or browser execution has been verified yet. Missing assets or upstream service dependencies may prevent launch.

## Design contract

| OpenFront | Medieval Front |
|---|---|
| Gold | Siphoned Mana |
| City | Castle |
| Factory | Farm |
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

No planes; single human against configurable AI difficulty; no monetization. Preserve initial engine rules and balance. Lore is reserved for the project owner. The Warhammer Immortal Empires map is requested as a custom map; no copyrighted map is included and distribution permission is not established.

## Draft scope

The preparation script pins an upstream revision, excludes the proprietary directory from checkout, updates English gameplay strings without altering engine IDs or format placeholders, and converts rail rendering to a dirt-colored line. It does not yet replace train sprites/animation, building art, sound, magic effects, or fully remove multiplayer/account/monetization services. The original OpenFront UI may still appear in places. This is a local development draft, not a public deployment.

## Attribution and licensing

Based on [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO), itself derived from WarFront.io. © OpenFront and Contributors. Upstream code is AGPL-3.0; open resources are CC BY-SA 4.0 with attribution. The generated checkout retains upstream license and credits files. No proprietary assets are copied into this repository. Review upstream LICENSE, LICENSE-ASSETS and LICENSING.md before distributing a build. The preparation code is offered under AGPL-3.0 as well.

## Next acceptance gates

1. Launch local single-player game and verify all four difficulties.
2. Remove remaining external services, multiplayer and monetization UI.
3. Replace assets with original medieval artwork, including horse gallop and spell effects; verify actual renderer atlases.
4. Verify balance parity, then implement custom maps and test saves.
