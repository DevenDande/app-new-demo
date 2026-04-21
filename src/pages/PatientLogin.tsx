import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { KeyRound, ArrowLeft, AlertCircle } from 'lucide-react';

export default function PatientLogin() {
  const navigate = useNavigate();
  const { requestOtp, verifyOtp } = useAuth();

  const [patientId, setPatientId] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');

  function handleRequestOtp(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const id = patientId.trim().toUpperCase();
    if (!id) return;

    const ok = requestOtp(id);
    if (ok) {
      setOtpSent(true);
    } else {
      setError('Patient ID not found. Please sign up first.');
    }
  }

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const ok = verifyOtp(patientId.trim().toUpperCase(), otp.trim());
    if (ok) {
      navigate('/patient/dashboard');
    } else {
      setError('Invalid OTP. Check your console for the code.');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-teal-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 bg-sky-50 rounded-xl flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-sky-700" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Patient Login</h1>
              <p className="text-sm text-gray-500">OTP-based authentication</p>
            </div>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Patient ID
                </label>
                <input
                  type="text"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="e.g. SAH-1001"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-shadow"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-sky-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors"
              >
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
                OTP sent to console. Check your browser's developer console (F12) for the 4-digit code.
              </p>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="4-digit code"
                  maxLength={4}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-center tracking-[0.5em] font-mono text-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-shadow"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-sky-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors"
              >
                Verify &amp; Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                  setError('');
                }}
                className="w-full text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Use a different Patient ID
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Don't have an ID?{' '}
              <Link to="/patient/signup" className="text-sky-600 hover:text-sky-700 font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
