import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { patients as initialPatients } from '../data/patients';
import { Patient } from '../types';

type ViewMode = 'grid' | 'list';

interface User {
  name: string;
  role: string;
}

interface AppState {
  authReady: boolean;
  isAuthenticated: boolean;
  user: User | null;
  patients: Patient[];
  patientView: ViewMode;
  notificationsEnabled: boolean;
}

type Action =
  | { type: 'SET_AUTH_READY'; payload: boolean }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_PATIENT_VIEW'; payload: ViewMode }
  | { type: 'SET_NOTIFICATIONS_ENABLED'; payload: boolean };

interface AppContextValue extends AppState {
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setPatientView: (view: ViewMode) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
}

const initialState: AppState = {
  authReady: false,
  isAuthenticated: false,
  user: null,
  patients: initialPatients,
  patientView: 'grid',
  notificationsEnabled: false,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_AUTH_READY':
      return { ...state, authReady: action.payload };
    case 'LOGIN':
      return { ...state, isAuthenticated: true, user: action.payload };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, user: null };
    case 'SET_PATIENT_VIEW':
      return { ...state, patientView: action.payload };
    case 'SET_NOTIFICATIONS_ENABLED':
      return { ...state, notificationsEnabled: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser?.email) {
        dispatch({
          type: 'LOGIN',
          payload: { name: firebaseUser.email, role: 'Operations Manager' },
        });
      } else {
        dispatch({ type: 'LOGOUT' });
      }
      dispatch({ type: 'SET_AUTH_READY', payload: true });
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      login: async (email: string, password: string) => {
        await signInWithEmailAndPassword(auth, email, password);
      },
      signup: async (email: string, password: string) => {
        await createUserWithEmailAndPassword(auth, email, password);
      },
      logout: async () => {
        await signOut(auth);
      },
      setPatientView: (view) => dispatch({ type: 'SET_PATIENT_VIEW', payload: view }),
      setNotificationsEnabled: (enabled) =>
        dispatch({ type: 'SET_NOTIFICATIONS_ENABLED', payload: enabled }),
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
