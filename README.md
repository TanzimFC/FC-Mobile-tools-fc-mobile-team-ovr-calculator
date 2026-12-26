# FC Mobile Team OVR Calculator

**[Use the full live app](https://fcmobiletools.online/team-ovr)** · [Support on Patreon](https://www.patreon.com/tanzimfc)

<img width="1080" height="1350" alt="image" src="https://github.com/user-attachments/assets/c2ce3466-8bcc-4d12-8674-99c54f0b211d" />

A basic, open-source version of the Team OVR calculator from [FC Mobile Tools](https://fcmobiletools.online).

## Run it
Needs Node 22.12 or newer.

```bash
npm install
npm run dev
npm test
```

## Use only the math
`src/teamOvr.js` is a standalone ES module with no dependencies, ready for Discord bots and other apps.

```js
import { summarizeSquad, parseQuickFill } from './src/teamOvr.js';

const { entries } = parseQuickFill('117/2 118 116/1 117 119/3 118/2 117 116 120/1 118 117');
console.log(summarizeSquad({ starters: entries }).teamOVR);
```

## What is where
| | This repo | [Live app](https://fcmobiletools.online/team-ovr) |
|---|---|---|
| Team OVR math, ranks, badge count | Yes | Yes |
| Upgrade target planner | Yes | Yes |
| Player database and picker | No | Yes |

## Credit
If you fork this, please keep a visible link to [FC Mobile Tools](https://fcmobiletools.online) in your footer.

MIT licensed. Fan-made project, not affiliated with or endorsed by EA.
