import Callout from '../components/Callout.jsx';
import { SAVED_MESSAGE, SAVE_FAILED_MESSAGE, PLAN_SAVED_MESSAGE } from '../text/planText.js';

export const SAVE_STATE = { NONE: 'none', SAVED: 'saved', FAILED: 'failed' };

// A small tick beside "Saved on this device.". Decoration only: the words carry the meaning.
function TickIcon() {
  return (
    <svg className="save-flash__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The message after saving, on both screens.
 * Both regions are always on the page (empty until needed), so screen readers announce what appears:
 * the saved message politely, the error straight away (role="alert"), because a failed save matters more.
 *
 * refreshed (plan screen, visual refresh): "Saved on this device." with a tick, which fades in,
 * stays about 2.5 seconds and fades out. The summary screen keeps the earlier message until its own step.
 * flashKey: changes on every save, so the fade plays again each time.
 */
export default function SaveStatus({ saveState, onRetry, refreshed = false, flashKey }) {
  return (
    <div className={`save-status${refreshed ? ' save-status--refreshed' : ''}`}>
      <div role="status">
        {saveState === SAVE_STATE.SAVED &&
          (refreshed ? (
            // A new key on each save replays the fade, even when the last message is still showing.
            <span className="save-flash" key={flashKey}>
              <TickIcon />
              {PLAN_SAVED_MESSAGE}
            </span>
          ) : (
            <Callout kind="info" size="small">
              {SAVED_MESSAGE}
            </Callout>
          ))}
      </div>
      <div role="alert">
        {saveState === SAVE_STATE.FAILED && (
          <Callout kind="error" size="small">
            <p>{SAVE_FAILED_MESSAGE}</p>
            <button type="button" className="button button--secondary button--small" onClick={onRetry}>
              Try again
            </button>
          </Callout>
        )}
      </div>
    </div>
  );
}
