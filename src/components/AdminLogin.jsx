import React, { useState } from 'react';
import { Lock, Mail, KeyRound, AlertCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js';

export default function AdminLogin({ onLoginSuccess, onDemoBypass }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setErrorMsg(
        'Supabase environment variables are not configured yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.'
      );
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(error.message || 'Invalid email or password.');
      } else if (data?.session && onLoginSuccess) {
        onLoginSuccess(data.session.user);
      }
    } catch {
      setErrorMsg('Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section admin-section">
      <div className="container">
        <div className="login-card">
          <div className="login-icon-badge">
            <Lock size={24} />
          </div>

          <h1 className="login-title">Admin Sign In</h1>
          <p className="login-subtitle">
            Sign in with your Supabase admin credentials to upload photos,
            certificates, projects, and resume files.
          </p>

          {errorMsg && (
            <div className="login-error-box" role="alert">
              <AlertCircle size={17} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form className="login-form" onSubmit={handleSignIn}>
            <div className="form-group">
              <label htmlFor="admin-email">Admin Email</label>
              <div className="input-with-icon">
                <Mail size={16} />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="admin-password">Password</label>
              <div className="input-with-icon">
                <KeyRound size={16} />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary login-submit-btn"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>

          {!isSupabaseConfigured && onDemoBypass && (
            <div className="login-local-note">
              <p>
                Previewing locally without Supabase keys? You can test the
                UI locally, but remember to connect Supabase before going live.
              </p>
              <button
                type="button"
                className="btn btn-secondary admin-small-btn"
                onClick={onDemoBypass}
              >
                Preview Local UI
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
