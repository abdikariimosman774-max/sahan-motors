import { useState, useCallback, useEffect } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedVehicles from '@/components/FeaturedVehicles';
import WhyChooseUs from '@/components/WhyChooseUs';
import PopularBrands from '@/components/PopularBrands';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import BuyCarsPage from '@/pages/BuyCarsPage';
import RentCarsPage from '@/pages/RentCarsPage';
import CarDetailsPage from '@/pages/CarDetailsPage';
import WishlistPage from '@/pages/WishlistPage';
import ProfilePage from '@/pages/ProfilePage';
import { useRouter, type Route } from '@/router';

const WISHLIST_KEY = 'sahan-motors-wishlist';

function AppContent() {
  const { route, navigate } = useRouter();
  const { user, logout } = useAuth();
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);

  // Load wishlist from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(WISHLIST_KEY);
    if (stored) {
      try {
        setWishlist(new Set(JSON.parse(stored)));
      } catch { /* ignore */ }
    }
  }, []);

  // Persist wishlist to localStorage
  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify([...wishlist]));
  }, [wishlist]);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((to: Route) => {
    navigate(to);
  }, [navigate]);

  const handleLogout = useCallback(() => {
    logout();
    navigate({ name: 'home' });
  }, [logout, navigate]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        wishlistCount={wishlist.size}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      <main>
        {route.name === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <FeaturedVehicles
              wishlist={wishlist}
              onToggleWishlist={toggleWishlist}
              onNavigate={handleNavigate}
            />
            <WhyChooseUs />
            <PopularBrands />
          </>
        )}
        {route.name === 'buy' && (
          <BuyCarsPage
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            navigate={handleNavigate}
          />
        )}
        {route.name === 'rent' && (
          <RentCarsPage
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            navigate={handleNavigate}
          />
        )}
        {route.name === 'details' && (
          <CarDetailsPage
            id={route.id}
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            navigate={handleNavigate}
          />
        )}
        {route.name === 'wishlist' && (
          <WishlistPage
            wishlist={wishlist}
            onToggleWishlist={toggleWishlist}
            navigate={handleNavigate}
          />
        )}
        {route.name === 'profile' && (
          <ProfilePage
            navigate={handleNavigate}
            initialTab={route.tab}
            onLogout={handleLogout}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitch={(mode) => setAuthMode(mode)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}
