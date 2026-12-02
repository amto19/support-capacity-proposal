// Sentences for the review summary, built only from a ready summary (see buildSummary).
// Kept apart from the screen so every version can be tested.

import { hours } from '../format.js';
import { TEAM, PROVENANCE } from '../data/teamCapacity.js';

// How each receiving task reads mid-sentence: "16 would go to resolving complex exceptions".
const DESTINATION_PHRASES = {
  exceptions: 'resolving complex exceptions',
  knowledge: 'maintaining the knowledge base',
};

// A key number, shown in bold on the summary screen.
const key = (text) => ({ strong: String(text) });

/**
 * The proposal, as up to two short lines so it's easy to scan: the projection first, then where the
 * hours would go. Each line is a list of pieces: plain text, or { strong } for a key number (the
 * triage hours, the hours released and the split figures), which the screen shows in bold.
 * summary: the result of buildSummary(plan), never null here.
 */
export function proposalLines(summary) {
  const triage = summary.tasks.find((task) => task.id === 'triage');

  if (summary.released === 0) {
    return [['Triage would stay at ', key(hours(triage.today)), ' a week, so no hours would be released. Nothing else changes.']];
  }

  // "As a projection" rather than "based on an untested estimate": the estimate is 48, so that
  // clause was wrong for any other triage value. The Estimate tag and unknowns list cover the estimate.
  const first = [
    'As a projection, assuming AI assistance, triage could take ',
    key(hours(triage.proposed)),
    ` a week instead of ${triage.today}, releasing up to `,
    key(hours(summary.released)),
    '.',
  ];

  const destinations = summary.tasks.filter((task) => task.id in DESTINATION_PHRASES && task.change > 0);

  if (destinations.length === 0) {
    return [first, ['None of them has been assigned yet.']];
  }

  const second = ['Of those, '];
  destinations.forEach((task, index) => {
    if (index > 0) second.push(' and ');
    second.push(key(task.change), `${index === 0 ? ' would go' : ''} to ${DESTINATION_PHRASES[task.id]}`);
  });
  // "Not yet assigned" rather than "unallocated", which needs explaining to someone outside the team.
  if (summary.unallocated > 0) {
    second.push(', and ', key(summary.unallocated), ' would not yet be assigned to any task.');
  } else {
    second.push(', with every released hour assigned.');
  }

  return [first, second];
}

/** The same proposal as one plain sentence (the lines joined, without the bold). */
export function proposalSentence(summary) {
  return proposalLines(summary)
    .map((line) => line.map((piece) => (typeof piece === 'string' ? piece : piece.strong)).join(''))
    .join(' ');
}

// "Distribution of the team's weekly hours: 3 Support Specialists and 1 Team Lead, 160 hours in total."
export function teamIntro() {
  const people = TEAM.roles.map(({ role, people: count }) => `${count} ${role}${count === 1 ? '' : 's'}`);
  return `Distribution of the team's weekly hours: ${people.join(' and ')}, ${TEAM.totalHours} hours in total.`;
}

// Along the bottom of the proposal box.
export const PROPOSAL_NOTICE =
  'Proposal for discussion. This has not been approved. No roles or live work have changed, and no savings have been measured yet.';

// "The case for this plan" when the reason box was left empty.
export const NO_REASON = 'Nothing entered';

// "Based on baseline-1 (supplied by the manager, 8 January 2027) and an internal planning estimate (11 January 2027). Not measured."
export function provenanceLine() {
  const { baseline, estimate } = PROVENANCE;
  return (
    `Based on ${baseline.revision} (supplied by ${baseline.suppliedBy}, ${baseline.dateLabel}) ` +
    `and an internal planning estimate (${estimate.dateLabel}). Not measured.`
  );
}
