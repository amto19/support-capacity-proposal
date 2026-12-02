// @vitest-environment jsdom
// Runs in a simulated browser page (jsdom), so the real app can be drawn and its sliders moved,
// with React updating the bar in place exactly as it does in the browser.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container;
let root;

beforeEach(async () => {
  vi.useFakeTimers();
  localStorage.clear();
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root.render(<App />));
  // Skip the simulated loading placeholder.
  await act(async () => vi.advanceTimersByTime(5000));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.useRealTimers();
});

const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;

// Move the three sliders (triage, exceptions, knowledge base), as dragging them would.
async function moveSliders(triage, exceptions, knowledge) {
  const sliders = container.querySelectorAll('input[type="range"]');
  for (const [slider, value] of [
    [sliders[0], triage],
    [sliders[1], exceptions],
    [sliders[2], knowledge],
  ]) {
    await act(async () => {
      setValue.call(slider, String(value));
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }
}

const proposedBar = () => container.querySelectorAll('.bar')[1];
const count = (selector) => container.querySelectorAll(selector).length;

// The marks that only belong to an overflow, and how many of each are on the page.
function overflowMarks() {
  return {
    line: count('.bar__limit'),
    lineLabel: count('.bar__limit-label'),
    overLabel: count('.bar__over-label'),
    breakMark: count('.bar__break'),
    shortenedNote: count('.bar__shortened'),
  };
}

// Every slot with no width must be marked empty ("z"), so it draws no divider and no dashes.
function emptySlotsAreMarked() {
  return [...proposedBar().querySelectorAll('.bar__piece')].every(
    (slot) => (parseFloat(slot.style.width) > 0) !== slot.classList.contains('z')
  );
}

describe('the Proposed bar, moving into an overflow and back', () => {
  it('shows the overflow marks only while over 160, never more than one of each, and keeps the same slots', async () => {
    await moveSliders(48, 16, 4);
    const slots = [...proposedBar().querySelectorAll('.bar__piece')];
    expect(overflowMarks()).toEqual({ line: 0, lineLabel: 0, overLabel: 0, breakMark: 0, shortenedNote: 0 });
    expect(emptySlotsAreMarked()).toBe(true);

    // Over by 8: line and labels, but no break mark or "(bar shortened)".
    await moveSliders(60, 16, 4);
    expect(overflowMarks()).toEqual({ line: 1, lineLabel: 1, overLabel: 1, breakMark: 0, shortenedNote: 0 });
    expect(proposedBar().querySelector('.bar__over-label').textContent).toBe('8 over');
    expect(emptySlotsAreMarked()).toBe(true);

    // Over by 144: the bar is shortened, so the break mark and note appear too, once each.
    await moveSliders(72, 72, 72);
    expect(overflowMarks()).toEqual({ line: 1, lineLabel: 1, overLabel: 1, breakMark: 1, shortenedNote: 1 });
    expect(proposedBar().querySelector('.bar__over-label').textContent).toBe('144 over');
    expect(emptySlotsAreMarked()).toBe(true);

    // Back to a plan that fits: every overflow mark is gone.
    await moveSliders(48, 16, 4);
    expect(overflowMarks()).toEqual({ line: 0, lineLabel: 0, overLabel: 0, breakMark: 0, shortenedNote: 0 });
    expect(emptySlotsAreMarked()).toBe(true);

    // The bar was updated in place: the very same slot elements, none added or removed.
    expect([...proposedBar().querySelectorAll('.bar__piece')]).toEqual(slots);
  });

  it('never piles up marks when the sliders go back and forth many times', async () => {
    for (let round = 0; round < 10; round++) {
      await moveSliders(60, 16, 4);
      await moveSliders(72, 72, 72);
      const marks = overflowMarks();
      for (const n of Object.values(marks)) expect(n).toBeLessThanOrEqual(1);
      await moveSliders(48, 16, 4);
    }
    expect(overflowMarks()).toEqual({ line: 0, lineLabel: 0, overLabel: 0, breakMark: 0, shortenedNote: 0 });
    expect(count('.bar__piece')).toBe(32); // 16 slots in each of the two bars
  });
});

describe('the stylesheet', () => {
  // The cause of the stray dashes: an empty projected slot still drew its dashed outline,
  // because the "projected" rule came later than the "empty" rule with the same weight.
  it('turns off the outline for empty slots, projected ones included, after the projected rule', () => {
    // Tests run from the project folder.
    const css = readFileSync('src/styles/base.css', 'utf8');
    const projected = css.indexOf('.bar__piece[data-projected],');
    const empty = css.search(/\.bar__piece\.z,\s*\.bar__piece\.z\[data-projected\]\s*\{[^}]*outline:\s*0/);
    expect(projected).toBeGreaterThan(-1);
    expect(empty).toBeGreaterThan(projected);
  });
});
