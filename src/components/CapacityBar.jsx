import { TASKS, TEAM } from '../data/teamCapacity.js';
import { barScale } from '../logic/capacity.js';
import { NOT_YET_ASSIGNED } from '../text/planText.js';
import { BAR_SLOT_ORDER, sortSegments } from './displayOrder.js';

const shortName = (taskId) => TASKS.find((task) => task.id === taskId).shortName;

// Pieces and chips carry their task id; base.css maps it to that task's colour token.
// Unallocated has no task, so it stays unfilled.
const pieceProps = (segment) => ({
  'data-task': segment.taskId,
  'data-projected': segment.projected || undefined,
});

function labelFor(segment) {
  if (segment.type === 'added') return `+${segment.hours} ${shortName(segment.taskId).toLowerCase()}`;
  if (segment.type === 'unallocated') return `${NOT_YET_ASSIGNED} ${segment.hours}`;
  return `${shortName(segment.taskId)} ${segment.hours}`;
}

// What each slot is, when it has no hours (so an empty slot still knows its colour and outline).
const SLOT_DEFAULTS = Object.fromEntries(
  BAR_SLOT_ORDER.map((key) => {
    if (key === 'unallocated') return [key, { taskId: undefined, projected: true }];
    if (key.endsWith('-added')) return [key, { taskId: key.replace('-added', ''), projected: true }];
    return [key, { taskId: key, projected: false }];
  })
);

/**
 * Every slot of the bar, always in the same order and always present (at zero width when empty),
 * each split in two: the part up to the team's 160 and the part past it. Keeping the same elements
 * lets the browser animate their widths when a slider moves, instead of redrawing the bar.
 * Widths come from the logic's fixed scale; past 160 they follow its overflow marks (shortened if large).
 */
function slotsFor(segments, overflow) {
  const byKey = Object.fromEntries(segments.map((segment) => [segment.key, segment]));
  const overShare = overflow ? (overflow.endShare - overflow.startShare) / overflow.overBy : 1 / barScale();
  let along = 0;
  const slots = [];
  for (const key of BAR_SLOT_ORDER) {
    const segment = byKey[key] ?? { key, hours: 0, ...SLOT_DEFAULTS[key] };
    const within = Math.max(0, Math.min(segment.hours, TEAM.totalHours - along));
    const past = segment.hours - within;
    along += segment.hours;
    slots.push({ key: `${key}-within`, segment, share: within / barScale(), over: false });
    slots.push({ key: `${key}-over`, segment, share: past * overShare, over: true });
  }
  const visible = slots.filter((slot) => slot.share > 0);
  const first = visible[0];
  const last = visible[visible.length - 1];
  return slots.map((slot) => ({ ...slot, first: slot === first, last: slot === last }));
}

function slotClass(slot) {
  return [
    'bar__piece',
    slot.over && 'over',
    slot.share <= 0 && 'z',
    slot.first && 'first',
    slot.last && 'last',
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * One horizontal bar of the team's weekly hours, on a fixed scale shared by both bars.
 * The strip is purely visual; the legend underneath carries every piece's name and exact hours,
 * so no numbers sit inside the bar and nothing depends on reading the strip.
 *
 * limit: { teamTotal, share } where the team's total sits. Its line and label exist only while
 *   the plan is over 160 (with `overflow`). It never moves.
 * overflow (over-allocated plans only): { overBy, proposedTotal, startShare, endShare, capped, breakShare }.
 *   The hours past 160 are drawn in rust, with an "N over" label and a break mark if the bar was shortened.
 */
export default function CapacityBar({ title, segments, limit, overflow }) {
  const percent = (share) => `${share * 100}%`;
  const ordered = sortSegments(segments);
  const slots = slotsFor(ordered, overflow);

  return (
    <div className={`bar${overflow ? ' bar--over' : ''}`} style={limit ? { '--mark': percent(limit.share) } : undefined}>
      <h3 className="bar__title">{title}</h3>

      {/* Shown only in a conflict. Added once and then updated in place, so they fade in once. */}
      {limit && overflow && (
        <>
          <p className="bar__limit-label" aria-hidden="true">
            {limit.teamTotal} hours: the team's total
          </p>
          <p className="bar__over-label" aria-hidden="true">
            {overflow.overBy} over
          </p>
        </>
      )}

      <div className="bar__track">
        <div className="bar__strip" aria-hidden="true">
          {slots.map((slot) => (
            <span
              key={slot.key}
              className={slotClass(slot)}
              {...pieceProps(slot.segment)}
              style={{ width: percent(slot.share) }}
            />
          ))}
        </div>
        {overflow?.capped && (
          <span className="bar__break" style={{ left: percent(overflow.breakShare) }} aria-hidden="true" />
        )}
        {/* Only while the plan is over 160; it fades in when it appears. */}
        {limit && overflow && <span className="bar__limit" aria-hidden="true" />}
      </div>

      {/* Under the bar's right end rather than beside "N over", where it wouldn't fit in the card. */}
      {overflow?.capped && (
        <p className="bar__shortened" aria-hidden="true">
          (bar shortened)
        </p>
      )}

      {overflow && (
        // The line, rust part, break and labels are visual, so say the same thing in words.
        <p className="visually-hidden">
          Proposed hours total {overflow.proposedTotal}, which is {overflow.overBy} over the team's {limit.teamTotal}.
          {overflow.capped && ' The bar is shortened to fit.'}
        </p>
      )}
      <ul className="bar__labels">
        {ordered.map((segment) => (
          <li key={segment.key} className="bar__label">
            <span className="swatch" {...pieceProps(segment)} aria-hidden="true" />
            {labelFor(segment)}
            {/* The dashed outline is visual only, so say it in words for screen readers. */}
            {segment.projected && <span className="visually-hidden">, projected</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
