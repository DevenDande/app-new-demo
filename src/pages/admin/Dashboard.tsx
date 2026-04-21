import { useState } from 'react';
import { store } from '../../store';
import type { Appointment } from '../../types';
import {
  Calendar,
  Filter,
  Hash,
  Clock,
  User,
  Stethoscope,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ArrowRightLeft,
} from 'lucide-react';

const STATUS_COLORS: Record<Appointment['status'], string> = {
  Scheduled: 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Moved: 'bg-amber-100 text-amber-800',
  Canceled: 'bg-red-100 text-red-800',
};

const STATUS_ICONS: Record<Appointment['status'], typeof CheckCircle2> = {
  Scheduled: Clock,
  Completed: CheckCircle2,
  Moved: ArrowRightLeft,
  Canceled: XCircle,
};

export default function Dashboard() {
  const doctors = store.getDoctors();
  const patients = store.getPatients();
  const patientMap = Object.fromEntries(patients.map((p) => [p.id, p]));
  const doctorMap = Object.fromEntries(doctors.map((d) => [d.id, d]));

  const today = new Date().toISOString().split('T')[0];
  const [filterDoctor, setFilterDoctor] = useState('');
  const [filterDate, setFilterDate] = useState(today);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<Appointment['status']>('Scheduled');
  const [editRemark, setEditRemark] = useState('');
  const [editError, setEditError] = useState('');
  const [, setTick] = useState(0);

  const allAppointments = store.getAppointments();
  const filtered = allAppointments
    .filter((a) => (!filterDoctor || a.doctorId === filterDoctor))
    .filter((a) => (!filterDate || a.date === filterDate))
    .sort((a, b) => a.tokenNumber - b.tokenNumber);

  function startEdit(apt: Appointment) {
    setEditingId(apt.id);
    setEditStatus(apt.status);
    setEditRemark(apt.remark);
    setEditError('');
  }

  function saveEdit() {
    if (!editingId) return;
    try {
      store.updateAppointment(editingId, editStatus, editRemark);
      setEditingId(null);
      setTick((t) => t + 1);
    } catch (err: unknown) {
      setEditError(err instanceof Error ? err.message : 'Update failed');
    }
  }

  const scheduled = allAppointments.filter((a) => a.status === 'Scheduled').length;
  const completed = allAppointments.filter((a) => a.status === 'Completed').length;
  const canceled = allAppointments.filter((a) => a.status === 'Canceled').length;

  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Appointments Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8">View and manage all appointments</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Scheduled', count: scheduled, color: 'text-sky-700', bg: 'bg-sky-50' },
          { label: 'Completed', count: completed, color: 'text-emerald-700', bg: 'bg-emerald-50' },
          { label: 'Canceled', count: canceled, color: 'text-red-700', bg: 'bg-red-50' },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.bg} rounded-xl p-4 border border-gray-100`}
          >
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-4 border-b border-gray-100 flex flex-wrap items-center gap-4">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filterDoctor}
            onChange={(e) => setFilterDoctor(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
          >
            <option value="">All Doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
          />
          <button
            onClick={() => {
              setFilterDoctor('');
              setFilterDate('');
            }}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Clear filters
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No appointments match the current filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-4 py-3 font-medium text-gray-500">Token</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Patient</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Doctor</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Date</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Shift</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Status</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((apt) => {
                  const doc = doctorMap[apt.doctorId];
                  const pat = patientMap[apt.patientId];
                  const StatusIcon = STATUS_ICONS[apt.status];
                  const isEditing = editingId === apt.id;

                  return (
                    <tr
                      key={apt.id}
                      className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-teal-700">
                          <Hash className="w-3.5 h-3.5" />
                          {apt.tokenNumber}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {pat?.name ?? apt.patientId}
                            </p>
                            <p className="text-xs text-gray-400">{apt.patientId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-gray-400" />
                          {doc?.name ?? apt.doctorId}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-700">{apt.date}</td>
                      <td className="px-4 py-3">
                        <span className="capitalize text-gray-700">
                          {apt.shift === 'morning' ? '9AM-12PM' : '5PM-8PM'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {isEditing ? (
                          <select
                            value={editStatus}
                            onChange={(e) =>
                              setEditStatus(e.target.value as Appointment['status'])
                            }
                            className="text-xs border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-teal-500 outline-none"
                          >
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                            <option value="Moved">Moved</option>
                            <option value="Canceled">Canceled</option>
                          </select>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[apt.status]}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {apt.status}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={editRemark}
                              onChange={(e) => setEditRemark(e.target.value)}
                              placeholder="Remark (required for Moved/Canceled)"
                              className="w-full text-xs border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-teal-500 outline-none"
                            />
                            {editError && (
                              <p className="flex items-center gap-1 text-xs text-red-600">
                                <AlertCircle className="w-3 h-3" />
                                {editError}
                              </p>
                            )}
                            <div className="flex gap-2">
                              <button
                                onClick={saveEdit}
                                className="text-xs bg-teal-600 text-white px-3 py-1 rounded-md hover:bg-teal-700 transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => startEdit(apt)}
                            className="text-xs text-teal-600 hover:text-teal-700 font-medium transition-colors"
                          >
                            Modify
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
