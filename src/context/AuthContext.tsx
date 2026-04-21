import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Patient } from '../types';
import { store } from '../store';

interface AuthState {
  role: 'admin' | 'patient' | null;
  patient: Patient | null;
}

interface AuthContextValue extends AuthState {
  loginAsAdmin: () => void;
  requestOtp: (patientId: string) => boolean;
  verifyOtp: (patientId: string, otp: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({ role: null, patient: null });

  const loginAsAdmin = useCallback(() => {
    setAuth({ role: 'admin', patient: null });
  }, []);

  const requestOtp = useCallback((patientId: string) => {
    const otp = store.generateOtp(patientId);
    return otp !== null;
  }, []);

  const verifyOtp = useCallback((patientId: string, otp: string) => {
    const valid = store.verifyOtp(patientId, otp);
    if (valid) {
      const patient = store.getPatientById(patientId);
      if (patient) {
        setAuth({ role: 'patient', patient });
        return true;
      }
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setAuth({ role: null, patient: null });
  }, []);

  return (
    <AuthContext.Provider value={{ ...auth, loginAsAdmin, requestOtp, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
