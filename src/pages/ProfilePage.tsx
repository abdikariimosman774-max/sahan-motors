import { useState } from 'react';
import {
  User as UserIcon, ShoppingBag, Settings, LogOut, Mail, Phone, Calendar,
  Edit2, Check, X, Lock, Bell, FileText, Receipt, Car, Clock, CheckCircle2,
  Loader2, Camera, Shield,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { getVehicleById } from '@/data/vehicles';
import type { Route } from '@/router';

interface ProfilePageProps {
  navigate: (route: Route) => void;
  initialTab?: 'profile' | 'orders' | 'settings';
  onLogout: () => void;
}

type Tab = 'profile' | 'orders' | 'settings';

export default function ProfilePage({ navigate, initialTab = 'profile', onLogout }: ProfilePageProps) {
  const { user, orders, updateProfile, updatePassword, updateNotifications } = useAuth();
  const { notify } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editPhone, setEditPhone] = useState(user?.phone ?? '');
  const [editAvatar, setEditAvatar] = useState(user?.avatar ?? '');

  // Password form
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);

  if (!user) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
          <UserIcon className="w-10 h-10 text-slate-300" />
        </div>
        <h1 className="text-xl font-bold text-navy-900">Please sign in</h1>
        <p className="mt-2 text-slate-500">You need to be logged in to view your dashboard.</p>
        <button
          onClick={() => navigate({ name: 'home' })}
          className="mt-6 px-6 py-3 bg-navy-900 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: typeof UserIcon }[] = [
    { id: 'profile', label: 'My Profile Info', icon: UserIcon },
    { id: 'orders', label: 'Active Rentals & Purchases', icon: ShoppingBag },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  const handleSaveProfile = () => {
    updateProfile({ name: editName, phone: editPhone, avatar: editAvatar });
    setEditing(false);
    notify('success', 'Profile updated successfully.');
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPwd || !newPwd || !confirmPwd) {
      notify('error', 'Please fill in all password fields.');
      return;
    }
    if (newPwd !== confirmPwd) {
      notify('error', 'New passwords do not match.');
      return;
    }
    if (newPwd.length < 6) {
      notify('error', 'Password must be at least 6 characters.');
      return;
    }
    setPwdLoading(true);
    setTimeout(() => {
      updatePassword(currentPwd, newPwd);
      setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
      setPwdLoading(false);
      notify('success', 'Password updated successfully.');
    }, 800);
  };

  const handleLogout = () => {
    onLogout();
    navigate({ name: 'home' });
  };

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-400 mb-2">
            <button onClick={() => navigate({ name: 'home' })} className="hover:text-gold-400 transition-colors">Home</button>
            <span className="mx-2">/</span>
            <span className="text-white">Dashboard</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-2xl shadow-glow">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full rounded-2xl object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">{user.name}</h1>
              <p className="text-slate-400 text-sm">
                {user.accountType === 'dealer' ? 'Dealer / Showroom Representative' : 'Personal Buyer / Renter'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-3 lg:sticky lg:top-24">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-gold-400' : 'text-slate-400'}`} />
                    <span className="text-left flex-1 hidden sm:block lg:block">{tab.label}</span>
                    <span className="text-left flex-1 sm:hidden lg:hidden">{tab.label.split(' ')[0]}</span>
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors border-t border-slate-100 mt-2 pt-3"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'profile' && (
              <ProfileTab
                user={user}
                editing={editing}
                editName={editName}
                editPhone={editPhone}
                editAvatar={editAvatar}
                onEdit={() => { setEditName(user.name); setEditPhone(user.phone); setEditAvatar(user.avatar); setEditing(true); }}
                onCancel={() => setEditing(false)}
                onSave={handleSaveProfile}
                onNameChange={setEditName}
                onPhoneChange={setEditPhone}
                onAvatarChange={setEditAvatar}
              />
            )}
            {activeTab === 'orders' && <OrdersTab orders={orders} navigate={navigate} />}
            {activeTab === 'settings' && (
              <SettingsTab
                user={user}
                currentPwd={currentPwd}
                newPwd={newPwd}
                confirmPwd={confirmPwd}
                pwdLoading={pwdLoading}
                onCurrentPwdChange={setCurrentPwd}
                onNewPwdChange={setNewPwd}
                onConfirmPwdChange={setConfirmPwd}
                onPasswordUpdate={handlePasswordUpdate}
                onNotificationChange={updateNotifications}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Profile Tab ---
function ProfileTab({
  user, editing, editName, editPhone, editAvatar,
  onEdit, onCancel, onSave,
  onNameChange, onPhoneChange, onAvatarChange,
}: {
  user: ReturnType<typeof useAuth>['user'];
  editing: boolean;
  editName: string;
  editPhone: string;
  editAvatar: string;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onNameChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
  onAvatarChange: (v: string) => void;
}) {
  if (!user) return null;

  return (
    <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-navy-900 text-xl">Profile Information</h2>
        {!editing ? (
          <button onClick={onEdit} className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-navy-900 bg-navy-50 hover:bg-navy-100 rounded-lg transition-colors">
            <Edit2 className="w-4 h-4" /> Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={onCancel} className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
              <X className="w-4 h-4" /> Cancel
            </button>
            <button onClick={onSave} className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-navy-900 bg-gold-500 hover:bg-gold-400 rounded-lg transition-colors">
              <Check className="w-4 h-4" /> Save
            </button>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-5 mb-8">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-4xl shadow-glow shrink-0">
          {editing && editAvatar ? (
            <img src={editAvatar} alt="Avatar" className="w-full h-full rounded-2xl object-cover" />
          ) : !editing && user.avatar ? (
            <img src={user.avatar} alt="Avatar" className="w-full h-full rounded-2xl object-cover" />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>
        {editing && (
          <div className="flex-1">
            <label className="text-xs font-medium text-slate-600 mb-1 block flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" /> Profile Photo URL
            </label>
            <input
              type="text"
              value={editAvatar}
              onChange={(e) => onAvatarChange(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
            />
            <p className="text-xs text-slate-400 mt-1">Paste an image URL to update your photo</p>
          </div>
        )}
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <InfoField icon={UserIcon} label="Full Name" value={user.name} editing={editing} editValue={editName} onChange={onNameChange} />
        <InfoField icon={Mail} label="Email Address" value={user.email} editing={false} verified />
        <InfoField icon={Phone} label="Phone Number" value={user.phone} editing={editing} editValue={editPhone} onChange={onPhoneChange} />
        <InfoField icon={Calendar} label="Member Since" value={new Date(user.memberSince).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} editing={false} />
      </div>

      {/* Account type badge */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <Shield className="w-4 h-4 text-gold-500" />
          <span>Account type: <span className="font-semibold text-navy-900">{user.accountType === 'dealer' ? 'Dealer / Showroom Representative' : 'Personal Buyer / Renter'}</span></span>
        </div>
      </div>
    </div>
  );
}

function InfoField({
  icon: Icon, label, value, editing, editValue, onChange, verified,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  editing: boolean;
  editValue?: string;
  onChange?: (v: string) => void;
  verified?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-500 mb-1.5 block flex items-center gap-1">
        <Icon className="w-3.5 h-3.5" /> {label}
        {verified && <CheckCircle2 className="w-3 h-3 text-green-500" />}
      </label>
      {editing && onChange ? (
        <input
          type="text"
          value={editValue ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 outline-none focus:ring-2 focus:ring-gold-400"
        />
      ) : (
        <p className="text-sm font-semibold text-navy-900">{value}</p>
      )}
    </div>
  );
}

// --- Orders Tab ---
function OrdersTab({ orders, navigate }: { orders: ReturnType<typeof useAuth>['orders']; navigate: (route: Route) => void }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8 text-slate-300" />
        </div>
        <h3 className="font-display font-semibold text-navy-900 text-lg">No orders yet</h3>
        <p className="mt-1 text-sm text-slate-500">Your purchase and rental history will appear here.</p>
        <button onClick={() => navigate({ name: 'buy' })} className="mt-6 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold rounded-xl transition-colors">
          Browse Vehicles
        </button>
      </div>
    );
  }

  const statusConfig: Record<string, { bg: string; text: string; icon: typeof CheckCircle2 }> = {
    'Paid': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle2 },
    'Processing': { bg: 'bg-gold-100', text: 'text-gold-700', icon: Clock },
    'Active Rental': { bg: 'bg-blue-100', text: 'text-blue-700', icon: Car },
    'Completed': { bg: 'bg-slate-100', text: 'text-slate-600', icon: CheckCircle2 },
  };

  return (
    <div className="bg-white rounded-2xl shadow-card border border-slate-100 overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100">
        <h2 className="font-display font-bold text-navy-900 text-xl">My Purchases & Rentals</h2>
        <p className="text-sm text-slate-500 mt-1">{orders.length} total orders</p>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              {['Order ID', 'Vehicle', 'Type', 'Date', 'Amount', 'Status', ''].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const sc = statusConfig[order.status];
              return (
                <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-slate-600">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={order.vehicleImage} alt={order.vehicleName} className="w-12 h-12 rounded-lg object-cover" />
                      <span className="text-sm font-medium text-navy-900">{order.vehicleName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{order.orderType}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td className="px-6 py-4 text-sm font-bold text-navy-900">${order.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${sc.bg} ${sc.text}`}>
                      <sc.icon className="w-3 h-3" />
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {order.status === 'Completed' || order.status === 'Paid' ? (
                      <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-navy-900 bg-navy-50 hover:bg-navy-100 rounded-lg transition-colors">
                        <Receipt className="w-3.5 h-3.5" /> View Receipt
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-slate-100">
        {orders.map((order) => {
          const sc = statusConfig[order.status];
          return (
            <div key={order.id} className="p-4">
              <div className="flex items-start gap-3">
                <img src={order.vehicleImage} alt={order.vehicleName} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy-900 truncate">{order.vehicleName}</p>
                  <p className="text-xs text-slate-500 font-mono">{order.id}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-900">${order.totalAmount.toLocaleString()}</span>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${sc.bg} ${sc.text}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{order.orderType} • {new Date(order.date).toLocaleDateString()}</p>
                </div>
              </div>
              {(order.status === 'Completed' || order.status === 'Paid') && (
                <button className="mt-3 flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-navy-900 bg-navy-50 rounded-lg transition-colors">
                  <Receipt className="w-3.5 h-3.5" /> View Receipt
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- Settings Tab ---
function SettingsTab({
  user, currentPwd, newPwd, confirmPwd, pwdLoading,
  onCurrentPwdChange, onNewPwdChange, onConfirmPwdChange, onPasswordUpdate, onNotificationChange,
}: {
  user: ReturnType<typeof useAuth>['user'];
  currentPwd: string;
  newPwd: string;
  confirmPwd: string;
  pwdLoading: boolean;
  onCurrentPwdChange: (v: string) => void;
  onNewPwdChange: (v: string) => void;
  onConfirmPwdChange: (v: string) => void;
  onPasswordUpdate: (e: React.FormEvent) => void;
  onNotificationChange: (prefs: { smsAlerts?: boolean; emailInvoices?: boolean }) => void;
}) {
  if (!user) return null;

  return (
    <div className="space-y-6">
      {/* Password update */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center">
            <Lock className="w-4 h-4 text-gold-500" />
          </div>
          <h2 className="font-display font-bold text-navy-900 text-xl">Update Password</h2>
        </div>

        <form onSubmit={onPasswordUpdate} className="space-y-4 max-w-md">
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">Current Password</label>
            <input
              type="password"
              value={currentPwd}
              onChange={(e) => onCurrentPwdChange(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">New Password</label>
            <input
              type="password"
              value={newPwd}
              onChange={(e) => onNewPwdChange(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">Confirm New Password</label>
            <input
              type="password"
              value={confirmPwd}
              onChange={(e) => onConfirmPwdChange(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <button
            type="submit"
            disabled={pwdLoading}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 disabled:bg-slate-300 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            {pwdLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            {pwdLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gold-500/10 flex items-center justify-center">
            <Bell className="w-4 h-4 text-gold-500" />
          </div>
          <h2 className="font-display font-bold text-navy-900 text-xl">Notification Preferences</h2>
        </div>

        <div className="space-y-4">
          <ToggleRow
            label="SMS Alerts for Rentals"
            desc="Receive text messages about your rental status and reminders"
            checked={user.notifications.smsAlerts}
            onChange={(v) => onNotificationChange({ smsAlerts: v })}
          />
          <ToggleRow
            label="Email Invoices"
            desc="Receive invoices and receipts via email"
            checked={user.notifications.emailInvoices}
            onChange={(v) => onNotificationChange({ emailInvoices: v })}
          />
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, checked, onChange }: { label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <p className="text-sm font-medium text-navy-900">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${checked ? 'bg-gold-500' : 'bg-slate-200'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-6' : ''}`}
        />
      </button>
    </div>
  );
}
