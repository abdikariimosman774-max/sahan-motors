import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type AccountType = 'personal' | 'dealer';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountType: AccountType;
  avatar: string;
  memberSince: string;
  notifications: {
    smsAlerts: boolean;
    emailInvoices: boolean;
  };
}

export interface Order {
  id: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  orderType: 'Outright Purchase' | 'Rental';
  date: string;
  totalAmount: number;
  status: 'Paid' | 'Processing' | 'Active Rental' | 'Completed';
}

interface AuthContextValue {
  user: User | null;
  orders: Order[];
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; phone: string; password: string; accountType: AccountType }) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<Pick<User, 'name' | 'phone' | 'avatar'>>) => void;
  updatePassword: (current: string, next: string) => void;
  updateNotifications: (prefs: Partial<User['notifications']>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'sahan-motors-user';
const ORDERS_KEY = 'sahan-motors-orders';

const demoOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    vehicleId: 'v1',
    vehicleName: 'Toyota Land Cruiser V8 2024',
    vehicleImage: 'https://images.pexels.com/photos/20584983/pexels-photo-20584983.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    orderType: 'Outright Purchase',
    date: '2024-08-12',
    totalAmount: 65000,
    status: 'Paid',
  },
  {
    id: 'ORD-2024-002',
    vehicleId: 'v4',
    vehicleName: 'Nissan Patrol 2023',
    vehicleImage: 'https://images.pexels.com/photos/12384824/pexels-photo-12384824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    orderType: 'Rental',
    date: '2024-08-18',
    totalAmount: 480,
    status: 'Active Rental',
  },
  {
    id: 'ORD-2024-003',
    vehicleId: 'v8',
    vehicleName: 'Mercedes-AMG GT 2024',
    vehicleImage: 'https://images.pexels.com/photos/38136077/pexels-photo-38136077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    orderType: 'Rental',
    date: '2024-07-15',
    totalAmount: 750,
    status: 'Completed',
  },
  {
    id: 'ORD-2024-004',
    vehicleId: 'v2',
    vehicleName: 'Mercedes-Benz S-Class 2023',
    vehicleImage: 'https://images.pexels.com/photos/12066299/pexels-photo-12066299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    orderType: 'Outright Purchase',
    date: '2024-08-20',
    totalAmount: 89000,
    status: 'Processing',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    const storedOrders = localStorage.getItem(ORDERS_KEY);
    if (storedOrders) {
      try { setOrders(JSON.parse(storedOrders)); } catch { /* ignore */ }
    }
  }, []);

  const persistUser = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const login = useCallback(async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 900));
    const newUser: User = {
      id: 'u-' + Date.now(),
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      phone: '+252 63 4123456',
      accountType: 'personal',
      avatar: '',
      memberSince: '2024-01-15',
      notifications: { smsAlerts: true, emailInvoices: true },
    };
    persistUser(newUser);
    setOrders(demoOrders);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(demoOrders));
  }, []);

  const register = useCallback(async (data: { name: string; email: string; phone: string; password: string; accountType: AccountType }) => {
    await new Promise((r) => setTimeout(r, 900));
    const newUser: User = {
      id: 'u-' + Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      accountType: data.accountType,
      avatar: '',
      memberSince: new Date().toISOString().split('T')[0],
      notifications: { smsAlerts: true, emailInvoices: true },
    };
    persistUser(newUser);
    setOrders([]);
    localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
  }, []);

  const logout = useCallback(() => {
    persistUser(null);
    setOrders([]);
  }, []);

  const updateProfile = useCallback((data: Partial<Pick<User, 'name' | 'phone' | 'avatar'>>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updatePassword = useCallback((_current: string, _next: string) => {
    // Demo: no-op, would call backend
  }, []);

  const updateNotifications = useCallback((prefs: Partial<User['notifications']>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, notifications: { ...prev.notifications, ...prefs } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, orders, login, register, logout, updateProfile, updatePassword, updateNotifications }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
