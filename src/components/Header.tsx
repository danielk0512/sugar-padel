import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
      setMobileOpen(false);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors hover:text-[#B7EF67] ${
      isActive ? 'text-[#B7EF67]' : 'text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#193C32] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-[#B7EF67] rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <span className="text-[#193C32] font-black text-lg">S</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight leading-none">SUGAR PADEL</span>
              <span className="text-[10px] text-[#B7EF67] tracking-widest uppercase">Play Your Way</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass} end>Forside</NavLink>
            <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/booking" className={navLinkClass}>Træning</NavLink>
            <NavLink to="/about" className={navLinkClass}>Om os</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Kontakt</NavLink>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Søg"
            >
              <Search size={20} />
            </button>
            <Link
              to="/account"
              className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:flex"
              aria-label="Konto"
            >
              <User size={20} />
            </Link>
            <Link
              to="/cart"
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Kurv"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#B7EF67] text-[#193C32] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Søg efter produkter..."
                className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#B7EF67]"
                autoFocus
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#B7EF67] text-[#193C32] font-semibold rounded-lg hover:bg-[#a5d95a] transition-colors"
              >
                Søg
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#193C32]">
          <nav className="flex flex-col px-4 py-4 gap-1">
            <NavLink to="/" className={navLinkClass} onClick={() => setMobileOpen(false)} end>Forside</NavLink>
            <NavLink to="/shop" className={navLinkClass} onClick={() => setMobileOpen(false)}>Shop</NavLink>
            <NavLink to="/shop/padelbat" className={navLinkClass} onClick={() => setMobileOpen(false)}>Padelbat</NavLink>
            <NavLink to="/shop/padelsko" className={navLinkClass} onClick={() => setMobileOpen(false)}>Padelsko</NavLink>
            <NavLink to="/shop/tilbehoer" className={navLinkClass} onClick={() => setMobileOpen(false)}>Tilbehør</NavLink>
            <NavLink to="/booking" className={navLinkClass} onClick={() => setMobileOpen(false)}>Træning & Booking</NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>Om os</NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>Kontakt</NavLink>
            <NavLink to="/account" className={navLinkClass} onClick={() => setMobileOpen(false)}>Min konto</NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
