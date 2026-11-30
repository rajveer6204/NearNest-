import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Shield, Store, Compass, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, signup, loginDemo, loading } = useAuth();
  const [mode, setMode] = useState<'SIGNIN' | 'SIGNUP'>('SIGNIN');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('CUSTOMER');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    try {
      if (mode === 'SIGNIN') {
        await login(email.trim(), password);
      } else {
        await signup(email.trim(), password, name.trim() || email.split('@')[0], role);
      }
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Authentication failed. Please try again.');
    }
  };

  const handleQuickLogin = (selectedRole: UserRole) => {
    loginDemo(selectedRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-5 animate-scaleUp">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h3 className="text-lg font-black text-gray-900">
              {mode === 'SIGNIN' ? 'Sign In to NearNest' : 'Create NearNest Account'}
            </h3>
            <p className="text-xs text-gray-400">
              Sync orders, shops & cart with Cloud Firebase
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Quick 1-Click Role Access */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
            <Sparkles size={12} className="text-nearnest-primary" />
            <span>Quick Demo Access</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('ADMIN')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-nearnest-primary transition text-xs font-bold"
            >
              <Shield size={16} />
              <span>Rajveer (Admin)</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('SELLER')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200 text-gray-700 hover:text-nearnest-primary transition text-xs font-bold"
            >
              <Store size={16} />
              <span>Seller</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('CUSTOMER')}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200 text-gray-700 hover:text-nearnest-primary transition text-xs font-bold"
            >
              <Compass size={16} />
              <span>Customer</span>
            </button>
          </div>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-gray-100" />
          <span className="flex-shrink mx-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Or with Email
          </span>
          <div className="flex-grow border-t border-gray-100" />
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {mode === 'SIGNUP' && (
            <div>
              <label className="block font-bold text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon size={14} className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rajveer"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block font-bold text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rajveer@nearnest.app"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
              />
            </div>
          </div>

          {mode === 'SIGNUP' && (
            <div>
              <label className="block font-bold text-gray-700 mb-1">Account Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary bg-white"
              >
                <option value="CUSTOMER">Customer</option>
                <option value="SELLER">Seller / Shop Owner</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-nearnest-primary text-white font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : mode === 'SIGNIN' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="text-center text-xs text-gray-500 pt-1">
          {mode === 'SIGNIN' ? (
            <>
              New to NearNest?{' '}
              <button
                type="button"
                onClick={() => setMode('SIGNUP')}
                className="font-bold text-nearnest-primary hover:underline"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('SIGNIN')}
                className="font-bold text-nearnest-primary hover:underline"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
