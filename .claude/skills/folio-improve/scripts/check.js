#!/usr/bin/env node
// Checks that recorded lessons are really in place. Runs as part of `npm run lint`, so CI blocks on it.
const fs = require('fs');
const path = require('path');

const SKILLS = path.resolve(__dirname, '../..');
const ROOT = path.resolve(SKILLS, '../..');
const WORK = '.claude/skills/folio-work/SKILL.md';
// A long skill is read less carefully: merge or drop lines instead of raising this.
const MAX_SKILL_LINES = 80;

const problems = [];
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

for (const name of ['folio-work', 'folio-improve']) {
  const file = `.claude/skills/${name}/SKILL.md`;
  const text = read(file);
  const lines = text.trimEnd().split(/\r?\n/).length;
  if (!new RegExp(`^---\\r?\\nname: ${name}\\r?\\ndescription: \\S.+\\r?\\n---\\r?\\n`).test(text)) {
    problems.push(`${file}: needs a header with name and description`);
  }
  if (lines > MAX_SKILL_LINES) { problems.push(`${file}: ${lines} lines, the limit is ${MAX_SKILL_LINES}`); }
}

const { reviewedUntil, lessons } = JSON.parse(read('.claude/skills/folio-improve/lessons.json'));
const cited = new Set(read(WORK).match(/\bL\d+\b/g) || []);
const ids = new Set();
if (Number.isNaN(Date.parse(reviewedUntil))) { problems.push('lessons.json: reviewedUntil is not a date'); }
// A date ahead of now would make the next review skip feedback without saying so.
if (Date.parse(reviewedUntil) > Date.now() + 5 * 60 * 1000) { problems.push('lessons.json: reviewedUntil is in the future'); }

for (const item of lessons) {
  const say = (problem) => problems.push(`lesson ${item.id}: ${problem}`);
  for (const field of ['id', 'date', 'lesson', 'why', 'enforcedBy', 'where']) {
    if (!item[field]) { say(`has no ${field}`); }
  }
  if (ids.has(item.id)) { say('is recorded twice'); }
  ids.add(item.id);
  if (!['check', 'skill'].includes(item.enforcedBy)) { say('enforcedBy must be "check" or "skill"'); }
  if (item.where && !fs.existsSync(path.join(ROOT, item.where))) { say(`points to ${item.where}, which does not exist`); }
  if (item.enforcedBy === 'skill' && !cited.has(item.id)) { say(`is not cited in ${WORK}`); }
  if (!(Number.isInteger(item.timesRaised) && item.timesRaised > 0)) { say('timesRaised must be 1 or more'); }
  // Raised again means that written advice did not work.
  if (item.timesRaised > 1 && item.enforcedBy === 'skill' && !item.whyNoCheck) {
    say(`was raised ${item.timesRaised} times: turn it into an automated check, or say in whyNoCheck why that is impossible`);
  }
}
for (const id of cited) {
  if (!ids.has(id)) { problems.push(`${WORK}: cites ${id}, which is not in lessons.json`); }
}

problems.forEach((problem) => console.error(`FAIL  ${problem}`));
console.log(`${lessons.length} lessons checked, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
