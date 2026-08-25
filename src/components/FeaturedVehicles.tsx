import { useState } from 'react';
import VehicleCard from './VehicleCard';
import { vehicles } from '@/data/vehicles';
import type { Route } from '@/router';

interface FeaturedVehiclesProps {
  wishlist: Set<string>;
  onToggleWishlist: (id: string) => void;
  onNavigate: (route: Route) => void;
}

export default function FeaturedVehicles({ wishlist, onToggleWishlist, onNavigate }: FeaturedVehiclesProps) {
  const [tab, setTab] = useState<'sale' | 'rent'>('sale');

  const filtered = vehicles.filter((v) => v.type === tab);

  return (
    <section id="inventory" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            Our Fleet
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-navy-900">
            Featured Vehicles
          </h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
            Hand-picked, inspected and ready to drive. Browse our most sought-after cars for sale and rent.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex gap-1 p-1 bg-white rounded-xl shadow-sm border border-slate-100">
            <button
              onClick={() => setTab('sale')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                tab === 'sale'
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Top Sales Vehicles
            </button>
            <button
              onClick={() => setTab('rent')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                tab === 'rent'
                  ? 'bg-navy-900 text-white shadow-md'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              Popular Rentals
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              isWishlisted={wishlist.has(vehicle.id)}
              onToggleWishlist={onToggleWishlist}
              onViewDetails={(id) => onNavigate({ name: 'details', id })}
            />
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate({ name: tab === 'sale' ? 'buy' : 'rent' })}
            className="px-8 py-3.5 bg-white border-2 border-navy-900 text-navy-900 font-semibold rounded-xl hover:bg-navy-900 hover:text-white transition-all"
          >
            View All {tab === 'sale' ? 'For Sale' : 'For Rent'}
          </button>
        </div>
      </div>
    </section>
  );
}
