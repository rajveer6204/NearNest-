import React, { useState } from 'react';
import { Link, useNavigate, useLocation as useRouterLocation } from 'react-router-dom';
import {
  MapPin,
  Search,
  ShoppingCart,
  Smartphone,
  ChevronDown,
  User,
  Store,
  Shield,
  Compass,
  LogOut,
  LogIn,
  UserPlus,
  Crosshair,
  PackageCheck
} from 'lucide-react';
import { useLocation } from '../context/LocationContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';

export const Navbar: React.FC = () => {
  const { location, detectLocation, setManualLocation } = useLocation();
  const { totalItems, subtotal, setIsDrawerOpen } = useCart();
  const { user, switchRole, logout } = useAuth();
  const routerLocation = useRouterLocation();
  const navigate = useNavigate();

  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const presetLocations = [
    { name: 'Sector 12, Main Market', lat: 28.6189, lng: 77.2140 },
    { name: 'Sector 14, Green Avenue', lat: 28.6250, lng: 77.2190 },
    { name: 'Sector 10, Fruit Market', lat: 28.6090, lng: 77.2050 },
    { name: 'Central Sector (Near Metro)', lat: 28.6139, lng: 77.2090 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-nearnest-border/70 shadow-sm">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img src="/logo.svg" alt="NearNest Logo" className="w-10 h-10 rounded-xl shadow-sm transition group-hover:scale-105" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-gray-900 group-hover:text-nearnest-primary transition">
                  NearNest
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-nearnest-primary/10 text-nearnest-primary px-1.5 py-0.5 rounded-md">
                  5 KM Radius
                </span>
              </div>
              <p className="text-[11px] text-gray-500 font-medium hidden sm:block">Need It. Get It Nearby.</p>
            </div>
          </Link>

          {/* Location Picker */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowLocationMenu(!showLocationMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 hover:border-nearnest-primary hover:bg-emerald-50/40 text-xs font-semibold text-gray-700 transition"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center text-nearnest-primary">
                <MapPin size={14} />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-gray-400 font-normal">Delivering within 5 KM to</div>
                <div className="font-bold text-gray-800 truncate max-w-[170px]">{location.addressName}</div>
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {showLocationMenu && (
              <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50 animate-fadeIn">
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2 py-1">Select Delivery Area</div>
                <button
                  onClick={() => {
                    detectLocation();
                    setShowLocationMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-nearnest-primary rounded-xl hover:bg-emerald-50 transition mb-2"
                >
                  <Crosshair size={15} />
                  <span>Use Current GPS Location</span>
                </button>
                <div className="space-y-1">
                  {presetLocations.map((loc) => (
                    <button
                      key={loc.name}
                      onClick={() => {
                        setManualLocation(loc.name, loc.lat, loc.lng);
                        setShowLocationMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-gray-700 rounded-xl hover:bg-gray-100 transition flex items-center justify-between"
                    >
                      <span>{loc.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono">5.0 KM</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Role Navigation Pills */}
          <div className="hidden lg:flex items-center bg-gray-100/90 p-1 rounded-xl gap-1 text-xs font-bold">
            {(!user || user.isDemo || user.role === 'CUSTOMER' || user.role === 'ADMIN') && (
              <button
                onClick={() => {
                  if (!user || user.isDemo) switchRole('CUSTOMER');
                  navigate('/');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  (user?.role === 'CUSTOMER' || !user) && routerLocation.pathname === '/'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/70'
                }`}
              >
                <Compass size={14} />
                <span>Customer</span>
              </button>
            )}
            {(!user || user.isDemo || user.role === 'SELLER' || user.role === 'ADMIN') && (
              <button
                onClick={() => {
                  if (!user || user.isDemo) switchRole('SELLER');
                  navigate('/seller');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  user?.role === 'SELLER' || routerLocation.pathname.startsWith('/seller')
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-blue-700 hover:bg-blue-50/70'
                }`}
              >
                <Store size={14} />
                <span>Seller Portal</span>
              </button>
            )}
            {(!user || user.isDemo || user.role === 'ADMIN') && (
              <button
                onClick={() => {
                  if (!user || user.isDemo) switchRole('ADMIN');
                  navigate('/admin');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  user?.role === 'ADMIN' || routerLocation.pathname.startsWith('/admin')
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-violet-700 hover:bg-violet-50/70'
                }`}
              >
                <Shield size={14} />
                <span>Admin</span>
              </button>
            )}
          </div>

          {/* Right Action Icons: Orders, Cart, User, APK */}
          <div className="flex items-center gap-2">
            {/* Get Android App link */}
            <Link
              to="/download-app"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-nearnest-primary hover:bg-emerald-50 rounded-xl transition text-xs font-bold"
              title="Download NearNest Android App"
            >
              <Smartphone size={15} />
              <span>Get App</span>
            </Link>

            {/* Orders shortcut */}
            <Link
              to="/orders"
              className="p-2 text-gray-600 hover:text-nearnest-primary hover:bg-emerald-50 rounded-xl transition relative"
              title="My Orders"
            >
              <PackageCheck size={20} />
            </Link>

            {/* Shopping Cart button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-2 px-3 py-2 bg-nearnest-primary text-white rounded-xl hover:bg-nearnest-primary-hover shadow-md hover:shadow-lg transition font-bold text-xs"
            >
              <div className="relative">
                <ShoppingCart size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-gray-900 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">
                {subtotal > 0 ? `₹${subtotal}` : 'Cart'}
              </span>
            </button>

            {/* Login / Sign Up buttons when logged out, or User Profile Menu when logged in */}
            {!user ? (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-nearnest-primary text-nearnest-primary hover:bg-emerald-50 transition text-xs font-bold"
                >
                  <LogIn size={14} />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800 shadow-sm transition text-xs font-bold"
                >
                  <UserPlus size={14} />
                  <span>Sign Up</span>
                </Link>
              </div>
            ) : (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1.5 rounded-xl border border-gray-200 hover:border-nearnest-primary hover:bg-gray-50 transition"
              >
                <div className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center ${
                  user?.role === 'ADMIN'
                    ? 'bg-violet-100 text-violet-700'
                    : user?.role === 'SELLER'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {user?.name ? user.name[0].toUpperCase() : <User size={16} />}
                </div>
                <div className="hidden xl:block text-left pr-1">
                  <div className="text-xs font-bold text-gray-900 truncate max-w-[90px]">{user.name}</div>
                  <div className="text-[10px] text-gray-400 capitalize">
                    {user.role.toLowerCase()}{user.isDemo ? ' (Demo)' : ''}
                  </div>
                </div>
                <ChevronDown size={14} className="text-gray-400 hidden xl:block" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50 animate-fadeIn">
                  <div className="px-3 py-2 border-b border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-gray-900 truncate">{user.name}</div>
                      {user.isDemo && (
                        <span className="px-1.5 py-0.5 text-[9px] font-extrabold rounded bg-amber-100 text-amber-800 uppercase">
                          Demo
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">{user.email}</div>
                    <div className={`mt-1 inline-block px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      user.role === 'ADMIN'
                        ? 'bg-violet-100 text-violet-700'
                        : user.role === 'SELLER'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {user.role} Role Active
                    </div>
                  </div>

                  {user.isDemo && (
                    <div className="py-1">
                      <button
                        onClick={() => {
                          switchRole('CUSTOMER');
                          navigate('/');
                          setShowUserMenu(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition flex items-center gap-2 ${
                          user.role === 'CUSTOMER'
                            ? 'bg-emerald-50 text-emerald-700 font-bold'
                            : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-700'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>Switch to Customer Mode</span>
                      </button>
                      <button
                        onClick={() => {
                          switchRole('SELLER');
                          navigate('/seller');
                          setShowUserMenu(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition flex items-center gap-2 ${
                          user.role === 'SELLER'
                            ? 'bg-blue-50 text-blue-700 font-bold'
                            : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <span>Switch to Seller Dashboard</span>
                      </button>
                      <button
                        onClick={() => {
                          switchRole('ADMIN');
                          navigate('/admin');
                          setShowUserMenu(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs rounded-lg transition flex items-center gap-2 ${
                          user.role === 'ADMIN'
                            ? 'bg-violet-50 text-violet-700 font-bold'
                            : 'text-gray-700 hover:bg-violet-50 hover:text-violet-700'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-violet-500" />
                        <span>Switch to Admin Portal</span>
                      </button>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-1 space-y-1">
                    <Link
                      to="/login"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-1.5 text-xs text-nearnest-primary hover:bg-emerald-50 rounded-lg transition flex items-center gap-2 font-semibold"
                    >
                      <LogIn size={14} />
                      <span>Login with Different Account</span>
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setShowUserMenu(false)}
                      className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 rounded-lg transition flex items-center gap-2 font-semibold"
                    >
                      <UserPlus size={14} />
                      <span>Create New Account</span>
                    </Link>
                    <button
                      onClick={async () => {
                        await logout();
                        setShowUserMenu(false);
                        navigate('/');
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg transition flex items-center gap-2 font-semibold"
                    >
                      <LogOut size={14} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
            )}
          </div>
        </div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </header>
  );
};
