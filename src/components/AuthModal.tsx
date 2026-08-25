import { useState } from 'react';
import {
  X, LogIn, UserPlus, Mail, Lock, User, Phone, Eye, EyeOff, Loader2,
  Check, AlertCircle, UserCircle, Building2,
} from 'lucide-react';
import { useAuth, type AccountType } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

interface AuthModalProps {
  mode: 'login' | 'register';
  onClose: () => void;
  onSwitch: (mode: 'login' | 'register') => void;
}

export default function AuthModal({ mode, onClose, onSwitch }: AuthModalProps) {
  const { login, register } = useAuth();
  const { notify } = useToast();
  const [tab, setTab] = useState<'login' | 'register'>(mode);
  const [loading, setLoading] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regType, setRegType] = useState<AccountType>('personal');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});

  const switchTab = (newTab: 'login' | 'register') => {
    setTab(newTab);
    setLoginErrors({});
    setRegErrors({});
    onSwitch(newTab);
  };

  // Validation helpers
  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^\+252\s?(63|65)\s?\d{6,7}$/.test(phone.replace(/\s/g, ' '));

  const passwordStrength = (pwd: string): { score: number; label: string; color: string } => {
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 10) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    const levels = [
      { label: 'Too short', color: 'bg-slate-200' },
      { label: 'Weak', color: 'bg-red-400' },
      { label: 'Fair', color: 'bg-gold-400' },
      { label: 'Good', color: 'bg-blue-400' },
      { label: 'Strong', color: 'bg-green-500' },
      { label: 'Very strong', color: 'bg-green-600' },
    ];
    return { score, ...levels[score] };
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!loginEmail) errors.email = 'Email is required';
    else if (!validateEmail(loginEmail)) errors.email = 'Invalid email format';
    if (!loginPassword) errors.password = 'Password is required';
    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await login(loginEmail, loginPassword);
      notify('success', 'Welcome back! You are now signed in.');
      onClose();
    } catch {
      notify('error', 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!regName) errors.name = 'Full name is required';
    if (!regEmail) errors.email = 'Email is required';
    else if (!validateEmail(regEmail)) errors.email = 'Invalid email format';
    if (!regPhone) errors.phone = 'Mobile number is required';
    else if (!validatePhone(regPhone)) errors.phone = 'Format: +252 63 XXXXXXX or +252 65 XXXXXXX';
    if (!regPassword) errors.password = 'Password is required';
    else if (regPassword.length < 6) errors.password = 'At least 6 characters';
    if (regConfirm !== regPassword) errors.confirm = 'Passwords do not match';
    setRegErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      await register({ name: regName, email: regEmail, phone: regPhone, password: regPassword, accountType: regType });
      notify('success', 'Account created! Welcome to Sahan Motors.');
      onClose();
    } catch {
      notify('error', 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const strength = passwordStrength(regPassword);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-navy-900 px-6 py-6">
          <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              {tab === 'login' ? <LogIn className="w-5 h-5 text-navy-900" /> : <UserPlus className="w-5 h-5 text-navy-900" />}
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-xl">
                {tab === 'login' ? 'Welcome Back' : 'Create Account'}
              </h3>
              <p className="text-slate-400 text-sm">
                {tab === 'login' ? 'Sign in to your Sahan Motors account' : 'Join Sahan Motors today'}
              </p>
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => switchTab('login')}
            className={`flex-1 py-3 text-sm font-semibold transition-colors relative ${
              tab === 'login' ? 'text-navy-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Sign In
            {tab === 'login' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />}
          </button>
          <button
            onClick={() => switchTab('register')}
            className={`flex-1 py-3 text-sm font-semibold transition-colors relative ${
              tab === 'register' ? 'text-navy-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Create Account
            {tab === 'register' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />}
          </button>
        </div>

        {/* Forms */}
        <div className="px-6 py-6">
          {tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <FormField
                icon={Mail}
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={loginEmail}
                onChange={setLoginEmail}
                error={loginErrors.email}
              />

              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Password</label>
                <div className={`flex items-center gap-2 px-3.5 py-3 rounded-xl border transition-colors ${
                  loginErrors.password ? 'border-red-400' : 'border-slate-200 focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-400/20'
                }`}>
                  <Lock className="w-[18px] h-[18px] text-slate-400" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="flex-1 text-sm text-navy-900 outline-none bg-transparent placeholder:text-slate-400"
                  />
                  <button type="button" onClick={() => setShowLoginPassword(!showLoginPassword)} className="text-slate-400 hover:text-navy-700">
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {loginErrors.password && <FieldError msg={loginErrors.password} />}
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input type="checkbox" className="rounded accent-gold-500 w-4 h-4" />
                  Remember me
                </label>
                <button type="button" onClick={() => notify('info', 'Password reset link sent to your email.')} className="text-gold-500 hover:text-gold-600 font-medium">
                  Forgot password?
                </button>
              </div>

              <SubmitButton loading={loading} label="Sign In" />

              <p className="text-center text-sm text-slate-500">
                Don't have an account?{' '}
                <button type="button" onClick={() => switchTab('register')} className="text-gold-500 hover:text-gold-600 font-semibold">
                  Register
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <FormField
                icon={User}
                label="Full Name"
                type="text"
                placeholder="Ahmed Ali"
                value={regName}
                onChange={setRegName}
                error={regErrors.name}
              />

              <FormField
                icon={Mail}
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={regEmail}
                onChange={setRegEmail}
                error={regErrors.email}
              />

              <FormField
                icon={Phone}
                label="Somali Mobile Number"
                type="tel"
                placeholder="+252 63 4123456"
                value={regPhone}
                onChange={setRegPhone}
                error={regErrors.phone}
              />

              {/* Account type selector */}
              <div>
                <label className="text-xs font-medium text-slate-600 mb-2 block">Account Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRegType('personal')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                      regType === 'personal' ? 'border-gold-400 bg-gold-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <UserCircle className={`w-6 h-6 ${regType === 'personal' ? 'text-gold-500' : 'text-slate-400'}`} />
                    <span className={`text-xs font-medium ${regType === 'personal' ? 'text-navy-900' : 'text-slate-500'}`}>
                      Personal
                    </span>
                    <span className="text-[10px] text-slate-400">Buyer / Renter</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegType('dealer')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                      regType === 'dealer' ? 'border-gold-400 bg-gold-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Building2 className={`w-6 h-6 ${regType === 'dealer' ? 'text-gold-500' : 'text-slate-400'}`} />
                    <span className={`text-xs font-medium ${regType === 'dealer' ? 'text-navy-900' : 'text-slate-500'}`}>
                      Dealer
                    </span>
                    <span className="text-[10px] text-slate-400">Showroom Rep</span>
                  </button>
                </div>
              </div>

              {/* Password with strength */}
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Password</label>
                <div className={`flex items-center gap-2 px-3.5 py-3 rounded-xl border transition-colors ${
                  regErrors.password ? 'border-red-400' : 'border-slate-200 focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-400/20'
                }`}>
                  <Lock className="w-[18px] h-[18px] text-slate-400" />
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="flex-1 text-sm text-navy-900 outline-none bg-transparent placeholder:text-slate-400"
                  />
                  <button type="button" onClick={() => setShowRegPassword(!showRegPassword)} className="text-slate-400 hover:text-navy-700">
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {regPassword && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            i <= strength.score ? strength.color : 'bg-slate-100'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-500 mt-1 block">Password strength: {strength.label}</span>
                  </div>
                )}
                {regErrors.password && <FieldError msg={regErrors.password} />}
              </div>

              {/* Confirm password */}
              <div>
                <label className="text-xs font-medium text-slate-600 mb-1 block">Confirm Password</label>
                <div className={`flex items-center gap-2 px-3.5 py-3 rounded-xl border transition-colors ${
                  regErrors.confirm ? 'border-red-400' : regConfirm && regConfirm === regPassword ? 'border-green-400' : 'border-slate-200 focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-400/20'
                }`}>
                  <Lock className="w-[18px] h-[18px] text-slate-400" />
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    className="flex-1 text-sm text-navy-900 outline-none bg-transparent placeholder:text-slate-400"
                  />
                  {regConfirm && regConfirm === regPassword && <Check className="w-4 h-4 text-green-500" />}
                </div>
                {regErrors.confirm && <FieldError msg={regErrors.confirm} />}
              </div>

              <SubmitButton loading={loading} label="Create Account" />

              <p className="text-center text-sm text-slate-500">
                Already have an account?{' '}
                <button type="button" onClick={() => switchTab('login')} className="text-gold-500 hover:text-gold-600 font-semibold">
                  Sign In
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function FormField({
  icon: Icon,
  label,
  type,
  placeholder,
  value,
  onChange,
  error,
}: {
  icon: typeof Mail;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-600 mb-1 block">{label}</label>
      <div className={`flex items-center gap-2 px-3.5 py-3 rounded-xl border transition-colors ${
        error ? 'border-red-400' : 'border-slate-200 focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-400/20'
      }`}>
        <Icon className="w-[18px] h-[18px] text-slate-400" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 text-sm text-navy-900 outline-none bg-transparent placeholder:text-slate-400"
        />
      </div>
      {error && <FieldError msg={error} />}
    </div>
  );
}

function FieldError({ msg }: { msg: string }) {
  return (
    <div className="flex items-center gap-1.5 mt-1.5 text-red-500">
      <AlertCircle className="w-3.5 h-3.5" />
      <span className="text-xs">{msg}</span>
    </div>
  );
}

function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 py-3 bg-gold-500 hover:bg-gold-400 disabled:bg-slate-300 text-navy-900 font-semibold rounded-xl transition-colors shadow-glow disabled:cursor-not-allowed"
    >
      {loading && <Loader2 className="w-5 h-5 animate-spin" />}
      {loading ? 'Please wait...' : label}
    </button>
  );
}
