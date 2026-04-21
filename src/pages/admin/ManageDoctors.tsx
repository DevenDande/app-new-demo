import { useState } from 'react';
import { store } from '../../store';
import { Stethoscope, Plus, Clock } from 'lucide-react';

export default function ManageDoctors() {
  const [name, setName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [, setTick] = useState(0);

  const doctors = store.getDoctors();

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !specialty.trim()) return;
    store.addDoctor(name.trim(), specialty.trim());
    setName('');
    setSpecialty('');
    setTick((t) => t + 1);
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Manage Doctors</h1>
      <p className="text-sm text-gray-500 mb-8">Add doctors and view the current roster</p>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8">
        <h2 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-teal-600" />
          Add New Doctor
        </h2>
        <form onSubmit={handleAdd} className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Full Name"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Specialty</label>
            <input
              type="text"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="e.g. Cardiology"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow"
            />
          </div>
          <button
            type="submit"
            className="bg-teal-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
          >
            Add Doctor
          </button>
        </form>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5 text-teal-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{doc.name}</p>
                <p className="text-xs text-gray-500">{doc.specialty}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 mb-2 font-mono">{doc.id}</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                Morning: {doc.shifts.morning}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                Evening: {doc.shifts.evening}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
