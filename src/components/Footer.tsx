import { Car, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import type { Route } from '@/router';

interface FooterProps {
  onNavigate: (route: Route) => void;
}

const quickLinks: { label: string; route: Route }[] = [
  { label: 'Home', route: { name: 'home' } },
  { label: 'Buy Cars', route: { name: 'buy' } },
  { label: 'Rent Cars', route: { name: 'rent' } },
  { label: 'About Us', route: { name: 'home' } },
  { label: 'Contact', route: { name: 'home' } },
];
const supportLinks = ['Help Center', 'Wishlist', 'Privacy Policy', 'Terms of Service', 'FAQ'];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="contact" className="bg-navy-950 text-slate-400">
      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button onClick={() => onNavigate({ name: 'home' })} className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Car className="w-5 h-5 text-navy-900" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-display font-bold text-white text-lg block leading-none">
                  Sahan Motors
                </span>
                <span className="text-gold-400 text-[10px] font-medium tracking-widest uppercase">
                  Hargeisa
                </span>
              </div>
            </button>
            <p className="text-sm leading-relaxed">
              Hargeisa's premier automotive marketplace. Buy or rent verified vehicles with confidence, transparent contracts, and instant local payments.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-gold-500 text-slate-400 hover:text-navy-900 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={() => onNavigate(link.route)} className="text-sm hover:text-gold-400 transition-colors">{link.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:text-gold-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Visit Our Showroom</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-sm">Main Boulevard, Hargeisa, Somaliland</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400 shrink-0" />
                <a href="tel:+252634123456" className="text-sm hover:text-gold-400 transition-colors">
                  +252 63 412 3456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400 shrink-0" />
                <a href="mailto:info@sahanmotors.com" className="text-sm hover:text-gold-400 transition-colors">
                  info@sahanmotors.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Sahan Motors. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-slate-600">Powered by Zaad & eDahab</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
