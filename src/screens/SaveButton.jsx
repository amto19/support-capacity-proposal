import { SAVE_STATE } from './SaveStatus.jsx';

/**
 * The "Save" button, the same on both screens (use it with the useSave hook and SaveStatus).
 * After a save that worked, a pale green layer reading "Saved" covers the button and stays
 * until an edit resets the saved state. It carries over between the plan and summary screens.
 * Only the "Saved on this device." message beside it fades after 2.5s.
 *
 * The layer is decoration only (the message beside the button says it in words), and it is keyed
 * by flashKey so its fade-in replays on every save without replacing the button, which keeps focus.
 */
export default function SaveButton({ onClick, saveState, flashKey }) {
  // The primary action on both screens.
  return (
    <button type="button" className="button button--primary save-button" onClick={onClick}>
      Save
      {saveState === SAVE_STATE.SAVED && (
        <span className="save-button__saved" key={flashKey} aria-hidden="true">
          Saved
        </span>
      )}
    </button>
  );
}
