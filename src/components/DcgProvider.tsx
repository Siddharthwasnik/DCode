'use client';

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import type { CallbackRecord } from './ActionModal';

const STORAGE_EMAIL = 'dcg_signed_in_email';
const STORAGE_SAVED_COURSES = 'dcg_saved_courses';
const STORAGE_CALLBACKS = 'dcg_callback_requests';

interface DcgContextValue {
  signedInEmail: string | null;
  savedCourseIds: string[];
  callbackRecords: CallbackRecord[];
  modalMode: 'signin' | 'callback' | null;
  openModal: (mode: 'signin' | 'callback') => void;
  closeModal: () => void;
  signIn: (email: string) => void;
  signOut: () => void;
  toggleSaveCourse: (courseId: string) => void;
  saveCallback: (record: CallbackRecord) => void;
}

const DcgContext = createContext<DcgContextValue | null>(null);

export function DcgProvider({ children }: { children: ReactNode }) {
  const [modalMode, setModalMode] = useState<'signin' | 'callback' | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [savedCourseIds, setSavedCourseIds] = useState<string[]>([]);
  const [callbackRecords, setCallbackRecords] = useState<CallbackRecord[]>([]);

  // Hydrate persisted client preferences after mount to prevent SSR mismatch
  useEffect(() => {
    try {
      const email = window.localStorage.getItem(STORAGE_EMAIL);
      if (email) setSignedInEmail(email);

      const saved = window.localStorage.getItem(STORAGE_SAVED_COURSES);
      if (saved) setSavedCourseIds(JSON.parse(saved));

      const callbacks = window.localStorage.getItem(STORAGE_CALLBACKS);
      if (callbacks) setCallbackRecords(JSON.parse(callbacks));
    } catch {
      // ignore storage errors
    }
  }, []);

  const openModal = useCallback((mode: 'signin' | 'callback') => {
    setModalMode(mode);
  }, []);

  const closeModal = useCallback(() => {
    setModalMode(null);
  }, []);

  const signIn = useCallback((email: string) => {
    setSignedInEmail(email);
    try {
      window.localStorage.setItem(STORAGE_EMAIL, email);
    } catch {
      // ignore storage errors
    }
  }, []);

  const signOut = useCallback(() => {
    setSignedInEmail(null);
    try {
      window.localStorage.removeItem(STORAGE_EMAIL);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleSaveCourse = useCallback((courseId: string) => {
    setSavedCourseIds((prev) => {
      const next = prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId];
      try {
        window.localStorage.setItem(STORAGE_SAVED_COURSES, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const saveCallback = useCallback((record: CallbackRecord) => {
    setCallbackRecords((prev) => {
      const next = [record, ...prev].slice(0, 10);
      try {
        window.localStorage.setItem(STORAGE_CALLBACKS, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return (
    <DcgContext.Provider
      value={{
        signedInEmail,
        savedCourseIds,
        callbackRecords,
        modalMode,
        openModal,
        closeModal,
        signIn,
        signOut,
        toggleSaveCourse,
        saveCallback,
      }}
    >
      {children}
    </DcgContext.Provider>
  );
}

export function useDcg() {
  const ctx = useContext(DcgContext);
  if (!ctx) throw new Error('useDcg must be used inside DcgProvider');
  return ctx;
}
