import { summarizeSquad, planUpgrade, parseQuickFill } from '../src/teamOvr.js';

const { entries } = parseQuickFill('117/2 118 116/1 117 119/3 118/2 117 116 120/1 118 117');
const summary = summarizeSquad({ starters: entries });
console.log('Team OVR', summary.teamOVR);
console.log('Next step', planUpgrade({ ...summary, target: summary.teamOVR + 1 }).routes[0]);
