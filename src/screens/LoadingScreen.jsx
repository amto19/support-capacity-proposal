import { STATUS_CHIP } from '../text/planText.js';

// Simulated loading: shown for about 1.5 seconds when the page opens (about 4 with ?state=loading).
// Nothing is actually fetched; the data is already in the data file.
// Blocks sit roughly where the real content appears, so the page doesn't jump when it does.
export default function LoadingScreen() {
  return (
    <main className="page page--plan">
      <div className="page-head">
        <h1>Support team capacity proposal</h1>
        <p className="status-chip">{STATUS_CHIP}</p>
      </div>

      {/* Announced to screen readers; the blocks below are decoration only. */}
      <p role="status" className="loading-message">
        Loading the team's baseline…
      </p>

      <div aria-hidden="true" className="lead">
        <div className="placeholder placeholder--sentence" />
      </div>
      <div aria-hidden="true" className="plan-layout">
        <div className="placeholder placeholder--plan" />
        <div>
          <div className="placeholder placeholder--line" />
          <div className="placeholder placeholder--bar" />
          <div className="placeholder placeholder--bar" />
          <div className="placeholder placeholder--table" />
        </div>
      </div>
    </main>
  );
}
