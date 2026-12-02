// The order tasks are shown in, on screen only: bars, legends and table rows.
// The logic and data keep their own order; this only sorts what's drawn.
// From the visual refresh spec: triage, coaching, quality, exceptions, knowledge base.
export const TASK_DISPLAY_ORDER = ['triage', 'coaching', 'quality', 'exceptions', 'knowledge'];

const rank = (taskId) => TASK_DISPLAY_ORDER.indexOf(taskId);

// Every slot a bar can have, in drawing order: the five tasks, then the projected parts together at the end.
export const BAR_SLOT_ORDER = [
  ...TASK_DISPLAY_ORDER,
  'exceptions-added',
  'knowledge-added',
  'unallocated',
];

/**
 * Put bar pieces (from the logic) into display order.
 * Pieces at today's hours come first in task order, then the projected ones in the order above.
 */
export function sortSegments(segments) {
  return [...segments].sort((a, b) => BAR_SLOT_ORDER.indexOf(a.key) - BAR_SLOT_ORDER.indexOf(b.key));
}

// Table rows in display order.
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => rank(a.id) - rank(b.id));
}
