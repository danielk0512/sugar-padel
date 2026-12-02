import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#193C32] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#B7EF67] rounded-lg flex items-center justify-center">
                <span className="text-[#193C32] font-black text-lg">S</span>
              </div>
              <span className="font-bold text-lg">SUGAR PADEL</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Play Your Way. Premium padeludstyr og professionel træning til dig, der vil have det bedste.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-[#B7EF67] mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/shop" className="text-white/70 hover:text-white transition-colors">Alle produkter</Link></li>
              <li><Link to="/shop/padelbat" className="text-white/70 hover:text-white transition-colors">Padelbat</Link></li>
              <li><Link to="/shop/padelsko" className="text-white/70 hover:text-white transition-colors">Padelsko</Link></li>
              <li><Link to="/shop/tilbehoer" className="text-white/70 hover:text-white transition-colors">Tilbehør</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-[#B7EF67] mb-4 uppercase tracking-wider text-sm">Information</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors">Om os</Link></li>
              <li><Link to="/booking" className="text-white/70 hover:text-white transition-colors">Træning & Booking</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">Kontakt</Link></li>
              <li><Link to="/account" className="text-white/70 hover:text-white transition-colors">Min konto</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-[#B7EF67] mb-4 uppercase tracking-wider text-sm">Kontakt</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#B7EF67]" />
                <span>Padelvej 12<br />2100 København Ø</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-[#B7EF67]" />
                <a href="tel:+4512345678" className="hover:text-white transition-colors">+45 12 34 56 78</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-[#B7EF67]" />
                <a href="mailto:info@sugarpadel.dk" className="hover:text-white transition-colors">info@sugarpadel.dk</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Sugar Padel. Alle rettigheder forbeholdes.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Handelsbetingelser</a>
            <a href="#" className="hover:text-white transition-colors">Privatlivspolitik</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
