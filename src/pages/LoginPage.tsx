import React, { useState } from 'react';
import { FirebaseError } from 'firebase/app';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

type AuthAction = 'login' | 'signup';

function mapFirebaseAuthError(error: unknown, action: AuthAction): string {
  if (!(error instanceof FirebaseError)) {
    return `Unable to ${action}. Please try again.`;
  }

  switch (error.code) {
    case 'auth/user-not-found':
      return action === 'login'
        ? 'No account found with this email. Please sign up first.'
        : 'No account found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please login with the correct password.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. If you are new, please sign up.';
    case 'auth/email-already-in-use':
      return action === 'signup'
        ? 'This email is already registered. Please login instead.'
        : 'This email is already registered. Please login.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least 6 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return error.message || `Unable to ${action}. Please try again.`;
  }
}

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, signup } = useAppContext();

  const authenticate = async (action: AuthAction) => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      const cleanedEmail = email.trim();

      if (action === 'login') {
        await login(cleanedEmail, password);
      } else {
        await signup(cleanedEmail, password);
      }

      navigate('/', { replace: true });
    } catch (firebaseError) {
      setError(mapFirebaseAuthError(firebaseError, action));
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await authenticate('login');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1>Healthcare Platform</h1>
        <p className="muted">Sign in to manage patients and analytics.</p>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="e.g. admin@healthflow.com"
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
        />
        {error ? <p className="error-text">{error}</p> : null}
        <div className="auth-actions">
          <button className="button" type="submit" disabled={isLoading}>
            {isLoading ? 'Please wait...' : 'Login'}
          </button>
          <button
            className="button secondary"
            type="button"
            disabled={isLoading}
            onClick={() => authenticate('signup')}
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
