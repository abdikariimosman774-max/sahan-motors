import { useState, useMemo } from 'react';
import { SlidersHorizontal, Search, Calendar, Calculator } from 'lucide-react';
import VehicleCard from '@/components/VehicleCard';
import FilterSidebar, { defaultFilters, type FilterState } from '@/components/FilterSidebar';
import { vehicles, brandOptions } from '@/data/vehicles';
import type { Route } from '@/router';

interface RentCarsPageProps {
  wishlist: Set<string>;
  onToggleWishlist: (id: string) => void;
  navigate: (route: Route) => void;
}

type SortOption = 'price-low' | 'price-high' | 'newest';

const sortLabels: Record<SortOption, string> = {
  'price-low': 'Daily Rate: Low to High',
  'price-high': 'Daily Rate: High to Low',
  'newest': 'Newest Listed',
};

export default function RentCarsPage({ wishlist, onToggleWishlist, navigate }: RentCarsPageProps) {
  const [filters, setFilters] = useState<FilterState>({
    ...defaultFilters,
    priceMin: 0,
    priceMax: 500,
    yearMin: 2015,
    yearMax: 2026,
  });
  const [sort, setSort] = useState<SortOption>('price-low');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Rate calculator state
  const [calcDays, setCalcDays] = useState(3);
  const [calcVehicleId, setCalcVehicleId] = useState(
    vehicles.find((v) => v.type === 'rent')?.id ?? ''
  );

  const calcVehicle = vehicles.find((v) => v.id === calcVehicleId && v.type === 'rent');
  const calcTotal = calcVehicle ? calcVehicle.price * calcDays : 0;

  const filtered = useMemo(() => {
    let result = vehicles.filter((v) => v.type === 'rent');

    if (filters.brands.length > 0) result = result.filter((v) => filters.brands.includes(v.brand));
    result = result.filter((v) => v.price >= filters.priceMin && v.price <= filters.priceMax);
    result = result.filter((v) => v.year >= filters.yearMin && v.year <= filters.yearMax);
    if (filters.transmissions.length > 0) result = result.filter((v) => filters.transmissions.includes(v.transmission));
    if (filters.fuels.length > 0) result = result.filter((v) => filters.fuels.includes(v.fuel));
    if (filters.bodyTypes.length > 0) result = result.filter((v) => filters.bodyTypes.includes(v.bodyType));
    if (filters.locations.length > 0) result = result.filter((v) => filters.locations.includes(v.location));
    if (filters.passengers) result = result.filter((v) => v.passengers >= (filters.passengers ?? 0));

    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime()); break;
    }

    return result;
  }, [filters, sort]);

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-slate-50">
      {/* Page header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-400 mb-2">
            <button onClick={() => navigate({ name: 'home' })} className="hover:text-gold-400 transition-colors">Home</button>
            <span className="mx-2">/</span>
            <span className="text-white">Rent Cars</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Vehicles For Rent</h1>
          <p className="mt-2 text-slate-400">
            {vehicles.filter((v) => v.type === 'rent').length} rental vehicles available. Daily, weekly, and monthly rates.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar + Calculator */}
          <div className="w-72 shrink-0 hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {/* Rate Calculator */}
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-5 shadow-card">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                    <Calculator className="w-4 h-4 text-gold-400" />
                  </div>
                  <h3 className="font-display font-semibold text-white text-sm">Rate Calculator</h3>
                </div>

                <label className="text-xs text-slate-400 mb-1.5 block">Select Vehicle</label>
                <select
                  value={calcVehicleId}
                  onChange={(e) => setCalcVehicleId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white text-sm cursor-pointer outline-none focus:ring-2 focus:ring-gold-400 mb-4"
                >
                  {vehicles.filter((v) => v.type === 'rent').map((v) => (
                    <option key={v.id} value={v.id} className="text-navy-900">{v.title}</option>
                  ))}
                </select>

                <label className="text-xs text-slate-400 mb-1.5 block">Number of Days</label>
                <div className="flex items-center gap-3 mb-4">
                  <button
                    onClick={() => setCalcDays(Math.max(1, calcDays - 1))}
                    className="w-8 h-8 rounded-lg bg-white/10 text-white font-bold hover:bg-white/20 transition-colors"
                  >
                    –
                  </button>
                  <span className="flex-1 text-center text-white font-bold text-lg">{calcDays}</span>
                  <button
                    onClick={() => setCalcDays(calcDays + 1)}
                    className="w-8 h-8 rounded-lg bg-white/10 text-white font-bold hover:bg-white/20 transition-colors"
                  >
                    +
                  </button>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-slate-400">Daily Rate</span>
                    <span className="text-white font-medium">${calcVehicle?.price ?? 0}/day</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-gold-400 font-semibold">Estimated Total</span>
                    <span className="text-gold-400 font-bold text-xl">${calcTotal.toLocaleString()}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Includes insurance & basic mileage</p>
                </div>
              </div>

              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                isOpen={true}
                onClose={() => {}}
                brandOptions={brandOptions}
                priceMin={20}
                priceMax={500}
                priceLabel="Daily Rate Range"
                showRentalOptions
              />
            </div>
          </div>

          {/* Mobile sidebar */}
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            brandOptions={brandOptions}
            priceMin={20}
            priceMax={500}
            priceLabel="Daily Rate Range"
            showRentalOptions
          />

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-navy-900 shadow-sm"
                >
                  <SlidersHorizontal className="w-4 h-4 text-gold-500" />
                  Filters
                </button>
                <p className="text-sm text-slate-600">
                  <span className="font-semibold text-navy-900">{filtered.length}</span> vehicles available
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 hidden sm:block">Sort by:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-navy-900 bg-white cursor-pointer focus:ring-2 focus:ring-gold-400 outline-none shadow-sm"
                >
                  {Object.entries(sortLabels).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    isWishlisted={wishlist.has(vehicle.id)}
                    onToggleWishlist={onToggleWishlist}
                    onViewDetails={(id) => navigate({ name: 'details', id })}
                    actionLabel="Rent Now"
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 text-lg">No vehicles found</h3>
                <p className="mt-1 text-sm text-slate-500">Try adjusting your filters to see more results.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
