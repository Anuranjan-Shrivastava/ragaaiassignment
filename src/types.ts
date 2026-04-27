export type PatientStatus = 'Stable' | 'Needs Attention' | 'Critical';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  diagnosis: string;
  doctor: string;
  lastVisit: string;
  status: PatientStatus;
  room: string;
}
