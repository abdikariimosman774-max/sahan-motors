import { useState } from 'react';
import { Search, Tag, Calendar, Car as CarIcon, Fuel } from 'lucide-react';
import { brandOptions, bodyTypeOptions } from '@/data/vehicles';
import type { Route } from '@/router';

interface HeroProps {
  onNavigate: (route: Route) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [tab, setTab] = useState<'sale' | 'rent'>('sale');

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920"
          alt="Luxury car showroom"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-navy-900/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 backdrop-blur-sm mb-6 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-gold-300 text-sm font-medium">Hargeisa's #1 Auto Marketplace</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] text-balance animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Find, Rent & Buy Your <span className="text-gold-400">Dream Vehicle</span> in Somaliland
          </h1>

          <p className="mt-5 text-lg text-slate-300 max-w-xl animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Verified local inventory with instant Zaad & eDahab payments. Transparent contracts, inspected vehicles, 24/7 support.
          </p>

          {/* Search Engine */}
          <div className="mt-8 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4 sm:p-6 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            {/* Tabs */}
            <div className="flex gap-2 mb-5">
              <button
                onClick={() => setTab('sale')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === 'sale'
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Tag className="w-4 h-4" />
                For Sale
              </button>
              <button
                onClick={() => setTab('rent')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === 'rent'
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Calendar className="w-4 h-4" />
                For Rent
              </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Brand</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none cursor-pointer">
                  <option value="">All Brands</option>
                  {brandOptions.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Model</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none cursor-pointer">
                  <option value="">All Models</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">
                  {tab === 'sale' ? 'Max Price' : 'Max Daily Rate'}
                </label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none cursor-pointer">
                  <option value="">Any Price</option>
                  {tab === 'sale' ? (
                    <>
                      <option>Under $30,000</option>
                      <option>Under $50,000</option>
                      <option>Under $80,000</option>
                      <option>Under $100,000</option>
                    </>
                  ) : (
                    <>
                      <option>Under $50/day</option>
                      <option>Under $100/day</option>
                      <option>Under $150/day</option>
                      <option>Under $250/day</option>
                    </>
                  )}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Year</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none cursor-pointer">
                  <option value="">Any Year</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>2021 & older</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Body Type</label>
                <select className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-navy-900 bg-white focus:ring-2 focus:ring-gold-400 focus:border-transparent outline-none cursor-pointer">
                  <option value="">All Types</option>
                  {bodyTypeOptions.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search button */}
            <button
              onClick={() => onNavigate({ name: tab === 'sale' ? 'buy' : 'rent' })}
              className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold rounded-xl transition-colors shadow-glow group"
            >
              <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Search Vehicles
            </button>
          </div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap gap-8 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {[
              { icon: CarIcon, value: '500+', label: 'Vehicles Listed' },
              { icon: Tag, value: '1,200+', label: 'Happy Owners' },
              { icon: Fuel, value: '7', label: 'Premium Brands' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/10">
                  <stat.icon className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl">{stat.value}</div>
                  <div className="text-slate-400 text-xs">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
