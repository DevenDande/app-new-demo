import type { Doctor, Patient, Appointment } from './types';

const doctors: Doctor[] = [
  {
    id: 'DOC-001',
    name: 'Dr. Priya Sharma',
    specialty: 'General Medicine',
    shifts: { morning: '09:00-12:00', evening: '17:00-20:00' },
  },
  {
    id: 'DOC-002',
    name: 'Dr. Rajesh Patel',
    specialty: 'Orthopedics',
    shifts: { morning: '09:00-12:00', evening: '17:00-20:00' },
  },
  {
    id: 'DOC-003',
    name: 'Dr. Anita Desai',
    specialty: 'Pediatrics',
    shifts: { morning: '09:00-12:00', evening: '17:00-20:00' },
  },
];

let patientCounter = 1002;

const patients: Patient[] = [
  { id: 'SAH-1001', name: 'Amit Kumar', phone: '9876543210' },
  { id: 'SAH-1002', name: 'Sunita Verma', phone: '9876543211' },
];

let appointmentCounter = 1;

const appointments: Appointment[] = [
  {
    id: 'APT-001',
    patientId: 'SAH-1001',
    doctorId: 'DOC-001',
    date: '2026-04-21',
    shift: 'morning',
    tokenNumber: 1,
    status: 'Scheduled',
    remark: '',
  },
];

const otpStore: Record<string, string> = {};

export const store = {
  getDoctors: () => [...doctors],

  getDoctorById: (id: string) => doctors.find((d) => d.id === id),

  addDoctor: (name: string, specialty: string): Doctor => {
    const id = `DOC-${String(doctors.length + 1).padStart(3, '0')}`;
    const doc: Doctor = {
      id,
      name,
      specialty,
      shifts: { morning: '09:00-12:00', evening: '17:00-20:00' },
    };
    doctors.push(doc);
    return doc;
  },

  getPatients: () => [...patients],

  getPatientById: (id: string) => patients.find((p) => p.id === id),

  addPatient: (name: string, phone: string): Patient => {
    patientCounter++;
    const id = `SAH-${patientCounter}`;
    const patient: Patient = { id, name, phone };
    patients.push(patient);
    return patient;
  },

  getAppointments: () => [...appointments],

  getAppointmentsByDoctor: (doctorId: string, date?: string) =>
    appointments.filter(
      (a) => a.doctorId === doctorId && (!date || a.date === date)
    ),

  getAppointmentsByPatient: (patientId: string) =>
    appointments.filter((a) => a.patientId === patientId),

  bookAppointment: (
    patientId: string,
    doctorId: string,
    date: string,
    shift: 'morning' | 'evening'
  ): Appointment => {
    const bookingsForSession = appointments.filter(
      (a) =>
        a.doctorId === doctorId && a.date === date && a.shift === shift
    );

    const nextToken =
      bookingsForSession.length > 0
        ? Math.max(...bookingsForSession.map((a) => a.tokenNumber)) + 1
        : 1;

    appointmentCounter++;
    const apt: Appointment = {
      id: `APT-${String(appointmentCounter).padStart(3, '0')}`,
      patientId,
      doctorId,
      date,
      shift,
      tokenNumber: nextToken,
      status: 'Scheduled',
      remark: '',
    };
    appointments.push(apt);
    return apt;
  },

  updateAppointment: (
    id: string,
    status: Appointment['status'],
    remark: string
  ): Appointment | null => {
    const apt = appointments.find((a) => a.id === id);
    if (!apt) return null;

    if ((status === 'Moved' || status === 'Canceled') && !remark.trim()) {
      throw new Error('Remark is mandatory when status is Moved or Canceled');
    }

    apt.status = status;
    apt.remark = remark;
    return { ...apt };
  },

  generateOtp: (patientId: string): string | null => {
    const patient = patients.find((p) => p.id === patientId);
    if (!patient) return null;
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    otpStore[patientId] = otp;
    console.log(`[OTP] Patient ${patientId} (${patient.name}): ${otp}`);
    return otp;
  },

  verifyOtp: (patientId: string, otp: string): boolean => {
    if (otpStore[patientId] === otp) {
      delete otpStore[patientId];
      return true;
    }
    return false;
  },
};
