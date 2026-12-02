import { useState } from 'react';
import { User, Package, Calendar, LogOut } from 'lucide-react';

export default function Account() {
  const [tab, setTab] = useState<'profile' | 'orders' | 'bookings'>('profile');
  const [loggedIn, setLoggedIn] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  if (!loggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h1 className="text-2xl font-bold text-center mb-6">
            {isLogin ? 'Log ind' : 'Opret konto'}
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            Demo: Klik for at simulere login. I produktion bruges Supabase Auth.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoggedIn(true);
            }}
            className="space-y-4"
          >
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-1.5">Navn</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium mb-1.5">E-mail</label>
              <input type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Adgangskode</label>
              <input type="password" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
            </div>
            <button
              type="submit"
              className="w-full bg-[#193C32] text-white font-semibold py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              {isLogin ? 'Log ind' : 'Opret konto'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-5">
            {isLogin ? 'Har du ikke en konto?' : 'Har du allerede en konto?'}{' '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-[#193C32] font-medium hover:underline">
              {isLogin ? 'Opret en' : 'Log ind'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-[#17231F]">Min konto</h1>
        <button
          onClick={() => setLoggedIn(false)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-500"
        >
          <LogOut size={16} /> Log ud
        </button>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto">
        {[
          { id: 'profile' as const, label: 'Profil', icon: User },
          { id: 'orders' as const, label: 'Ordrer', icon: Package },
          { id: 'bookings' as const, label: 'Bookinger', icon: Calendar }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t.id ? 'bg-[#193C32] text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        {tab === 'profile' && (
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium mb-1.5">Navn</label>
              <input defaultValue="Demo Bruger" className="w-full px-4 py-3 rounded-xl border border-gray-200" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">E-mail</label>
              <input defaultValue="demo@sugarpadel.dk" className="w-full px-4 py-3 rounded-xl border border-gray-200" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Telefon</label>
              <input defaultValue="+45 12 34 56 78" className="w-full px-4 py-3 rounded-xl border border-gray-200" />
            </div>
            <button className="bg-[#193C32] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors">
              Gem ændringer
            </button>
          </div>
        )}
        {tab === 'orders' && (
          <div className="text-center py-10 text-gray-500">
            <Package size={40} className="mx-auto mb-3 opacity-40" />
            <p>Ingen ordrer endnu.</p>
            <p className="text-sm mt-1">Dine ordrer vil blive vist her (Supabase).</p>
          </div>
        )}
        {tab === 'bookings' && (
          <div className="text-center py-10 text-gray-500">
            <Calendar size={40} className="mx-auto mb-3 opacity-40" />
            <p>Ingen bookinger endnu.</p>
            <p className="text-sm mt-1">Dine bookinger vil blive vist her.</p>
          </div>
        )}
      </div>
    </div>
  );
}
