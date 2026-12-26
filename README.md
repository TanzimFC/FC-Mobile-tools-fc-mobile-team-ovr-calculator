# FC Mobile Team OVR Calculator

**[Use the calculator](https://fcmobiletools.online/team-ovr)** · **[Source repository](https://github.com/TanzimFC/FC-Mobile-tools-fc-mobile-team-ovr-calculator)** · [Support the project](https://www.patreon.com/tanzimfc)

<img width="1080" height="1350" alt="FC Mobile Team OVR Calculator preview" src="https://github.com/user-attachments/assets/c2ce3466-8bcc-4d12-8674-99c54f0b211d" />

A standalone JavaScript engine and simple browser demo for calculating FC Mobile Team OVR. The calculation module is separate from the Astro interface and has no runtime dependencies of its own.

## What is included

- Pure JavaScript Team OVR calculation functions.
- Base OVR and rank averages, rounded up separately.
- Up to three enabled Team OVR badge bonuses.
- Starting XI and bench summaries for squads of 11 to 18 players.
- 35 formation layouts. Formations affect the display, not the OVR formula.
- Upgrade planning, quick-fill parsing, weakest-player selection and squad share/import helpers.
- A minimal Astro browser demo. Player search and player-card data are not included.

## Quick start

**Requirements:** Node.js 22.12 or newer.

```bash
git clone https://github.com/TanzimFC/FC-Mobile-tools-fc-mobile-team-ovr-calculator.git
cd FC-Mobile-tools-fc-mobile-team-ovr-calculator
npm ci
npm test
npm run example
```

Run the browser demo locally:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Use the calculation engine

Import the engine directly. The calculation module itself does not require Astro or any third-party package.

```js
import {
  parseQuickFill,
  summarizeSquad,
  planUpgrade,
} from './src/teamOvr.js';

const { entries, invalid } = parseQuickFill(
  '117/2 118 116/1 117 119/3 118/2 117 116 120/1 118 117'
);

const summary = summarizeSquad({
  starters: entries.slice(0, 11),
  bench: entries.slice(11),
  badges: [false, false, false],
});

console.log('Team OVR:', summary.teamOVR);
console.log('Squad state:', summary.state);
console.log('Invalid entries:', invalid);

if (summary.exact) {
  const plan = planUpgrade({
    players: summary.players,
    badgeBonus: summary.badgeBonus,
    target: summary.teamOVR + 1,
  });

  console.log('Next OVR upgrade options:', plan.routes);
}
```

### Main functions

| Function | Purpose |
|---|---|
| `calculateTeamOVR(options)` | Calculate a complete squad from player records. |
| `summarizeSquad(options)` | Return a live estimate or exact squad summary. |
| `nextOvrOptions(summary)` | Calculate the points needed to raise the displayed OVR by one. |
| `planUpgrade(options)` | Find the lowest-count Base OVR/rank upgrade routes to a target. |
| `parseQuickFill(text)` | Parse ratings such as `117`, `117/2` or `117:2`. |
| `findWeakest(players, limit)` | Return the lowest Base OVR players. |
| `getFormation(id)` | Read a formation layout. |
| `serializeSquad(options)` / `deserializeSquad(text)` | Convert squad state to and from a compact string. |

The module also exports the supported limits and formation lists, including `BASE_OVR_MIN`, `BASE_OVR_MAX`, `RANK_OPTIONS`, `MAX_SQUAD_SIZE`, `MAX_TEAM_OVR`, `FORMATIONS` and `FORMATION_GROUPS`.

## Calculation rules

The engine calculates Team OVR as:

```text
ceil(average Base OVR)
+ ceil(average rank)
+ enabled badge bonus
```

- Base OVR values must be integers from 40 to 130.
- Rank values range from 0 to 6.
- Base OVR and rank averages are rounded up separately.
- Valid entered substitutes count in the squad average. Empty slots do not.
- The live summary becomes exact when all 11 starting positions have a valid Base OVR.
- Each enabled badge adds one Team OVR point, up to three badges.

### Upgrade planner limitations

The planner treats one Base OVR point and one rank step as one upgrade unit. It finds the least number of those units needed to reach the requested Team OVR. It does **not** estimate market prices, training materials, card availability or the real-world resource cost of upgrades.

### Scope and compatibility

This repository contains the calculation engine and a basic demo. It does not include a player database, player search service or remote data integrations. Squad sharing should only be assumed compatible with the same engine format unless a separate compatibility check has been completed.

The engine makes no network requests. The Astro demo stores its local squad in the browser's local storage.

## Tests

Run all automated tests with:

```bash
npm test
```

The test suite covers known calculation results, legacy behaviour, formations, share/import round trips and upgrade planning. It also checks the engine source against its release checksum and compares randomized planner results with a brute-force minimum.

GitHub Actions runs the test suite, example and Astro production build on pull requests and pushes to `main`.

## Distribution and license

This repository is distributed as **source code on GitHub**. The npm package metadata is marked private to prevent accidental publication to the npm registry. You can clone the repository or import `src/teamOvr.js` into your own project.

Released under the [MIT License](LICENSE). You may use, modify and distribute it, including in commercial and enterprise projects, subject to the license notice requirements. A visible FC Mobile Tools footer link is appreciated but is **not** a condition of the MIT license.

This is an unofficial fan project. It is not affiliated with, endorsed by or sponsored by EA. FC Mobile and related marks belong to their respective owners.
