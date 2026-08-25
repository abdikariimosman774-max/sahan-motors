import { useState, useMemo } from 'react';
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Settings,
  Calendar,
  Cog,
  Zap,
  Palette,
  Hash,
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
  ShoppingCart,
  FileText,
  CalendarDays,
  ArrowLeft,
  Shield,
} from 'lucide-react';
import { getVehicleById, getSimilarVehicles, allFeatures } from '@/data/vehicles';
import type { Route } from '@/router';
import VehicleCard from '@/components/VehicleCard';

interface CarDetailsPageProps {
  id: string;
  wishlist: Set<string>;
  onToggleWishlist: (id: string) => void;
  navigate: (route: Route) => void;
}

export default function CarDetailsPage({ id, wishlist, onToggleWishlist, navigate }: CarDetailsPageProps) {
  const vehicle = getVehicleById(id);
  const [activeImage, setActiveImage] = useState(0);
  const [showFinancing, setShowFinancing] = useState(false);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const similar = useMemo(() => (vehicle ? getSimilarVehicles(vehicle) : []), [vehicle]);

  if (!vehicle) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h1 className="text-2xl font-bold text-navy-900">Vehicle not found</h1>
        <p className="mt-2 text-slate-500">The vehicle you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate({ name: 'home' })}
          className="mt-6 px-6 py-3 bg-navy-900 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const isSale = vehicle.type === 'sale';

  // Rental total calculation
  const rentalDays = pickupDate && returnDate
    ? Math.max(1, Math.ceil((new Date(returnDate).getTime() - new Date(pickupDate).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;
  const rentalTotal = rentalDays * vehicle.price;

  const specs = [
    { icon: Cog, label: 'Engine Size', value: vehicle.engineSize },
    { icon: Zap, label: 'Horsepower', value: `${vehicle.horsepower} hp` },
    { icon: Settings, label: 'Transmission', value: vehicle.transmission },
    { icon: Fuel, label: 'Fuel Type', value: vehicle.fuel },
    { icon: Palette, label: 'Exterior Color', value: vehicle.exteriorColor },
    { icon: Gauge, label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} km` },
    { icon: Hash, label: 'VIN / ID', value: vehicle.vin },
    { icon: Shield, label: 'Condition', value: vehicle.condition },
  ];

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-navy-900 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm">
          <button onClick={() => navigate({ name: 'home' })} className="text-slate-400 hover:text-gold-400 transition-colors">Home</button>
          <span className="text-slate-600">/</span>
          <button
            onClick={() => navigate({ name: isSale ? 'buy' : 'rent' })}
            className="text-slate-400 hover:text-gold-400 transition-colors"
          >
            {isSale ? 'Buy Cars' : 'Rent Cars'}
          </button>
          <span className="text-slate-600">/</span>
          <span className="text-white">{vehicle.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate({ name: isSale ? 'buy' : 'rent' })}
          className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-navy-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {isSale ? 'Buy Cars' : 'Rent Cars'}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Gallery + Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div>
              {/* Main image */}
              <div className="relative h-80 sm:h-96 lg:h-[480px] rounded-2xl overflow-hidden shadow-card bg-navy-900">
                <img
                  src={vehicle.gallery[activeImage]}
                  alt={vehicle.title}
                  className="w-full h-full object-cover"
                />
                {/* Status badge */}
                <span
                  className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold backdrop-blur-sm ${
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
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                >
                  <Heart
                    className={`transition-colors ${
                      wishlist.has(vehicle.id) ? 'fill-red-500 text-red-500' : 'text-navy-700'
                    }`}
                    style={{ width: 20, height: 20 }}
                  />
                </button>

                {/* Nav arrows */}
                {vehicle.gallery.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImage((prev) => (prev === 0 ? vehicle.gallery.length - 1 : prev - 1))}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-md"
                    >
                      <ChevronLeft className="w-5 h-5 text-navy-900" />
                    </button>
                    <button
                      onClick={() => setActiveImage((prev) => (prev === vehicle.gallery.length - 1 ? 0 : prev + 1))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-md"
                    >
                      <ChevronRight className="w-5 h-5 text-navy-900" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {vehicle.gallery.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto scrollbar-hide">
                  {vehicle.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImage === i
                          ? 'border-gold-500 ring-2 ring-gold-400/30'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${vehicle.title} view ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Price */}
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">{vehicle.title}</h1>
                  <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gold-500" /> {vehicle.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold-500" /> {vehicle.location}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline gap-1 justify-end">
                    <span className={`text-3xl font-bold ${isSale ? 'text-navy-900' : 'text-gold-500'}`}>
                      ${vehicle.price.toLocaleString()}
                    </span>
                    {!isSale && <span className="text-slate-500 font-medium">/day</span>}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{vehicle.condition}</p>
                </div>
              </div>
            </div>

            {/* Technical Overview */}
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
              <h2 className="font-display font-bold text-navy-900 text-lg mb-5">Technical Overview</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {specs.map((spec) => (
                  <div key={spec.label} className="bg-slate-50 rounded-xl p-4 text-center">
                    <spec.icon className="w-5 h-5 text-gold-500 mx-auto mb-2" />
                    <p className="text-xs text-slate-500 mb-1">{spec.label}</p>
                    <p className="text-sm font-semibold text-navy-900 truncate">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
              <h2 className="font-display font-bold text-navy-900 text-lg mb-5">Features & Equipment</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {allFeatures.map((feature) => {
                  const has = vehicle.features.includes(feature);
                  return (
                    <div
                      key={feature}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl ${
                        has ? 'bg-gold-50 border border-gold-200' : 'bg-slate-50 border border-slate-100 opacity-50'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${has ? 'text-gold-500' : 'text-slate-300'}`}
                      />
                      <span className={`text-sm ${has ? 'text-navy-900 font-medium' : 'text-slate-400 line-through'}`}>
                        {feature}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
              <h2 className="font-display font-bold text-navy-900 text-lg mb-3">Description & History</h2>
              <p className="text-slate-600 leading-relaxed">{vehicle.description}</p>
              <div className="mt-4 p-4 bg-navy-50 rounded-xl border border-navy-100">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-4 h-4 text-gold-500" />
                  <span className="text-sm font-semibold text-navy-900">Sahan Motors Warranty</span>
                </div>
                <p className="text-sm text-slate-600">
                  This vehicle includes a 12-month showroom warranty covering engine, transmission, and major components. Free first service at 5,000 km.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Booking box + Seller info */}
          <div className="space-y-6">
            <div className="sticky top-24 space-y-6">
              {/* Booking Box */}
              <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
                {isSale ? (
                  <>
                    <div className="mb-4">
                      <span className="text-sm text-slate-500">Purchase Price</span>
                      <div className="text-3xl font-bold text-navy-900">${vehicle.price.toLocaleString()}</div>
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold rounded-xl transition-colors shadow-glow mb-3">
                      <ShoppingCart className="w-5 h-5" />
                      Buy Now
                    </button>
                    <button
                      onClick={() => setShowFinancing(true)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-navy-900 hover:bg-navy-800 text-white font-semibold rounded-xl transition-colors"
                    >
                      <FileText className="w-5 h-5" />
                      Request Financing Info
                    </button>
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                      <InfoRow label="Down Payment" value="From 20%" />
                      <InfoRow label="Monthly Plan" value="Available" />
                      <InfoRow label="Payment Methods" value="Zaad, eDahab, Premier Bank" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-4">
                      <span className="text-sm text-slate-500">Daily Rate</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-gold-500">${vehicle.price}</span>
                        <span className="text-slate-500 font-medium">/day</span>
                      </div>
                    </div>

                    {/* Date pickers */}
                    <div className="space-y-3 mb-4">
                      <div>
                        <label className="text-xs font-medium text-slate-600 mb-1.5 block flex items-center gap-1.5">
                          <CalendarDays className="w-3.5 h-3.5 text-gold-500" /> Pickup Date
                        </label>
                        <input
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 outline-none focus:ring-2 focus:ring-gold-400 cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-600 mb-1.5 block flex items-center gap-1.5">
                          <CalendarDays className="w-3.5 h-3.5 text-gold-500" /> Return Date
                        </label>
                        <input
                          type="date"
                          value={returnDate}
                          min={pickupDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 outline-none focus:ring-2 focus:ring-gold-400 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Total */}
                    {rentalDays > 0 ? (
                      <div className="mb-4 p-4 bg-navy-50 rounded-xl space-y-1.5">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">${vehicle.price} × {rentalDays} days</span>
                          <span className="text-navy-900 font-medium">${rentalTotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Insurance</span>
                          <span className="text-navy-900 font-medium">Included</span>
                        </div>
                        <div className="border-t border-navy-100 pt-2 flex justify-between">
                          <span className="font-semibold text-navy-900">Total</span>
                          <span className="font-bold text-gold-500 text-lg">${rentalTotal.toLocaleString()}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="mb-4 p-4 bg-slate-50 rounded-xl text-center text-sm text-slate-400">
                        Select dates to see total price
                      </div>
                    )}

                    <button
                      disabled={rentalDays === 0}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3.5 bg-gold-500 hover:bg-gold-400 disabled:bg-slate-200 disabled:text-slate-400 text-navy-900 font-bold rounded-xl transition-colors shadow-glow"
                    >
                      <CalendarDays className="w-5 h-5" />
                      Book Rental Now
                    </button>
                    <p className="mt-3 text-xs text-slate-400 text-center">Free cancellation up to 24h before pickup</p>
                  </>
                )}
              </div>

              {/* Seller / Showroom Info */}
              <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
                <h3 className="font-display font-semibold text-navy-900 text-sm mb-4">Seller & Showroom</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Showroom Address</p>
                      <p className="text-sm font-medium text-navy-900">Main Boulevard, {vehicle.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Manager Contact</p>
                      <p className="text-sm font-medium text-navy-900">+252 63 412 3456</p>
                    </div>
                  </div>
                </div>
                <a
                  href="https://wa.me/252634123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Financing Modal */}
        {showFinancing && (
          <FinancingModal
            vehicleTitle={vehicle.title}
            price={vehicle.price}
            onClose={() => setShowFinancing(false)}
          />
        )}

        {/* Similar Vehicles */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Similar Vehicles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similar.map((v) => (
                <VehicleCard
                  key={v.id}
                  vehicle={v}
                  isWishlisted={wishlist.has(v.id)}
                  onToggleWishlist={onToggleWishlist}
                  onViewDetails={(id) => navigate({ name: 'details', id })}
                  actionLabel={v.type === 'rent' ? 'Rent Now' : 'View Details'}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="text-navy-900 font-medium">{value}</span>
    </div>
  );
}

function FinancingModal({
  vehicleTitle,
  price,
  onClose,
}: {
  vehicleTitle: string;
  price: number;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [downPayment, setDownPayment] = useState(Math.round(price * 0.2));
  const [months, setMonths] = useState(36);

  const loanAmount = price - downPayment;
  const monthlyPayment = Math.round(loanAmount / months * 1.05); // 5% interest approximation

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in max-h-[90vh] overflow-y-auto">
        <div className="bg-navy-900 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <FileText className="w-5 h-5 text-navy-900" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-lg">Financing Request</h3>
              <p className="text-slate-400 text-xs">{vehicleTitle}</p>
            </div>
          </div>
        </div>

        <form className="px-6 py-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+252..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">
              Down Payment: ${downPayment.toLocaleString()}
            </label>
            <input
              type="range"
              min={Math.round(price * 0.1)}
              max={Math.round(price * 0.5)}
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 mb-1 block">Loan Term: {months} months</label>
            <div className="flex gap-2">
              {[24, 36, 48, 60].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    months === m ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {m}mo
                </button>
              ))}
            </div>
          </div>

          {/* Estimate */}
          <div className="p-4 bg-gold-50 rounded-xl border border-gold-200">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-600">Loan Amount</span>
              <span className="font-medium text-navy-900">${loanAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-semibold text-navy-900">Est. Monthly Payment</span>
              <span className="font-bold text-gold-600">${monthlyPayment.toLocaleString()}/mo</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold rounded-xl transition-colors shadow-glow"
          >
            Submit Financing Request
          </button>
        </form>
      </div>
    </div>
  );
}
