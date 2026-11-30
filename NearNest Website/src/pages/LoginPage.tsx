import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  Shield,
  Store,
  Compass,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

export const LoginPage: React.FC = () => {
  const { login, sendPasswordReset, loginDemo, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [resetting, setResetting] = useState(false);

  const validateInputs = () => {
    let valid = true;
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!trimmedEmail) {
      setEmailError('Email address is required');
      valid = false;
    } else if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address');
      valid = false;
    } else {
      setEmailError(null);
    }

    if (!trimmedPassword) {
      setPasswordError('Password is required');
      valid = false;
    } else if (trimmedPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      valid = false;
    } else {
      setPasswordError(null);
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setInfoMessage(null);

    if (!validateInputs()) return;

    try {
      const loggedInUser = await login(email, password);
      if (loggedInUser.role === 'ADMIN') {
        navigate('/admin');
      } else if (loggedInUser.role === 'SELLER') {
        navigate('/seller');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setFormError(err?.message || 'Authentication failed. Please try again.');
    }
  };

  const handleForgotPassword = async () => {
    setFormError(null);
    setInfoMessage(null);
    const trimmedEmail = email.trim();
    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!trimmedEmail) {
      setEmailError('Please enter your email address to reset your password.');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setResetting(true);
    try {
      await sendPasswordReset(trimmedEmail);
      setInfoMessage(`Password reset email sent to ${trimmedEmail}. Please check your inbox.`);
    } catch (err: any) {
      setFormError(err?.message || 'Failed to send password reset email.');
    } finally {
      setResetting(false);
    }
  };

  const handleDemo = (role: UserRole) => {
    loginDemo(role);
    if (role === 'ADMIN') navigate('/admin');
    else if (role === 'SELLER') navigate('/seller');
    else navigate('/');
  };

  return (
    <div className="min-h-[85vh] py-10 px-4 sm:px-6 flex items-center justify-center bg-gradient-to-b from-emerald-50/70 via-nearnest-bg to-nearnest-bg">
      <div className="max-w-md w-full bg-white rounded-3xl border border-nearnest-border/80 shadow-xl p-6 sm:p-8 space-y-6 animate-fadeIn">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-nearnest-primary mx-auto flex items-center justify-center shadow-sm">
            <LogIn size={22} />
          </div>
          <h1 className="text-2xl font-black text-gray-900">Welcome Back to NearNest</h1>
          <p className="text-xs text-gray-500">
            Sign in with your NearNest Android or Website account
          </p>
        </div>

        {/* Alerts */}
        {formError && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        {infoMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
          <div>
            <label htmlFor="login-email" className="block font-bold text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(null);
                  setFormError(null);
                }}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border focus:outline-none transition ${
                  emailError
                    ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                    : 'border-gray-200 focus:border-nearnest-primary'
                }`}
              />
            </div>
            {emailError && <p className="mt-1 text-[11px] font-semibold text-red-600">{emailError}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="login-password" className="block font-bold text-gray-700">
                Password
              </label>
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={resetting || loading}
                className="text-[11px] font-bold text-nearnest-primary hover:underline disabled:opacity-50"
              >
                {resetting ? 'Sending...' : 'Forgot Password?'}
              </button>
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError(null);
                  setFormError(null);
                }}
                placeholder="••••••••"
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl border focus:outline-none transition ${
                  passwordError
                    ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                    : 'border-gray-200 focus:border-nearnest-primary'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {passwordError && <p className="mt-1 text-[11px] font-semibold text-red-600">{passwordError}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-nearnest-primary text-white font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-md hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Signing In...</span>
            ) : (
              <>
                <span>Login</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="text-center text-xs text-gray-500">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-bold text-nearnest-primary hover:underline">
            Create an account (Sign Up)
          </Link>
        </div>

        {/* Preserved Demo Account Section */}
        <div className="pt-4 border-t border-gray-100 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-amber-500" />
            <span>Quick Demo Mode (Rajveer)</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemo('CUSTOMER')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-700 transition text-[11px] font-bold"
            >
              <Compass size={15} />
              <span>Customer</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemo('SELLER')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-700 transition text-[11px] font-bold"
            >
              <Store size={15} />
              <span>Seller</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemo('ADMIN')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-violet-200 bg-violet-50/70 hover:bg-violet-100 text-violet-700 transition text-[11px] font-bold"
            >
              <Shield size={15} />
              <span>Rajveer Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
