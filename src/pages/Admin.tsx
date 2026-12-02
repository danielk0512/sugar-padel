import { useState } from 'react';
import { LayoutDashboard, Package, Calendar, ShoppingBag, Users, BarChart3, LogOut } from 'lucide-react';
import { products } from '../data/products';

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [section, setSection] = useState('dashboard');

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-[#193C32] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-[#B7EF67] rounded-xl flex items-center justify-center mx-auto mb-3">
              <span className="text-[#193C32] font-black text-xl">S</span>
            </div>
            <h1 className="text-xl font-bold">Admin Login</h1>
            <p className="text-sm text-gray-500 mt-1">Demo – klik for at logge ind</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoggedIn(true);
            }}
            className="space-y-4"
          >
            <input
              type="email"
              placeholder="admin@sugarpadel.dk"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
            />
            <input
              type="password"
              placeholder="Adgangskode"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
            />
            <button
              type="submit"
              className="w-full bg-[#193C32] text-white font-semibold py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              Log ind
            </button>
          </form>
        </div>
      </div>
    );
  }

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Produkter', icon: Package },
    { id: 'orders', label: 'Ordrer', icon: ShoppingBag },
    { id: 'bookings', label: 'Bookinger', icon: Calendar },
    { id: 'stats', label: 'Statistik', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#193C32] text-white hidden md:flex flex-col">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#B7EF67] rounded-lg flex items-center justify-center">
              <span className="text-[#193C32] font-black">S</span>
            </div>
            <span className="font-bold">Sugar Admin</span>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => setSection(n.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                section === n.id ? 'bg-[#B7EF67] text-[#193C32]' : 'hover:bg-white/10'
              }`}
            >
              <n.icon size={18} /> {n.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => setLoggedIn(false)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-white/10"
          >
            <LogOut size={18} /> Log ud
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        <div className="md:hidden flex gap-2 mb-6 overflow-x-auto">
          {nav.map((n) => (
            <button
              key={n.id}
              onClick={() => setSection(n.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                section === n.id ? 'bg-[#193C32] text-white' : 'bg-white text-gray-600'
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        {section === 'dashboard' && (
          <div>
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Omsætning', value: '47.890 kr.', icon: BarChart3 },
                { label: 'Ordrer', value: '23', icon: ShoppingBag },
                { label: 'Bookinger', value: '18', icon: Calendar },
                { label: 'Produkter', value: String(products.length), icon: Package }
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-500">{s.label}</span>
                    <s.icon size={18} className="text-[#193C32]" />
                  </div>
                  <p className="text-2xl font-bold text-[#17231F]">{s.value}</p>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="font-bold mb-4">Seneste aktivitet</h2>
              <p className="text-sm text-gray-500">Demo data – i produktion hentes fra Supabase.</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex justify-between py-2 border-b border-gray-50">
                  <span>Ny ordre #1042 – Sugar Vertex Pro</span>
                  <span className="text-gray-400">2 timer siden</span>
                </li>
                <li className="flex justify-between py-2 border-b border-gray-50">
                  <span>Booking: Privat træning – 5. dec kl. 10:00</span>
                  <span className="text-gray-400">5 timer siden</span>
                </li>
                <li className="flex justify-between py-2">
                  <span>Ny ordre #1041 – Sugar Motion Court</span>
                  <span className="text-gray-400">1 dag siden</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {section === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">Produkter</h1>
              <button className="bg-[#193C32] text-white text-sm font-semibold px-4 py-2 rounded-full">
                + Nyt produkt
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="px-4 py-3 font-medium">Produkt</th>
                    <th className="px-4 py-3 font-medium">Kategori</th>
                    <th className="px-4 py-3 font-medium">Pris</th>
                    <th className="px-4 py-3 font-medium">Lager</th>
                    <th className="px-4 py-3 font-medium">Handling</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-t border-gray-50">
                      <td className="px-4 py-3 font-medium">{p.name}</td>
                      <td className="px-4 py-3 capitalize">{p.category}</td>
                      <td className="px-4 py-3">{p.price} kr.</td>
                      <td className="px-4 py-3">{p.stock}</td>
                      <td className="px-4 py-3">
                        <button className="text-[#193C32] hover:underline">Rediger</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {section === 'orders' && (
          <div>
            <h1 className="text-2xl font-bold mb-6">Ordrer</h1>
            <div className="bg-white rounded-2xl p-8 text-center text-gray-500 shadow-sm border border-gray-100">
              <ShoppingBag size={40} className="mx-auto mb-3 opacity-40" />
              <p>Ordrer hentes fra Supabase i produktion.</p>
            </div>
          </div>
        )}

        {section === 'bookings' && (
          <div>
            <h1 className="text-2xl font-bold mb-6">Bookinger</h1>
            <div className="bg-white rounded-2xl p-8 text-center text-gray-500 shadow-sm border border-gray-100">
              <Calendar size={40} className="mx-auto mb-3 opacity-40" />
              <p>Bookinger hentes fra Supabase i produktion.</p>
              <p className="text-sm mt-2">Lokale bookinger gemmes i localStorage i denne demo.</p>
            </div>
          </div>
        )}

        {section === 'stats' && (
          <div>
            <h1 className="text-2xl font-bold mb-6">Statistik</h1>
            <div className="bg-white rounded-2xl p-8 text-center text-gray-500 shadow-sm border border-gray-100">
              <BarChart3 size={40} className="mx-auto mb-3 opacity-40" />
              <p>Detaljeret statistik kommer med backend-integration.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
