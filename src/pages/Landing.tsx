import { useNavigate } from 'react-router-dom';
import { Building2, ShieldCheck, User } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-sky-50 flex flex-col">
      <header className="py-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Building2 className="w-10 h-10 text-teal-700" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Shri Ameya Hospital
          </h1>
        </div>
        <p className="text-gray-500 text-lg">Appointment Booking System</p>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl w-full">
          <button
            onClick={() => navigate('/admin')}
            className="group bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-left hover:shadow-lg hover:border-teal-300 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-teal-100 transition-colors">
              <ShieldCheck className="w-7 h-7 text-teal-700" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Admin Portal</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Manage doctors, book appointments, and view the daily schedule across all departments.
            </p>
          </button>

          <button
            onClick={() => navigate('/patient/login')}
            className="group bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-left hover:shadow-lg hover:border-sky-300 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sky-100 transition-colors">
              <User className="w-7 h-7 text-sky-700" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Patient Portal</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Sign up for a patient ID, log in with OTP verification, and view your upcoming appointments.
            </p>
          </button>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-gray-400">
        POC &middot; Shri Ameya Hospital &middot; 2026
      </footer>
    </div>
  );
}
