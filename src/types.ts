export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  shifts: {
    morning: string;
    evening: string;
  };
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
}

export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Moved' | 'Canceled';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  shift: 'morning' | 'evening';
  tokenNumber: number;
  status: AppointmentStatus;
  remark: string;
}
