import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

function getStatusClass(status: string) {
  if (status === 'Critical') return 'status critical';
  if (status === 'Needs Attention') return 'status attention';
  return 'status stable';
}

export function AnalyticsPage() {
  const { patients, setNotificationsEnabled } = useAppContext();
  const [message, setMessage] = useState('');

  const statusSummary = patients.reduce<Record<string, number>>((acc, patient) => {
    acc[patient.status] = (acc[patient.status] || 0) + 1;
    return acc;
  }, {});

  const enableAndTestNotification = async () => {
    if (!('serviceWorker' in navigator) || !('Notification' in window)) {
      setMessage('Notifications are not supported in this browser.');
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      setMessage('Please allow notification permission to test alerts.');
      return;
    }

    const registration = await navigator.serviceWorker.ready;
    registration.showNotification('HealthFlow Alert', {
      body: '3 patients need attention in the next 2 hours.',
      icon: '/logo192.png',
      badge: '/logo192.png',
      tag: 'health-alert',
    });

    setNotificationsEnabled(true);
    setMessage('Notification sent. Check your system notifications.');
  };

  return (
    <div className="analytics-layout">
      <article className="card">
        <h2>Status Distribution</h2>
        <div className="status-list">
          {Object.entries(statusSummary).map(([status, count]) => (
            <div className="status-item" key={status}>
              <span className={getStatusClass(status)}>{status}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="card">
        <h2>Notification Center</h2>
        <p className="muted">
          Trigger a sample local notification through service worker to simulate operational alerts.
        </p>
        <button className="button" type="button" onClick={enableAndTestNotification}>
          Enable & Send Test Notification
        </button>
        {message ? <p className="muted">{message}</p> : null}
      </article>
    </div>
  );
}
