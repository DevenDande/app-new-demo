import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { store } from '../store';
import type { Appointment } from '../types';
import {
  Calendar,
  LogOut,
  Clock,
  User,
  Hash,
  Building2,
  Stethoscope,
} from 'lucide-react';

const STATUS_COLORS: Record<Appointment['status'], string> = {
  Scheduled: 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Moved: 'bg-amber-100 text-amber-800',
  Canceled: 'bg-red-100 text-red-800',
};

export default function PatientDashboard() {
  const { patient, logout } = useAuth();
  const navigate = useNavigate();
  const [, setTick] = useState(0);

  if (!patient) {
    navigate('/patient/login');
    return null;
  }

  const appointments = store
    .getAppointmentsByPatient(patient.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const doctors = store.getDoctors();
  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d]));

  function refresh() {
    setTick((t) => t + 1);
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-teal-700" />
            <div>
              <h1 className="text-lg font-semibold text-gray-900">My Appointments</h1>
              <p className="text-xs text-gray-500">
                {patient.name} &middot; {patient.id}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <button
          onClick={refresh}
          className="mb-6 text-sm text-sky-600 hover:text-sky-700 font-medium transition-colors"
        >
          Refresh appointments
        </button>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No appointments yet.</p>
            <p className="text-sm text-gray-400 mt-1">
              Ask the hospital admin to book an appointment for you.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {appointments.map((apt) => {
              const doc = doctorMap[apt.doctorId];
              return (
                <div
                  key={apt.id}
                  className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-400">{apt.id}</span>
                      <span
                        className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[apt.status]}`}
                      >
                        {apt.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-800 font-semibold">
                      <Hash className="w-3.5 h-3.5 text-teal-600" />
                      Token {apt.tokenNumber}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Stethoscope className="w-4 h-4 text-gray-400" />
                      {doc?.name ?? apt.doctorId}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-4 h-4 text-gray-400" />
                      {doc?.specialty ?? '-'}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {apt.shift === 'morning' ? '09:00 - 12:00' : '17:00 - 20:00'}
                    </div>
                  </div>

                  {apt.remark && (
                    <p className="mt-3 text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
                      Remark: {apt.remark}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
