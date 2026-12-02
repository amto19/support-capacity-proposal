import { useState } from 'react';

/**
 * Saving, shared by the plan and summary screens so the two can't drift apart.
 * Wraps the page's own save (unchanged) and counts saves, only so the
 * "Saved on this device." fade replays on every save. Pass flashKey to SaveStatus.
 */
export default function useSave(onSave) {
  const [saveCount, setSaveCount] = useState(0);

  function handleSave() {
    setSaveCount((count) => count + 1);
    onSave();
  }

  return { handleSave, flashKey: saveCount };
}
