import { Heart, Search, Trash2, ShoppingCart, CalendarDays, Eye } from 'lucide-react';
import { vehicles, getVehicleById } from '@/data/vehicles';
import VehicleCard from '@/components/VehicleCard';
import type { Route } from '@/router';

interface WishlistPageProps {
  wishlist: Set<string>;
  onToggleWishlist: (id: string) => void;
  navigate: (route: Route) => void;
}

export default function WishlistPage({ wishlist, onToggleWishlist, navigate }: WishlistPageProps) {
  const savedVehicles = vehicles.filter((v) => wishlist.has(v.id));

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-400 mb-2">
            <button onClick={() => navigate({ name: 'home' })} className="hover:text-gold-400 transition-colors">Home</button>
            <span className="mx-2">/</span>
            <span className="text-white">Wishlist</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gold-500/20 flex items-center justify-center">
              <Heart className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">My Saved Vehicles</h1>
              <p className="mt-1 text-slate-400">
                {savedVehicles.length > 0
                  ? `${savedVehicles.length} vehicle${savedVehicles.length > 1 ? 's' : ''} saved`
                  : 'No vehicles saved yet'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {savedVehicles.length > 0 ? (
          <>
            {/* Quick actions bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-600">
                Click the heart on any card to remove it from your wishlist
              </p>
              <button
                onClick={() => navigate({ name: 'buy' })}
                className="text-sm font-medium text-gold-500 hover:text-gold-600 transition-colors"
              >
                Browse more cars →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {savedVehicles.map((vehicle) => (
                <div key={vehicle.id} className="relative">
                  <VehicleCard
                    vehicle={vehicle}
                    isWishlisted={true}
                    onToggleWishlist={onToggleWishlist}
                    onViewDetails={(id) => navigate({ name: 'details', id })}
                    actionLabel={vehicle.type === 'rent' ? 'Rent Now' : 'View Details'}
                  />
                  {/* Remove button overlay */}
                  <button
                    onClick={() => onToggleWishlist(vehicle.id)}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-10"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-white shadow-card flex items-center justify-center mb-6 border border-slate-100">
              <Heart className="w-12 h-12 text-slate-300" />
            </div>
            <h2 className="font-display font-bold text-navy-900 text-xl">Your wishlist is empty</h2>
            <p className="mt-2 text-slate-500 max-w-md">
              Start saving vehicles you're interested in by clicking the heart icon on any car. They'll appear here for quick access.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate({ name: 'buy' })}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold rounded-xl transition-colors shadow-glow"
              >
                <Search className="w-5 h-5" />
                Browse Cars for Sale
              </button>
              <button
                onClick={() => navigate({ name: 'rent' })}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-navy-900 text-navy-900 font-semibold rounded-xl hover:bg-navy-900 hover:text-white transition-all"
              >
                <CalendarDays className="w-5 h-5" />
                Browse Rental Cars
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
