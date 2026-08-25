import { BadgeCheck, Wallet, FileText, Headphones } from 'lucide-react';

const features = [
  {
    icon: BadgeCheck,
    title: 'Verified Vehicles',
    desc: 'Every vehicle is thoroughly inspected for local Somaliland road conditions before listing.',
  },
  {
    icon: Wallet,
    title: 'Instant Local Payments',
    desc: 'Pay seamlessly with Zaad Service, eDahab, and Premier Bank — no delays, no hassle.',
  },
  {
    icon: FileText,
    title: 'Clear Contracts',
    desc: 'Transparent rental and ownership contracts with no hidden fees or confusing terms.',
  },
  {
    icon: Headphones,
    title: '24/7 Showroom & Support',
    desc: 'Our Hargeisa showroom and customer support team are available around the clock.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-gold-500 text-sm font-semibold tracking-widest uppercase">
            Why Sahan Motors
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-navy-900">
            Built on Trust, Driven by Quality
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group bg-slate-50 hover:bg-navy-900 rounded-2xl p-6 transition-all duration-300 border border-slate-100 hover:border-navy-900 hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gold-500/10 group-hover:bg-gold-500 flex items-center justify-center transition-colors">
                <f.icon className="w-7 h-7 text-gold-500 group-hover:text-navy-900 transition-colors" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-navy-900 group-hover:text-white text-lg transition-colors">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 group-hover:text-slate-300 transition-colors leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
