import React from 'react';
import './StageTracker.css';

const STAGES = ['Source', 'Develop', 'Produce', 'Inspect', 'Ship', 'Delivered'];

/**
 * The recurring visual signature of the site: a real production-stage
 * tracker, not a decorative numbered list. Used on the homepage to explain
 * the process, and reused functionally in the buyer dashboard to show an
 * order's live status.
 */
export default function StageTracker({ currentStage, compact = false }) {
  const currentIndex = currentStage ? STAGES.indexOf(currentStage) : -1;

  return (
    <div className={`stage-tracker ${compact ? 'stage-tracker--compact' : ''}`}>
      {STAGES.map((stage, i) => {
        const isDone = currentIndex > -1 && i < currentIndex;
        const isActive = i === currentIndex;
        return (
          <div
            key={stage}
            className={`stage-tracker__item ${isDone ? 'is-done' : ''} ${isActive ? 'is-active' : ''}`}
          >
            <div className="stage-tracker__node">
              {isDone ? '✓' : i + 1}
            </div>
            <span className="stage-tracker__label">{stage}</span>
            {i < STAGES.length - 1 && <div className="stage-tracker__line" />}
          </div>
        );
      })}
    </div>
  );
}

export { STAGES };
