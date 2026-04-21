import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import PatientLogin from './pages/PatientLogin';
import PatientSignup from './pages/PatientSignup';
import PatientDashboard from './pages/PatientDashboard';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import ManagePatients from './pages/admin/ManagePatients';
import BookAppointment from './pages/admin/BookAppointment';

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { role, loginAsAdmin } = useAuth();
  if (role !== 'admin') {
    loginAsAdmin();
  }
  return <>{children}</>;
}

function PatientGuard({ children }: { children: React.ReactNode }) {
  const { role } = useAuth();
  if (role !== 'patient') {
    return <Navigate to="/patient/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />

          {/* Patient routes */}
          <Route path="/patient/login" element={<PatientLogin />} />
          <Route path="/patient/signup" element={<PatientSignup />} />
          <Route
            path="/patient/dashboard"
            element={
              <PatientGuard>
                <PatientDashboard />
              </PatientGuard>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <AdminGuard>
                <AdminLayout />
              </AdminGuard>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="doctors" element={<ManageDoctors />} />
            <Route path="patients" element={<ManagePatients />} />
            <Route path="book" element={<BookAppointment />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
