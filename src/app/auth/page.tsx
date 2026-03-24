'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Sparkles, Mail, Lock, User, ArrowRight, Phone } from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { cn } from '@/lib/utils';

export default function AuthPage() {
  const router = useRouter();
  const { login, signup } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      if (!form.email || !form.password) {
        setError('Please fill in all fields');
        return;
      }
    } else {
      if (!form.name || !form.email || !form.password) {
        setError('Please fill in all required fields');
        return;
      }
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
    }

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await signup(form.name, form.email, form.password, form.phone);
      }
      router.replace('/');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(160deg, #fdf2f8 0%, #fce7f3 40%, #fff 100%)' }}>
      {/* Top Illustration */}
      <div className="flex-shrink-0 px-6 pt-12 pb-6 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-3xl gradient-pink flex items-center justify-center mb-4 shadow-lg pink-glow">
          <Sparkles size={30} className="text-white" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">BaddieBlush</h1>
        <p className="text-sm text-gray-400 mt-1">Beauty at your fingertips</p>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-start justify-center px-5">
        <div className="w-full bg-white rounded-3xl card-shadow p-6 pb-8">
          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
            <button
              id="tab-login"
              onClick={() => { setMode('login'); setError(''); }}
              className={cn(
                'flex-1 py-2 rounded-xl text-sm font-bold transition-all duration-200',
                mode === 'login' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400'
              )}
            >
              Sign In
            </button>
            <button
              id="tab-signup"
              onClick={() => { setMode('signup'); setError(''); }}
              className={cn(
                'flex-1 py-2 rounded-xl text-sm font-bold transition-all duration-200',
                mode === 'signup' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-400'
              )}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name - signup only */}
            {mode === 'signup' && (
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Full Name *</label>
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                  <User size={16} className="text-gray-400 shrink-0" />
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Priya Kapoor"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
                    autoComplete="name"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Email *</label>
              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                <Mail size={16} className="text-gray-400 shrink-0" />
                <input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Phone - signup only */}
            {mode === 'signup' && (
              <div>
                <label className="text-xs font-semibold text-gray-500 mb-1 block">Phone (optional)</label>
                <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                  <Phone size={16} className="text-gray-400 shrink-0" />
                  <input
                    id="auth-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
                    autoComplete="tel"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Password *</label>
              <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                <Lock size={16} className="text-gray-400 shrink-0" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••'}
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0"
                >
                  {showPassword
                    ? <EyeOff size={16} className="text-gray-400" />
                    : <Eye size={16} className="text-gray-400" />
                  }
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                <p className="text-xs text-red-500 font-medium">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              id="auth-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full gradient-pink text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-opacity disabled:opacity-60 mt-2"
            >
              {isLoading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Guest option */}
          <div className="mt-5 text-center">
            <p className="text-xs text-gray-400">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
                className="text-primary-500 font-semibold"
              >
                {mode === 'login' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <button
            id="guest-browse-btn"
            onClick={() => router.replace('/')}
            className="mt-4 w-full py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Browse as Guest
          </button>
        </div>
      </div>

      <p className="text-center text-[10px] text-gray-400 py-6 px-6">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}
