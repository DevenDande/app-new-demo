import { useState } from 'react';
import { store } from '../../store';
import { CalendarPlus, CheckCircle2, AlertCircle } from 'lucide-react';

export default function BookAppointment() {
  const doctors = store.getDoctors();
  const patients = store.getPatients();

  const today = new Date().toISOString().split('T')[0];

  const [patientId, setPatientId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState(today);
  const [shift, setShift] = useState<'morning' | 'evening'>('morning');
  const [result, setResult] = useState<{ token: number; id: string } | null>(null);
  const [error, setError] = useState('');

  function handleBook(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!patientId || !doctorId || !date) {
      setError('All fields are required.');
      return;
    }

    try {
      const apt = store.bookAppointment(patientId, doctorId, date, shift);
      setResult({ token: apt.tokenNumber, id: apt.id });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Booking failed');
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Book Appointment</h1>
      <p className="text-sm text-gray-500 mb-8">
        Schedule a new appointment with FIFO token assignment
      </p>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <CalendarPlus className="w-5 h-5 text-teal-600" />
          <h2 className="text-base font-semibold text-gray-900">New Appointment</h2>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {result && (
          <div className="mb-5 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-sm text-emerald-800 font-medium">Appointment Booked</p>
            <p className="text-2xl font-bold text-emerald-900 my-1">Token #{result.token}</p>
            <p className="text-xs text-emerald-700 font-mono">{result.id}</p>
          </div>
        )}

        <form onSubmit={handleBook} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Patient</label>
            <select
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow bg-white"
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Doctor</label>
            <select
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow bg-white"
            >
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} - {d.specialty}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={today}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Shift</label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as 'morning' | 'evening')}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow bg-white"
              >
                <option value="morning">Morning (09:00 - 12:00)</option>
                <option value="evening">Evening (17:00 - 20:00)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
