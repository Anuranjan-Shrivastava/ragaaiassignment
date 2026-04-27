import React from 'react';
import { PatientViewToggle } from '../components/PatientViewToggle';
import { useAppContext } from '../context/AppContext';

function getStatusClass(status: string) {
  if (status === 'Critical') return 'status critical';
  if (status === 'Needs Attention') return 'status attention';
  return 'status stable';
}

export function PatientDetailsPage() {
  const { patients, patientView, setPatientView } = useAppContext();

  return (
    <div>
      <div className="section-header">
        <h2>Patient Details</h2>
        <PatientViewToggle view={patientView} onToggle={setPatientView} />
      </div>

      {patientView === 'grid' ? (
        <div className="patient-grid">
          {patients.map((patient) => (
            <article className="card patient-card" key={patient.id}>
              <div className="patient-head">
                <h3>{patient.name}</h3>
                <span className={getStatusClass(patient.status)}>{patient.status}</span>
              </div>
              <p className="muted">ID: {patient.id}</p>
              <p>Diagnosis: {patient.diagnosis}</p>
              <p>Doctor: {patient.doctor}</p>
              <p>Age: {patient.age}</p>
              <p>Room: {patient.room}</p>
              <p className="muted">Last Visit: {patient.lastVisit}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="patient-list">
          <div className="patient-list-head">
            <span>Name</span>
            <span>Diagnosis</span>
            <span>Doctor</span>
            <span>Status</span>
            <span>Room</span>
          </div>
          {patients.map((patient) => (
            <div className="patient-list-row" key={patient.id}>
              <span>{patient.name}</span>
              <span>{patient.diagnosis}</span>
              <span>{patient.doctor}</span>
              <span className={getStatusClass(patient.status)}>{patient.status}</span>
              <span>{patient.room}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
