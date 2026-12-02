// Words for the plan screen that change with the numbers, kept apart from the screen so they can be tested.

import { hours } from '../format.js';
import { PLAN_STATUS } from '../logic/capacity.js';

// Plain-language names, everywhere the manager reads or hears them.
// The code, data and tests keep the brief's terms: "unallocated" and "allocated".
export const NOT_YET_ASSIGNED = 'Not yet assigned';

// After "Save draft" on the summary screen. Both use banned words only to deny them, as the spec's own wording does.
export const SAVED_MESSAGE = 'Draft saved on this device. Nothing has been approved or changed.';
export const SAVE_FAILED_MESSAGE = "Your proposal couldn't be stored on this device. Your entries are still here.";

// Visual refresh (plan screen). The summary screen moves to these in the next step.
// "Saved" is the refresh spec's own wording for the message after "Save".
export const STATUS_CHIP = 'For discussion';
export const PLAN_SAVED_MESSAGE = 'Saved on this device.';
export const PROJECTION_NOTE = 'This is a projection based on an internal estimate. No measured results exist yet.';
export const REVIEW_DISABLED_HINT = 'Lower the extra hours first';
export const PLAN_UNKNOWNS = [
  { id: 'noPilot', text: 'No pilot has tested whether AI-assisted triage can take triage from 72 to 48 hours.' },
  { id: 'baselineNotTracked', text: 'The baseline is a planning figure, not tracked time.' },
  {
    id: 'writingSkills',
    text: "Writing skills for knowledge-base work haven't been assessed, so staffing and feasibility aren't assumed.",
  },
  { id: 'noCostData', text: 'There is currently no reliable cost data, so no cost figures are shown.' },
  { id: 'noTimeSavedEvidence', text: 'There is no evidence of actual time saved yet.' },
];

/**
 * The conflict message when more hours are assigned than released.
 * No "Your entries haven't been changed": the manager can see their own entries.
 * Shown as one line: "8 hours too many. Lower the extra hours above."
 */
export function conflictMessage(overBy) {
  return {
    title: `${hours(overBy)} too many.`,
    body: 'Lower the extra hours above.',
  };
}

/**
 * What screen readers hear once changes settle, for a plan that fits or is over.
 * Returns null for an invalid plan; the screen speaks the field's own message instead.
 */
export function totalsAnnouncement(plan) {
  if (plan.status === PLAN_STATUS.READY) {
    return `${hours(plan.released)} released, ${plan.allocated} assigned, ${plan.unallocated} ${NOT_YET_ASSIGNED.toLowerCase()}.`;
  }
  if (plan.status === PLAN_STATUS.OVER_ALLOCATED) {
    return `${hours(plan.released)} released, ${plan.allocated} assigned. That's ${plan.overBy} more than released.`;
  }
  return null;
}

/**
 * The sentence at the top of the plan screen.
 * released: hours released from triage, or null if the triage entry can't be used.
 * assigned: whether any extra hours are given to exceptions or the knowledge base.
 *   Without any, the second half ("freeing time for…") is left off.
 */
export function releaseSentence(released, assigned = false) {
  if (released === null) return 'Enter whole hours for proposed triage to see what could be released.';
  if (released === 0) return 'With the below plan, no hours would be released from triage.';
  const start = `With the below plan, up to ${hours(released)} a week could be released from triage through AI assistance`;
  return assigned ? `${start}, freeing time for exceptions and the knowledge base.` : `${start}.`;
}
