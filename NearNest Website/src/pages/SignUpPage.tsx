import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  ShoppingCart,
  Store,
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  MapPin,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ANDROID_SHOP_CATEGORIES = [
  'Grocery & General Store',
  'Fruits & Vegetables',
  'Dairy & Bakery',
  'Food & Beverages',
  'Stationery & Books',
  'Electronics',
  'Hardware & Tools',
  'Clothing & Fashion',
  'Beauty & Personal Care',
  'Home & Kitchen',
  'Pharmacy',
  'Other'
];

export const SignUpPage: React.FC = () => {
  const { registerCustomer, registerSeller, loading } = useAuth();
  const navigate = useNavigate();

  // Matches Android RoleSelectionScreen: CUSTOMER vs SELLER
  const [accountType, setAccountType] = useState<'CUSTOMER' | 'SELLER'>('CUSTOMER');

  // Owner / Customer Personal Fields
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Seller Shop Fields (matches SellerRegistrationUiState.kt)
  const [shopName, setShopName] = useState('');
  const [shopCategory, setShopCategory] = useState('');
  const [shopDescription, setShopDescription] = useState('');
  const [shopContactNumber, setShopContactNumber] = useState('');

  // Address Fields (matches CustomerRegistrationUiState.kt & SellerRegistrationUiState.kt)
  const [houseNo, setHouseNo] = useState('');
  const [buildingName, setBuildingName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pinCode, setPinCode] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (fullName.trim().length < 2) {
      nextErrors.fullName = accountType === 'SELLER' ? "Please enter owner's full name" : 'Please enter your full name';
    }
    if (mobileNumber.trim().length !== 10 || !/^\d{10}$/.test(mobileNumber.trim())) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number';
    }
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    if (accountType === 'SELLER') {
      if (!shopName.trim()) nextErrors.shopName = 'Shop name is required';
      if (!shopCategory) nextErrors.shopCategory = 'Please select a shop category';
      if (!shopDescription.trim()) nextErrors.shopDescription = 'Shop description is required';
    }

    if (!houseNo.trim()) {
      nextErrors.houseNo = accountType === 'SELLER' ? 'House/Shop number is required' : 'House/Flat number is required';
    }
    if (!street.trim()) nextErrors.street = 'Street/Locality is required';
    if (!city.trim()) nextErrors.city = 'City is required';
    if (!stateName.trim()) nextErrors.stateName = 'State is required';
    if (pinCode.trim().length !== 6 || !/^\d{6}$/.test(pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    if (!validate()) {
      setFormError('Please fix the highlighted fields below.');
      return;
    }

    try {
      if (accountType === 'CUSTOMER') {
        await registerCustomer({
          fullName,
          mobileNumber,
          email,
          password,
          houseNo,
          buildingName,
          street,
          city,
          state: stateName,
          pinCode
        });
        setSuccessMessage('Registration successful! Welcome to NearNest.');
        setTimeout(() => navigate('/'), 900);
      } else {
        await registerSeller({
          ownerName: fullName,
          mobileNumber,
          email,
          password,
          shopName,
          shopCategory,
          shopDescription,
          shopContactNumber,
          houseNo,
          buildingName,
          street,
          city,
          state: stateName,
          pinCode
        });
        setSuccessMessage('Seller account created and submitted for admin approval!');
        setTimeout(() => navigate('/seller'), 1000);
      }
    } catch (err: any) {
      setFormError(err?.message || 'Registration failed. Please try again.');
    }
  };

  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none transition ${
      errors[field]
        ? 'border-red-400 bg-red-50/40 focus:border-red-500'
        : 'border-gray-200 focus:border-nearnest-primary'
    }`;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 bg-gradient-to-b from-emerald-50/60 via-nearnest-bg to-nearnest-bg">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-nearnest-border/80 shadow-xl p-6 sm:p-8 space-y-6 animate-fadeIn">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-nearnest-primary mx-auto flex items-center justify-center shadow-sm">
            <UserPlus size={22} />
          </div>
          <h1 className="text-2xl font-black text-gray-900">Create Your NearNest Account</h1>
          <p className="text-xs text-gray-500">
            Choose your role to register on the shared NearNest Web &amp; Android platform
          </p>
        </div>

        {/* Role Selector (matches Android RoleSelectionScreen) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setAccountType('CUSTOMER');
              setErrors({});
              setFormError(null);
            }}
            className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 ${
              accountType === 'CUSTOMER'
                ? 'border-emerald-500 bg-emerald-50/70 shadow-sm'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              accountType === 'CUSTOMER' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-500'
            }`}>
              <ShoppingCart size={18} />
            </div>
            <div>
              <div className="text-xs font-extrabold text-gray-900">Customer Account</div>
              <div className="text-[11px] text-gray-500">Discover nearby shops &amp; order everyday essentials</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setAccountType('SELLER');
              setErrors({});
              setFormError(null);
            }}
            className={`p-4 rounded-2xl border text-left transition flex items-start gap-3 ${
              accountType === 'SELLER'
                ? 'border-blue-500 bg-blue-50/70 shadow-sm'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              accountType === 'SELLER' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'
            }`}>
              <Store size={18} />
            </div>
            <div>
              <div className="text-xs font-extrabold text-gray-900">Seller / Shop Owner</div>
              <div className="text-[11px] text-gray-500">Register your shop, manage products &amp; receive orders</div>
            </div>
          </button>
        </div>

        {/* Alerts */}
        {formError && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}
        {successMessage && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6 text-xs">
          {/* Section A: Personal / Owner Information */}
          <div className="space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <UserIcon size={14} className="text-nearnest-primary" />
              <span>{accountType === 'SELLER' ? '1. Owner Information' : '1. Personal Details'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  {accountType === 'SELLER' ? 'Owner Full Name' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className={inputClass('fullName')}
                />
                {errors.fullName && <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">10-Digit Mobile Number</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="tel"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className={`${inputClass('mobileNumber')} pl-9`}
                  />
                </div>
                {errors.mobileNumber && <p className="mt-1 text-[11px] text-red-600">{errors.mobileNumber}</p>}
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputClass('email')} pl-9`}
                />
              </div>
              {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Password (min 6 chars)</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`${inputClass('password')} pl-9 pr-9`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-[11px] text-red-600">{errors.password}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputClass('confirmPassword')}
                />
                {errors.confirmPassword && <p className="mt-1 text-[11px] text-red-600">{errors.confirmPassword}</p>}
              </div>
            </div>
          </div>

          {/* Section B: Seller Shop Info (only for SELLER) */}
          {accountType === 'SELLER' && (
            <div className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                <Store size={14} />
                <span>2. Shop Information</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Shop Name</label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Fresh Mart Grocery"
                    className={inputClass('shopName')}
                  />
                  {errors.shopName && <p className="mt-1 text-[11px] text-red-600">{errors.shopName}</p>}
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Shop Category</label>
                  <select
                    value={shopCategory}
                    onChange={(e) => setShopCategory(e.target.value)}
                    className={`${inputClass('shopCategory')} bg-white`}
                  >
                    <option value="">Select category...</option>
                    {ANDROID_SHOP_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {errors.shopCategory && <p className="mt-1 text-[11px] text-red-600">{errors.shopCategory}</p>}
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Shop Description</label>
                <textarea
                  rows={2}
                  value={shopDescription}
                  onChange={(e) => setShopDescription(e.target.value)}
                  placeholder="Tell nearby customers what your store offers..."
                  className={inputClass('shopDescription')}
                />
                {errors.shopDescription && <p className="mt-1 text-[11px] text-red-600">{errors.shopDescription}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Shop Contact Number (Optional)</label>
                <input
                  type="tel"
                  maxLength={10}
                  value={shopContactNumber}
                  onChange={(e) => setShopContactNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Defaults to owner mobile if left blank"
                  className={inputClass('shopContactNumber')}
                />
              </div>
            </div>
          )}

          {/* Section C: Address */}
          <div className="space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 flex items-center gap-1.5 border-b border-gray-100 pb-2">
              <MapPin size={14} className="text-nearnest-primary" />
              <span>{accountType === 'SELLER' ? '3. Shop Address' : '2. Delivery Address'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  {accountType === 'SELLER' ? 'House / Shop No.' : 'House / Flat No.'}
                </label>
                <input
                  type="text"
                  value={houseNo}
                  onChange={(e) => setHouseNo(e.target.value)}
                  placeholder="e.g. Shop 14 / Flat 402"
                  className={inputClass('houseNo')}
                />
                {errors.houseNo && <p className="mt-1 text-[11px] text-red-600">{errors.houseNo}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Building / Apartment (Optional)</label>
                <input
                  type="text"
                  value={buildingName}
                  onChange={(e) => setBuildingName(e.target.value)}
                  placeholder="e.g. Green Plaza"
                  className={inputClass('buildingName')}
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Street / Locality</label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="e.g. Sector 12 Main Market"
                className={inputClass('street')}
              />
              {errors.street && <p className="mt-1 text-[11px] text-red-600">{errors.street}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New Delhi"
                  className={inputClass('city')}
                />
                {errors.city && <p className="mt-1 text-[11px] text-red-600">{errors.city}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">State</label>
                <input
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  placeholder="Delhi"
                  className={inputClass('stateName')}
                />
                {errors.stateName && <p className="mt-1 text-[11px] text-red-600">{errors.stateName}</p>}
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">6-Digit PIN Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="110001"
                  className={inputClass('pinCode')}
                />
                {errors.pinCode && <p className="mt-1 text-[11px] text-red-600">{errors.pinCode}</p>}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3.5 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2 ${
              accountType === 'SELLER'
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-nearnest-primary hover:bg-nearnest-primary-hover'
            }`}
          >
            {loading ? (
              <span>Creating Account...</span>
            ) : (
              <>
                <span>{accountType === 'SELLER' ? 'Register as Seller' : 'Create Customer Account'}</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-gray-500 pt-2 border-t border-gray-100">
          Already have a NearNest account?{' '}
          <Link to="/login" className="font-bold text-nearnest-primary hover:underline">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
};
