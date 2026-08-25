import { Heart, Fuel, Gauge, Settings, Eye, Calendar } from 'lucide-react';
import type { Vehicle } from '@/data/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onViewDetails: (id: string) => void;
  actionLabel?: string;
}

export default function VehicleCard({
  vehicle,
  isWishlisted,
  onToggleWishlist,
  onViewDetails,
  actionLabel = 'View Details',
}: VehicleCardProps) {
  const isSale = vehicle.type === 'sale';

  return (
    <div className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />

        {/* Status badge */}
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
            isSale
              ? 'bg-gold-500/90 text-navy-900'
              : 'bg-navy-900/80 text-gold-400 border border-gold-400/30'
          }`}
        >
          {isSale ? 'For Sale' : 'For Rent'}
        </span>

        {/* Wishlist */}
        <button
          onClick={() => onToggleWishlist(vehicle.id)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Toggle wishlist"
        >
          <Heart
            className={`transition-colors ${
              isWishlisted ? 'fill-red-500 text-red-500' : 'text-navy-700'
            }`}
            style={{ width: 18, height: 18 }}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-navy-900 text-base leading-snug">
          {vehicle.title}
        </h3>

        {/* Price */}
        <div className="mt-2 flex items-baseline gap-1">
          <span className={`text-2xl font-bold ${isSale ? 'text-navy-900' : 'text-gold-500'}`}>
            ${vehicle.price.toLocaleString()}
          </span>
          {!isSale && <span className="text-sm text-slate-500 font-medium">/day</span>}
        </div>

        {/* Spec badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          <SpecBadge icon={Calendar} label={`${vehicle.year}`} />
          <SpecBadge icon={Settings} label={vehicle.transmission} />
          <SpecBadge icon={Fuel} label={vehicle.fuel} />
          <SpecBadge icon={Gauge} label={`${vehicle.mileage.toLocaleString()} km`} />
        </div>

        {/* Action */}
        <button
          onClick={() => onViewDetails(vehicle.id)}
          className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-navy-50 hover:bg-navy-900 text-navy-900 hover:text-white font-medium text-sm rounded-xl transition-all group/btn"
        >
          <Eye className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
          {actionLabel}
        </button>
      </div>
    </div>
  );
}

function SpecBadge({ icon: Icon, label }: { icon: typeof Calendar; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
      <Icon className="w-3 h-3 text-gold-500" />
      {label}
    </span>
  );
}
