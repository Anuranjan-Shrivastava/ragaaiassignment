import React from 'react';

interface PatientViewToggleProps {
  view: 'grid' | 'list';
  onToggle: (view: 'grid' | 'list') => void;
}

export function PatientViewToggle({ view, onToggle }: PatientViewToggleProps) {
  return (
    <div className="toggle-wrap" role="tablist" aria-label="Patient view switch">
      <button
        className={view === 'grid' ? 'is-active' : ''}
        onClick={() => onToggle('grid')}
        role="tab"
        aria-selected={view === 'grid'}
        type="button"
      >
        Grid View
      </button>
      <button
        className={view === 'list' ? 'is-active' : ''}
        onClick={() => onToggle('list')}
        role="tab"
        aria-selected={view === 'list'}
        type="button"
      >
        List View
      </button>
    </div>
  );
}
