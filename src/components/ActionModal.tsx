'use client';

import { X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

export interface CallbackRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  timeSlot: string;
  submittedAt: string;
}

interface ActionModalProps {
  mode: 'signin' | 'callback' | null;
  onClose: () => void;
  onSignedIn: (email: string) => void;
  onCallbackSaved: (record: CallbackRecord) => void;
  recentCallbacks: CallbackRecord[];
}

export function ActionModal({
  mode,
  onClose,
  onSignedIn,
  onCallbackSaved,
  recentCallbacks,
}: ActionModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState('Breaking out of tutorial loops');
  const [timeSlot, setTimeSlot] = useState('Weekday evenings (6–9 PM IST)');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [submittedRecord, setSubmittedRecord] = useState<CallbackRecord | null>(null);
  const [signInSuccess, setSignInSuccess] = useState(false);

  useEffect(() => {
    if (!mode) return;
    setErrors({});
    setSubmittedRecord(null);
    setSignInSuccess(false);
    setPassword('');
    const frame = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const isCallback = mode === 'callback';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; password?: string } = {};
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (isCallback && name.trim().length < 2) {
      nextErrors.name = 'Enter your full name.';
    }
    if (!emailValid) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!isCallback && password.trim().length < 6) {
      nextErrors.password = 'Enter at least 6 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (isCallback) {
      const record: CallbackRecord = {
        id: `DCG-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-3)}`,
        name: name.trim(),
        email: trimmedEmail,
        phone: phone.trim(),
        goal,
        timeSlot,
        submittedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      onCallbackSaved(record);
      setSubmittedRecord(record);
    } else {
      onSignedIn(trimmedEmail);
      setSignInSuccess(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/88 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dcg-modal-title"
        className="max-h-[90vh] w-full max-w-[500px] overflow-y-auto border border-[#00c97d] bg-[#072122] p-6"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
              {isCallback ? 'Admissions Inquiry' : 'Learner Portal'}
            </span>
            <h2 id="dcg-modal-title" className="mt-1 font-heading text-[24px] font-bold text-white">
              {isCallback ? 'Request a Callback' : 'Sign In to DCG'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black text-white transition-colors hover:border-[#00c97d]"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isCallback && submittedRecord ? (
          <div className="flex flex-col gap-5">
            <div className="border border-[#00c97d] bg-black p-4 text-[14px] text-[#b8c7c7]">
              <p className="font-semibold text-[#00c97d]">Callback request saved locally</p>
              <p className="mt-2">
                Reference <span className="font-mono text-white">{submittedRecord.id}</span> for{' '}
                <span className="text-white">{submittedRecord.name}</span>. Preferred window:{' '}
                {submittedRecord.timeSlot}.
              </p>
              <p className="mt-2 text-[13px] text-[#b8c7c7]">
                Note: This demo stores inquiries in your browser’s local storage without sending external emails.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRecord(null);
                  setName('');
                  setEmail('');
                  setPhone('');
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-5 py-2.5 text-[14px] font-semibold text-white hover:border-[#00c97d]"
              >
                Submit Another
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-5 py-2.5 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-[#072122]"
              >
                Done
              </button>
            </div>
          </div>
        ) : !isCallback && signInSuccess ? (
          <div className="flex flex-col gap-5">
            <div className="border border-[#00c97d] bg-black p-4 text-[14px] text-[#b8c7c7]">
              <p className="font-semibold text-[#00c97d]">Signed in</p>
              <p className="mt-2">
                Welcome back, <span className="text-white">{email.trim()}</span>. Your saved free courses and local
                callback history are synced to this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-6 py-2.5 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-[#072122]"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <p className="border border-[#b8c7c7]/22 bg-black px-3.5 py-2.5 text-[13px] text-[#b8c7c7]">
              {isCallback
                ? 'Share where you feel stuck. Inquiries are validated and stored locally in this demo session.'
                : 'Local session sign-in: enter any valid email and 6+ character password to save courses.'}
            </p>

            {isCallback && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="dcg-name" className="text-[14px] font-medium text-white">
                  Full name
                </label>
                <input
                  id="dcg-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  aria-invalid={Boolean(errors.name)}
                  className={`min-h-[44px] w-full border bg-black px-4 py-2.5 text-[14px] text-white placeholder:text-[#8a9a9a] ${
                    errors.name ? 'border-[#ff7a9c]' : 'border-[#b8c7c7]/22'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="text-[13px] text-[#ff7a9c]">
                    {errors.name}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="dcg-email" className="text-[14px] font-medium text-white">
                Email address
              </label>
              <input
                id="dcg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`min-h-[44px] w-full border bg-black px-4 py-2.5 text-[14px] text-white placeholder:text-[#8a9a9a] ${
                  errors.email ? 'border-[#ff7a9c]' : 'border-[#b8c7c7]/22'
                }`}
              />
              {errors.email && (
                <p role="alert" className="text-[13px] text-[#ff7a9c]">
                  {errors.email}
                </p>
              )}
            </div>

            {isCallback ? (
              <>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dcg-phone" className="text-[14px] font-medium text-white">
                    Phone number <span className="text-[#8a9a9a]">(optional)</span>
                  </label>
                  <input
                    id="dcg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="min-h-[44px] w-full border border-[#b8c7c7]/22 bg-black px-4 py-2.5 text-[14px] text-white placeholder:text-[#8a9a9a]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="dcg-goal" className="text-[14px] font-medium text-white">
                      Primary focus
                    </label>
                    <select
                      id="dcg-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="min-h-[44px] w-full border border-[#b8c7c7]/22 bg-black px-3 py-2.5 text-[14px] text-white"
                    >
                      <option value="Breaking out of tutorial loops">Tutorial loops</option>
                      <option value="Building systems & debugging depth">Systems & debugging</option>
                      <option value="Career transition with rigor">Career transition</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="dcg-slot" className="text-[14px] font-medium text-white">
                      Preferred window
                    </label>
                    <select
                      id="dcg-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="min-h-[44px] w-full border border-[#b8c7c7]/22 bg-black px-3 py-2.5 text-[14px] text-white"
                    >
                      <option value="Weekday evenings (6–9 PM IST)">Weekday evenings</option>
                      <option value="Weekday mornings (8–11 AM IST)">Weekday mornings</option>
                      <option value="Weekend afternoons (2–6 PM IST)">Weekend afternoons</option>
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="dcg-password" className="text-[14px] font-medium text-white">
                  Password
                </label>
                <input
                  id="dcg-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  aria-invalid={Boolean(errors.password)}
                  className={`min-h-[44px] w-full border bg-black px-4 py-2.5 text-[14px] text-white placeholder:text-[#8a9a9a] ${
                    errors.password ? 'border-[#ff7a9c]' : 'border-[#b8c7c7]/22'
                  }`}
                />
                {errors.password && (
                  <p role="alert" className="text-[13px] text-[#ff7a9c]">
                    {errors.password}
                  </p>
                )}
              </div>
            )}

            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:bg-black"
              >
                {isCallback ? 'Save Callback Request' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-5 py-2.5 text-[14px] font-semibold text-[#b8c7c7] hover:border-[#00c97d] hover:text-white"
              >
                Cancel
              </button>
            </div>

            {isCallback && recentCallbacks.length > 0 && (
              <div className="mt-3 border-t border-[#b8c7c7]/22 pt-4">
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#b8c7c7]">
                  Recent saved requests ({recentCallbacks.length})
                </p>
                <div className="flex flex-col gap-2">
                  {recentCallbacks.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 border border-[#b8c7c7]/22 bg-black px-3 py-2 text-[13px]"
                    >
                      <span className="truncate text-white">
                        {item.name} · {item.goal}
                      </span>
                      <span className="shrink-0 font-mono text-[12px] text-[#00c97d]">{item.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
