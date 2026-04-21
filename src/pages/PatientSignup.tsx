import { useState } from 'react';
import { Link } from 'react-router-dom';
import { store } from '../store';
import { UserPlus, ArrowLeft, Copy, Check } from 'lucide-react';

export default function PatientSignup() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [newId, setNewId] = useState('');
  const [copied, setCopied] = useState(false);

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const patient = store.addPatient(name.trim(), phone.trim());
    setNewId(patient.id);
  }

  function handleCopy() {
    navigator.clipboard.writeText(newId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-teal-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link
          to="/patient/login"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 bg-teal-50 rounded-xl flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-teal-700" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Patient Registration</h1>
              <p className="text-sm text-gray-500">Get your Shri Ameya Hospital ID</p>
            </div>
          </div>

          {!newId ? (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
              >
                Register
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <p className="text-sm text-emerald-700 font-medium mb-2">Registration Successful</p>
                <p className="text-sm text-gray-600 mb-4">Your Patient ID:</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-bold text-gray-900 font-mono tracking-wider">
                    {newId}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 rounded-md hover:bg-emerald-100 transition-colors"
                    title="Copy ID"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Save this ID. You will need it to log in and book appointments.
              </p>
              <Link
                to="/patient/login"
                className="inline-block bg-sky-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors"
              >
                Proceed to Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
