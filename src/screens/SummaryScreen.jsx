import ChangesTable from '../components/ChangesTable.jsx';
import CapacityBar from '../components/CapacityBar.jsx';
import { CalloutIcon } from '../components/Callout.jsx';
import { STATUS_CHIP, PLAN_UNKNOWNS } from '../text/planText.js';
import { proposalLines, teamIntro, provenanceLine, PROPOSAL_NOTICE, NO_REASON } from '../text/summaryText.js';
import SaveStatus from './SaveStatus.jsx';
import useSave from './useSave.js';
import SaveButton from './SaveButton.jsx';

/**
 * Screen 2: a read-only summary the team and the manager's manager can both read.
 * `summary` comes only from buildSummary, so it exists only for a ready plan.
 */
export default function SummaryScreen({ summary, rationale, onBack, onSave, saveState, onRetrySave }) {
  const reason = rationale.trim();
  // The same saving as the plan screen (shared hook and message).
  const { handleSave, flashKey } = useSave(onSave);

  return (
    <main className="page page--summary">
      <div className="page-head">
        {/* tabIndex -1 lets focus move here when the screen opens, without adding a tab stop. */}
        <h1 id="summary-heading" tabIndex={-1}>
          Support team capacity proposal
        </h1>
        <p className="status-chip">{STATUS_CHIP}</p>
      </div>

      {/* The proposal, with the "not approved" notice along the bottom of the same box. */}
      <section className="card summary-proposal" aria-labelledby="summary-proposal">
        <div className="summary-proposal__main">
          <h2 id="summary-proposal">The proposal</h2>
          {/* Two short lines, key numbers in bold. Real text, read in this order by screen readers. */}
          <p className="summary-proposal__text">
            {proposalLines(summary).map((line, lineIndex) => (
              <span key={lineIndex} className="summary-proposal__line">
                {line.map((piece, index) =>
                  typeof piece === 'string' ? piece : <strong key={index}>{piece.strong}</strong>
                )}{' '}
              </span>
            ))}
          </p>
        </div>
        <p className="summary-proposal__notice">
          <CalloutIcon kind="info" className="summary-proposal__icon" />
          <span>{PROPOSAL_NOTICE}</span>
        </p>
      </section>

      <section className="card" aria-labelledby="summary-hours">
        <h2 id="summary-hours" className="heading--with-intro">
          Where the hours would go
        </h2>
        <p className="section-intro">{teamIntro()}</p>
        {/* The same bars as the plan screen, read-only, on the same fixed scale. A summary only
            exists for a ready plan, so there's never an overflow or 160 line here. */}
        <div className="bars">
          <CapacityBar title="Today" segments={summary.bars.today} />
          <CapacityBar title="Proposed" segments={summary.bars.proposed} />
          {/* Explains the dashes, as on the plan screen, but with no "*" link: the summary has no
              "Where the numbers come from" section to point to. */}
          {summary.bars.proposed.some((segment) => segment.projected) && (
            <p className="bar-key">
              <span className="bar-key__swatch" aria-hidden="true" />
              Dashed outline: projected hours
            </p>
          )}
        </div>
      </section>

      <div className="card">
        <ChangesTable plan={summary} showSources />
      </div>

      <section className="card" aria-labelledby="summary-reason">
        <h2 id="summary-reason">The case for this plan</h2>
        {reason ? <p className="rationale-text">{reason}</p> : <p className="muted">{NO_REASON}</p>}
      </section>

      <section className="card" aria-labelledby="summary-unknowns">
        <h2 id="summary-unknowns">What we still need to find out</h2>
        <ul className="unknowns-list">
          {PLAN_UNKNOWNS.map((unknown) => (
            <li key={unknown.id}>{unknown.text}</li>
          ))}
        </ul>
      </section>

      <p className="provenance">{provenanceLine()}</p>

      <div className="actions">
        <SaveButton onClick={handleSave} saveState={saveState} flashKey={flashKey} />
        <button type="button" className="button button--secondary" onClick={onBack}>
          Back to edit
        </button>
        {/* Inside the bar, so the save message stays in view while scrolling. */}
        <SaveStatus saveState={saveState} onRetry={onRetrySave} flashKey={flashKey} />
      </div>
    </main>
  );
}
