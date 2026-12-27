import { FormEvent, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { LogOut, X } from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  user: UserProfile | null;
}

export function AuthModal({ open, onClose, user }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/popup-closed-by-user') return 'Sign-in window was closed before completing.';
    if (code === 'auth/operation-not-allowed') {
      return 'Enable this sign-in method in Firebase Console (Authentication → Sign-in method) for project e-larning-33091.';
    }
    if (code === 'auth/unauthorized-domain') {
      return 'Add this preview domain under Firebase Console → Authentication → Settings → Authorized domains.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password') {
      return 'Incorrect email or password. Try again.';
    }
    if (code === 'auth/email-already-in-use') {
      return 'An account with this email already exists. Switch to Sign In.';
    }
    if (code === 'auth/weak-password') {
      return 'Password must be at least 6 characters.';
    }
    return err instanceof Error ? err.message : 'Unable to complete authentication.';
  };

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) {
          await updateProfile(cred.user, { displayName: name.trim() });
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      setPassword('');
      onClose();
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    try {
      await signOut(auth);
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#E4E4E7] p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close account modal"
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          <div>
            <p className="text-xs text-[#71717A]">Signed in</p>
            <h2 id="auth-modal-title" className="mt-2 font-display text-2xl font-semibold text-[#18181B]">
              {user.displayName}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">{user.email}</p>

            <div className="mt-6 pt-6 border-t border-[#E4E4E7] flex flex-col gap-3">
              <p className="text-xs text-[#71717A] leading-relaxed">
                Your enrollments and lesson progress are linked to this Firebase account.
              </p>
              <button
                onClick={handleSignOut}
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer disabled:opacity-60"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2 id="auth-modal-title" className="font-display text-2xl font-semibold text-[#18181B]">
              {mode === 'signin' ? 'Sign in to Fieldnote' : 'Create your account'}
            </h2>
            <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
              Save your course enrollments, order receipts, and lesson progress across devices.
            </p>

            <button
              onClick={handleGoogle}
              disabled={busy}
              className="mt-6 w-full px-4 py-2.5 border border-[#E4E4E7] bg-white text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer disabled:opacity-60"
            >
              Continue with Google
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-[#71717A]">
              <span className="h-px flex-1 bg-[#E4E4E7]" />
              <span>or use email</span>
              <span className="h-px flex-1 bg-[#E4E4E7]" />
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-medium text-[#52525B] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 leading-relaxed">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full px-4 py-2.5 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-5 text-center text-xs text-[#52525B]">
              {mode === 'signin' ? (
                <>
                  New here?{' '}
                  <button
                    onClick={() => {
                      setMode('signup');
                      setError('');
                    }}
                    className="font-medium text-[#0F4C3A] underline underline-offset-4 cursor-pointer"
                  >
                    Create an account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => {
                      setMode('signin');
                      setError('');
                    }}
                    className="font-medium text-[#0F4C3A] underline underline-offset-4 cursor-pointer"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
