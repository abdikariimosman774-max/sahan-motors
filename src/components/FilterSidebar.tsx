import { SlidersHorizontal, X, Check } from 'lucide-react';
import type {
  BodyType,
  FuelType,
  Location,
  Transmission,
} from '@/data/vehicles';
import {
  bodyTypeOptions,
  fuelTypeOptions,
  locationOptions,
  transmissionOptions,
} from '@/data/vehicles';

export interface FilterState {
  brands: string[];
  priceMin: number;
  priceMax: number;
  yearMin: number;
  yearMax: number;
  transmissions: Transmission[];
  fuels: FuelType[];
  bodyTypes: BodyType[];
  locations: Location[];
  passengers?: number;
  duration?: 'Daily' | 'Weekly' | 'Monthly';
}

export const defaultFilters: FilterState = {
  brands: [],
  priceMin: 0,
  priceMax: 150000,
  yearMin: 2015,
  yearMax: 2026,
  transmissions: [],
  fuels: [],
  bodyTypes: [],
  locations: [],
};

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  isRent?: boolean;
  isOpen: boolean;
  onClose: () => void;
  brandOptions: string[];
  priceMin: number;
  priceMax: number;
  priceLabel: string;
  showRentalOptions?: boolean;
}

export default function FilterSidebar({
  filters,
  onChange,
  isRent = false,
  isOpen,
  onClose,
  brandOptions,
  priceMin,
  priceMax,
  priceLabel,
  showRentalOptions = false,
}: FilterSidebarProps) {
  const toggleArray = <T,>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const update = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-navy-950/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-24 left-0 h-full lg:h-auto z-50 lg:z-auto w-80 lg:w-full shrink-0 bg-white lg:rounded-2xl shadow-card lg:shadow-card border border-slate-100 overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-gold-500" />
            <h3 className="font-display font-semibold text-navy-900 text-sm">Filters</h3>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-navy-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-5 space-y-6">
          {/* Brand */}
          <FilterGroup title="Brand">
            <div className="space-y-2">
              {brandOptions.map((brand) => (
                <CheckboxRow
                  key={brand}
                  label={brand}
                  checked={filters.brands.includes(brand)}
                  onChange={() => update({ brands: toggleArray(filters.brands, brand) })}
                />
              ))}
            </div>
          </FilterGroup>

          {/* Price Range */}
          <FilterGroup title={priceLabel}>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>${filters.priceMin.toLocaleString()}</span>
                <span>${filters.priceMax.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={priceMin}
                max={priceMax}
                value={filters.priceMax}
                onChange={(e) => update({ priceMax: Number(e.target.value) })}
                className="w-full accent-gold-500 cursor-pointer"
              />
              <input
                type="range"
                min={priceMin}
                max={priceMax}
                value={filters.priceMin}
                onChange={(e) => update({ priceMin: Number(e.target.value) })}
                className="w-full accent-gold-500 cursor-pointer"
              />
            </div>
          </FilterGroup>

          {/* Year Range */}
          <FilterGroup title="Year">
            <div className="flex items-center gap-2">
              <select
                value={filters.yearMin}
                onChange={(e) => update({ yearMin: Number(e.target.value) })}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm text-navy-900 bg-white cursor-pointer focus:ring-2 focus:ring-gold-400 outline-none"
              >
                {Array.from({ length: 2026 - 2015 + 1 }, (_, i) => 2015 + i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
              <span className="text-slate-400 text-sm">to</span>
              <select
                value={filters.yearMax}
                onChange={(e) => update({ yearMax: Number(e.target.value) })}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm text-navy-900 bg-white cursor-pointer focus:ring-2 focus:ring-gold-400 outline-none"
              >
                {Array.from({ length: 2026 - 2015 + 1 }, (_, i) => 2015 + i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </FilterGroup>

          {/* Transmission */}
          <FilterGroup title="Transmission">
            <div className="flex flex-wrap gap-2">
              {transmissionOptions.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  active={filters.transmissions.includes(t)}
                  onClick={() => update({ transmissions: toggleArray(filters.transmissions, t) })}
                />
              ))}
            </div>
          </FilterGroup>

          {/* Fuel Type */}
          <FilterGroup title="Fuel Type">
            <div className="flex flex-wrap gap-2">
              {fuelTypeOptions.map((f) => (
                <Chip
                  key={f}
                  label={f}
                  active={filters.fuels.includes(f)}
                  onClick={() => update({ fuels: toggleArray(filters.fuels, f) })}
                />
              ))}
            </div>
          </FilterGroup>

          {/* Body Type */}
          <FilterGroup title="Body Type">
            <div className="flex flex-wrap gap-2">
              {bodyTypeOptions.map((b) => (
                <Chip
                  key={b}
                  label={b}
                  active={filters.bodyTypes.includes(b)}
                  onClick={() => update({ bodyTypes: toggleArray(filters.bodyTypes, b) })}
                />
              ))}
            </div>
          </FilterGroup>

          {/* Location */}
          <FilterGroup title="Location">
            <div className="space-y-2">
              {locationOptions.map((loc) => (
                <CheckboxRow
                  key={loc}
                  label={loc}
                  checked={filters.locations.includes(loc)}
                  onChange={() => update({ locations: toggleArray(filters.locations, loc) })}
                />
              ))}
            </div>
          </FilterGroup>

          {/* Rental options */}
          {showRentalOptions && (
            <>
              <FilterGroup title="Rental Duration">
                <div className="flex flex-wrap gap-2">
                  {(['Daily', 'Weekly', 'Monthly'] as const).map((d) => (
                    <Chip
                      key={d}
                      label={d}
                      active={filters.duration === d}
                      onClick={() =>
                        update({ duration: filters.duration === d ? undefined : d })
                      }
                    />
                  ))}
                </div>
              </FilterGroup>

              <FilterGroup title="Passengers">
                <div className="flex flex-wrap gap-2">
                  {[4, 5, 7, 8].map((p) => (
                    <Chip
                      key={p}
                      label={`${p}+`}
                      active={filters.passengers === p}
                      onClick={() =>
                        update({ passengers: filters.passengers === p ? undefined : p })
                      }
                    />
                  ))}
                </div>
              </FilterGroup>
            </>
          )}

          {/* Reset */}
          <button
            onClick={() => onChange({ ...defaultFilters, ...(isRent ? { priceMin: 0, priceMax: 500 } : {}) })}
            className="w-full py-2.5 text-sm font-medium text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      </aside>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{title}</h4>
      {children}
    </div>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center gap-2.5 w-full text-left group"
    >
      <span
        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
          checked
            ? 'bg-gold-500 border-gold-500'
            : 'border-slate-300 group-hover:border-gold-400'
        }`}
      >
        {checked && <Check className="w-3.5 h-3.5 text-navy-900" strokeWidth={3} />}
      </span>
      <span className="text-sm text-slate-700 group-hover:text-navy-900 transition-colors">
        {label}
      </span>
    </button>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
        active
          ? 'bg-navy-900 text-white'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }`}
    >
      {label}
    </button>
  );
}
