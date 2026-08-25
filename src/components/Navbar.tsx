import { useState, useEffect } from 'react';
import { Car, Heart, Menu, X, LogIn, UserPlus, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';
import type { Route } from '@/router';
import type { User } from '@/context/AuthContext';

interface NavbarProps {
  wishlistCount: number;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onNavigate: (route: Route) => void;
  user: User | null;
  onLogout: () => void;
}

const navLinks: { label: string; route: Route }[] = [
  { label: 'Home', route: { name: 'home' } },
  { label: 'Buy Cars', route: { name: 'buy' } },
  { label: 'Rent Cars', route: { name: 'rent' } },
  { label: 'About Us', route: { name: 'home' } },
  { label: 'Contact', route: { name: 'home' } },
];

export default function Navbar({ wishlistCount, onOpenAuth, onNavigate, user, onLogout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/90 backdrop-blur-lg shadow-lg border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => onNavigate({ name: 'home' })} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
              <Car className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-white text-lg tracking-tight">
                Sahan Motors
              </span>
              <span className="text-gold-400 text-[10px] font-medium tracking-widest uppercase">
                Hargeisa
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => onNavigate(link.route)}
                className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
            {/* Wishlist */}
            <button
              onClick={() => onNavigate({ name: 'wishlist' })}
              className="relative px-4 py-2 text-sm font-medium text-slate-200 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5 flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4" />
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 right-0 bg-gold-500 text-navy-900 text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>

          {/* Action buttons / User menu */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-900 font-bold text-sm">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className="text-sm font-medium text-white max-w-[100px] truncate">{user.name}</span>
                </button>

                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-20 animate-scale-in">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-semibold text-navy-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => { onNavigate({ name: 'profile', tab: 'profile' }); setUserMenuOpen(false); }}
                        className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-slate-400" />
                        Dashboard
                      </button>
                      <button
                        onClick={() => { onNavigate({ name: 'wishlist' }); setUserMenuOpen(false); }}
                        className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        <Heart className="w-4 h-4 text-slate-400" />
                        My Wishlist
                      </button>
                      <button
                        onClick={() => { onLogout(); setUserMenuOpen(false); }}
                        className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors border-t border-slate-100"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => onOpenAuth('login')}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-navy-900 bg-gold-500 rounded-lg hover:bg-gold-400 transition-colors shadow-glow"
                >
                  <UserPlus className="w-4 h-4" />
                  Register
                </button>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-900/95 backdrop-blur-lg border-t border-white/5 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => { onNavigate(link.route); setMobileOpen(false); }}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-slate-200 hover:text-gold-400 hover:bg-white/5 rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => { onNavigate({ name: 'wishlist' }); setMobileOpen(false); }}
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-200 hover:text-gold-400 hover:bg-white/5 rounded-lg transition-colors w-full"
            >
              <Heart className="w-4 h-4" />
              Wishlist
              {wishlistCount > 0 && (
                <span className="bg-gold-500 text-navy-900 text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <div className="pt-3 flex flex-col gap-2 border-t border-white/10">
              {user ? (
                <>
                  <button
                    onClick={() => { onNavigate({ name: 'profile', tab: 'profile' }); setMobileOpen(false); }}
                    className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <UserIcon className="w-4 h-4" />
                    {user.name}
                  </button>
                  <button
                    onClick={() => { onLogout(); setMobileOpen(false); }}
                    className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-white bg-red-500/80 rounded-lg hover:bg-red-500 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { onOpenAuth('login'); setMobileOpen(false); }}
                    className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    Login
                  </button>
                  <button
                    onClick={() => { onOpenAuth('register'); setMobileOpen(false); }}
                    className="flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-navy-900 bg-gold-500 rounded-lg hover:bg-gold-400 transition-colors"
                  >
                    <UserPlus className="w-4 h-4" />
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
