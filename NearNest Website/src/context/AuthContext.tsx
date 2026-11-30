import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { UserRole } from '../types';

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  shopId?: string;
  approvalStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
  isDemo?: boolean;
}

export interface CustomerRegisterPayload {
  fullName: string;
  mobileNumber: string;
  email: string;
  password: string;
  houseNo: string;
  buildingName?: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface SellerRegisterPayload {
  ownerName: string;
  mobileNumber: string;
  email: string;
  password: string;
  shopName: string;
  shopCategory: string;
  shopDescription: string;
  shopContactNumber?: string;
  houseNo: string;
  buildingName?: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
}

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<AppUser>;
  signup: (email: string, pass: string, name: string, role: UserRole) => Promise<AppUser>;
  registerCustomer: (payload: CustomerRegisterPayload) => Promise<AppUser>;
  registerSeller: (payload: SellerRegisterPayload) => Promise<AppUser>;
  sendPasswordReset: (email: string) => Promise<void>;
  loginDemo: (role: UserRole) => void;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
}

const STORAGE_AUTH_USER = 'nearnest_auth_user';

export function mapFirebaseAuthError(error: any): string {
  const code = error?.code || '';
  const msg = error?.message || '';
  switch (code) {
    case 'auth/user-not-found':
      return 'No account found with this email address. Please check your email or register.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email address already exists. Please log in instead.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed login attempts. Please try again in a few minutes.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    default:
      if (msg.toLowerCase().includes('network')) {
        return 'Network error. Please check your internet connection and try again.';
      }
      return msg || 'Authentication failed. Please try again.';
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem(STORAGE_AUTH_USER);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.role === 'ADMIN' && (!parsed.name || parsed.name === 'Marketplace Admin')) {
          parsed.name = 'Rajveer';
        }
        return parsed;
      } catch {
        // ignore invalid JSON
      }
    }
    // Preserve existing default Demo Admin session (Rajveer)
    const defaultAdmin: AppUser = {
      uid: 'admin_uid_rajveer',
      name: 'Rajveer',
      email: 'rajveer@nearnest.app',
      role: 'ADMIN',
      isDemo: true
    };
    localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(defaultAdmin));
    return defaultAdmin;
  });
  const [loading, setLoading] = useState<boolean>(false);

  // Hydrate user profile from Firestore for real Firebase Auth users
  const hydrateFirestoreUser = async (uid: string, fallbackEmail: string, fallbackName: string): Promise<AppUser> => {
    let role: UserRole = 'CUSTOMER';
    let name = fallbackName;
    let phone = '';
    let shopId: string | undefined;
    let approvalStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | undefined;

    try {
      const userSnap = await getDoc(doc(db, 'users', uid));
      if (userSnap.exists()) {
        const data = userSnap.data();
        if (data.role === 'ADMIN' || data.role === 'SELLER' || data.role === 'CUSTOMER') {
          role = data.role;
        }
        if (data.name) name = data.name;
        if (data.phone) phone = data.phone;
        if (data.shopId) shopId = data.shopId;
      }

      if (role === 'SELLER') {
        const sellerSnap = await getDoc(doc(db, 'sellers', uid));
        if (sellerSnap.exists()) {
          const sData = sellerSnap.data();
          approvalStatus = sData.approvalStatus || 'PENDING';
          if (sData.shopId) shopId = sData.shopId;
        } else {
          approvalStatus = 'PENDING';
        }
      }
    } catch (err) {
      console.warn('Firestore profile lookup notice:', err);
    }

    return {
      uid,
      name,
      email: fallbackEmail,
      role,
      phone,
      shopId,
      approvalStatus,
      isDemo: false
    };
  };

  useEffect(() => {
    try {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          const hydrated = await hydrateFirestoreUser(
            firebaseUser.uid,
            firebaseUser.email || '',
            firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User'
          );
          setUser(hydrated);
          localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(hydrated));
        }
      });
      return () => unsubscribe();
    } catch (e) {
      console.warn('Firebase Auth listener fallback:', e);
    }
  }, []);

  const login = async (email: string, pass: string): Promise<AppUser> => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email.trim(), pass.trim());
      const hydrated = await hydrateFirestoreUser(
        res.user.uid,
        res.user.email || email.trim(),
        res.user.displayName || email.trim().split('@')[0]
      );
      setUser(hydrated);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(hydrated));
      return hydrated;
    } catch (err: any) {
      throw new Error(mapFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const registerCustomer = async (payload: CustomerRegisterPayload): Promise<AppUser> => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, payload.email.trim(), payload.password.trim());
      await updateProfile(res.user, { displayName: payload.fullName.trim() });

      const formattedAddress = [
        payload.houseNo.trim(),
        payload.buildingName?.trim(),
        payload.street.trim(),
        payload.city.trim(),
        payload.state.trim(),
        payload.pinCode.trim()
      ]
        .filter(Boolean)
        .join(', ');

      await setDoc(doc(db, 'users', res.user.uid), {
        id: res.user.uid,
        uid: res.user.uid,
        name: payload.fullName.trim(),
        email: payload.email.trim(),
        phone: payload.mobileNumber.trim(),
        role: 'CUSTOMER',
        address: formattedAddress,
        addressDetails: {
          houseNo: payload.houseNo.trim(),
          buildingName: payload.buildingName?.trim() || '',
          street: payload.street.trim(),
          city: payload.city.trim(),
          state: payload.state.trim(),
          pinCode: payload.pinCode.trim()
        },
        createdAt: Date.now()
      });

      const newUser: AppUser = {
        uid: res.user.uid,
        name: payload.fullName.trim(),
        email: payload.email.trim(),
        phone: payload.mobileNumber.trim(),
        role: 'CUSTOMER',
        isDemo: false
      };
      setUser(newUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(newUser));
      return newUser;
    } catch (err: any) {
      throw new Error(mapFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const registerSeller = async (payload: SellerRegisterPayload): Promise<AppUser> => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, payload.email.trim(), payload.password.trim());
      await updateProfile(res.user, { displayName: payload.ownerName.trim() });

      const formattedAddress = [
        payload.houseNo.trim(),
        payload.buildingName?.trim(),
        payload.street.trim(),
        payload.city.trim(),
        payload.state.trim(),
        payload.pinCode.trim()
      ]
        .filter(Boolean)
        .join(', ');

      // 1. Create user document
      await setDoc(doc(db, 'users', res.user.uid), {
        id: res.user.uid,
        uid: res.user.uid,
        name: payload.ownerName.trim(),
        email: payload.email.trim(),
        phone: payload.mobileNumber.trim(),
        role: 'SELLER',
        address: formattedAddress,
        createdAt: Date.now()
      });

      // 2. Create seller profile (approvalStatus must be 'PENDING' per firestore.rules)
      await setDoc(doc(db, 'sellers', res.user.uid), {
        sellerId: res.user.uid,
        ownerUid: res.user.uid,
        ownerName: payload.ownerName.trim(),
        phone: payload.mobileNumber.trim(),
        email: payload.email.trim(),
        shopName: payload.shopName.trim(),
        category: payload.shopCategory,
        description: payload.shopDescription.trim(),
        shopContactNumber: payload.shopContactNumber?.trim() || payload.mobileNumber.trim(),
        address: formattedAddress,
        approvalStatus: 'PENDING',
        createdAt: Date.now()
      });

      // 3. Create seller application for Admin review
      await setDoc(doc(db, 'sellerApplications', res.user.uid), {
        id: res.user.uid,
        applicantUid: res.user.uid,
        applicantName: payload.ownerName.trim(),
        phone: payload.mobileNumber.trim(),
        email: payload.email.trim(),
        shopName: payload.shopName.trim(),
        category: payload.shopCategory,
        description: payload.shopDescription.trim(),
        address: formattedAddress,
        status: 'PENDING',
        submittedAt: Date.now()
      });

      const newUser: AppUser = {
        uid: res.user.uid,
        name: payload.ownerName.trim(),
        email: payload.email.trim(),
        phone: payload.mobileNumber.trim(),
        role: 'SELLER',
        approvalStatus: 'PENDING',
        isDemo: false
      };
      setUser(newUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(newUser));
      return newUser;
    } catch (err: any) {
      throw new Error(mapFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, pass: string, name: string, role: UserRole): Promise<AppUser> => {
    if (role === 'SELLER') {
      return registerSeller({
        ownerName: name,
        mobileNumber: '9999999999',
        email,
        password: pass,
        shopName: `${name}'s Store`,
        shopCategory: 'Grocery & General Store',
        shopDescription: 'Local neighborhood store',
        houseNo: '1',
        street: 'Main Market',
        city: 'New Delhi',
        state: 'Delhi',
        pinCode: '110001'
      });
    }
    return registerCustomer({
      fullName: name,
      mobileNumber: '9999999999',
      email,
      password: pass,
      houseNo: '1',
      street: 'Main Street',
      city: 'New Delhi',
      state: 'Delhi',
      pinCode: '110001'
    });
  };

  const sendPasswordReset = async (email: string): Promise<void> => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err: any) {
      throw new Error(mapFirebaseAuthError(err));
    }
  };

  const loginDemo = (role: UserRole) => {
    // Sign out any real Firebase user before switching to demo session
    if (auth.currentUser) {
      signOut(auth).catch(() => {});
    }
    let demoUser: AppUser;
    if (role === 'ADMIN') {
      demoUser = {
        uid: 'admin_uid_rajveer',
        name: 'Rajveer',
        email: 'rajveer@nearnest.app',
        role: 'ADMIN',
        isDemo: true
      };
    } else if (role === 'SELLER') {
      demoUser = {
        uid: 'u2',
        name: 'Rajveer Singh (Seller)',
        email: 'rajveer.singh@example.com',
        role: 'SELLER',
        shopId: 's1',
        approvalStatus: 'APPROVED',
        isDemo: true
      };
    } else {
      demoUser = {
        uid: 'demo_customer_uid',
        name: 'Rajveer (Customer)',
        email: 'rajveer.customer@nearnest.app',
        role: 'CUSTOMER',
        isDemo: true
      };
    }
    setUser(demoUser);
    localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(demoUser));
  };

  const switchRole = (newRole: UserRole) => {
    // Only Demo sessions (or logged-out guests) can freely switch roles;
    // real Firebase Auth accounts are bound to their Firestore role.
    if (user && user.isDemo === false) {
      return;
    }
    loginDemo(newRole);
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setUser(null);
    localStorage.removeItem(STORAGE_AUTH_USER);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        registerCustomer,
        registerSeller,
        sendPasswordReset,
        loginDemo,
        logout,
        switchRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
