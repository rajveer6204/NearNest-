import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../services/firebase';
import { UserRole } from '../types';

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  shopId?: string;
}

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, name: string, role: UserRole) => Promise<void>;
  loginDemo: (role: UserRole) => void;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
}

const STORAGE_AUTH_USER = 'nearnest_auth_user';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(() => {
    const saved = localStorage.getItem(STORAGE_AUTH_USER);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure Admin mode defaults name to Rajveer
        if (parsed.role === 'ADMIN' && (!parsed.name || parsed.name === 'Marketplace Admin')) {
          parsed.name = 'Rajveer';
          localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(parsed));
        }
        return parsed;
      } catch { /* ignore */ }
    }
    // Default system user is Rajveer in ADMIN mode
    const defaultAdmin: AppUser = {
      uid: 'admin_uid_rajveer',
      name: 'Rajveer',
      email: 'rajveer@nearnest.app',
      role: 'ADMIN'
    };
    localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(defaultAdmin));
    return defaultAdmin;
  });
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    try {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          setUser((prev) => {
            const updated: AppUser = {
              uid: firebaseUser.uid,
              name: firebaseUser.displayName || prev?.name || firebaseUser.email?.split('@')[0] || 'User',
              email: firebaseUser.email || '',
              role: prev?.role || 'CUSTOMER',
              shopId: prev?.shopId
            };
            localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(updated));
            return updated;
          });
        }
      });
      return () => unsubscribe();
    } catch (e) {
      console.warn('Firebase Auth listener fallback:', e);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const newUser: AppUser = {
        uid: res.user.uid,
        name: res.user.displayName || email.split('@')[0],
        email: res.user.email || '',
        role: email.includes('admin') ? 'ADMIN' : email.includes('seller') ? 'SELLER' : 'CUSTOMER',
        shopId: email.includes('seller') ? 's1' : undefined
      };
      setUser(newUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(newUser));
    } catch (err: any) {
      // If Firebase auth isn't configured with these accounts, allow demo signin with credentials
      console.warn('Firebase login notice, authenticating as demo session:', err.message);
      const role: UserRole = email.includes('admin') ? 'ADMIN' : email.includes('seller') ? 'SELLER' : 'CUSTOMER';
      const mockUser: AppUser = {
        uid: `user_${Date.now()}`,
        name: email.split('@')[0],
        email: email,
        role: role,
        shopId: role === 'SELLER' ? 's1' : undefined
      };
      setUser(mockUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(mockUser));
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, pass: string, name: string, role: UserRole) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const newUser: AppUser = {
        uid: res.user.uid,
        name: name,
        email: email,
        role: role,
        shopId: role === 'SELLER' ? `shop_${Date.now()}` : undefined
      };
      setUser(newUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(newUser));
    } catch (err: any) {
      console.warn('Firebase signup notice, registering local session:', err.message);
      const mockUser: AppUser = {
        uid: `user_${Date.now()}`,
        name: name,
        email: email,
        role: role,
        shopId: role === 'SELLER' ? 's1' : undefined
      };
      setUser(mockUser);
      localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(mockUser));
    } finally {
      setLoading(false);
    }
  };

  const loginDemo = (role: UserRole) => {
    let demoUser: AppUser;
    if (role === 'ADMIN') {
      demoUser = {
        uid: 'admin_uid_rajveer',
        name: 'Rajveer',
        email: 'rajveer@nearnest.app',
        role: 'ADMIN'
      };
    } else if (role === 'SELLER') {
      demoUser = {
        uid: 'u2',
        name: 'Rajveer Singh (Seller)',
        email: 'rajveer.singh@example.com',
        role: 'SELLER',
        shopId: 's1'
      };
    } else {
      demoUser = {
        uid: 'demo_customer_uid',
        name: 'Rajveer (Customer)',
        email: 'rajveer.customer@nearnest.app',
        role: 'CUSTOMER'
      };
    }
    setUser(demoUser);
    localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(demoUser));
  };

  const switchRole = (newRole: UserRole) => {
    const adminName = 'Rajveer';
    const updated: AppUser = {
      uid: newRole === 'ADMIN' ? 'admin_uid_rajveer' : (user?.uid || 'user_rajveer'),
      name: newRole === 'ADMIN' ? adminName : (user?.name || adminName),
      email: newRole === 'ADMIN' ? 'rajveer@nearnest.app' : (user?.email || 'rajveer@nearnest.app'),
      role: newRole,
      shopId: newRole === 'SELLER' ? (user?.shopId || 's1') : undefined
    };
    setUser(updated);
    localStorage.setItem(STORAGE_AUTH_USER, JSON.stringify(updated));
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
    <AuthContext.Provider value={{ user, loading, login, signup, loginDemo, logout, switchRole }}>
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
