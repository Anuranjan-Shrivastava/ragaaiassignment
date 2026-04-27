import React from 'react';
import { useAppContext } from '../context/AppContext';

export function DashboardPage() {
  const { patients, notificationsEnabled } = useAppContext();

  const stableCount = patients.filter((patient) => patient.status === 'Stable').length;
  const attentionCount = patients.filter((patient) => patient.status === 'Needs Attention').length;
  const criticalCount = patients.filter((patient) => patient.status === 'Critical').length;

  return (
    <div className="page-grid">
      <article className="card metric">
        <h2>Total Patients</h2>
        <p>{patients.length}</p>
      </article>
      <article className="card metric">
        <h2>Stable</h2>
        <p>{stableCount}</p>
      </article>
      <article className="card metric">
        <h2>Needs Attention</h2>
        <p>{attentionCount}</p>
      </article>
      <article className="card metric">
        <h2>Critical</h2>
        <p>{criticalCount}</p>
      </article>
      <article className="card full">
        <h2>Operations Snapshot</h2>
        <p className="muted">
          Notification service status:{' '}
          <strong>{notificationsEnabled ? 'Enabled' : 'Disabled'}</strong>
        </p>
        <p className="muted">
          Use the analytics page to trigger a working local notification through the registered service worker.
        </p>
      </article>
    </div>
  );
}
