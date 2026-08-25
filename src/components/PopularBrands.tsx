import { brands } from '@/data/vehicles';

export default function PopularBrands() {
  return (
    <section className="py-20 bg-navy-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-gold-500 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-gold-500 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-gold-400 text-sm font-semibold tracking-widest uppercase">
            Top Brands
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
            Popular Brands We Carry
          </h2>
          <p className="mt-3 text-slate-400 max-w-2xl mx-auto">
            From rugged SUVs to luxury sedans — explore vehicles from the world's most trusted manufacturers.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {brands.map((brand) => (
            <button
              key={brand.name}
              className="group flex flex-col items-center gap-3 p-5 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-gold-400/40 transition-all hover:-translate-y-1"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{brand.logo}</span>
              <span className="text-sm font-medium text-slate-200 group-hover:text-gold-400 transition-colors">
                {brand.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
