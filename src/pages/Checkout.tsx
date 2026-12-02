import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, Lock } from 'lucide-react';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    notes: ''
  });

  const shipping = totalPrice >= 500 ? 0 : 49;
  const total = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Din kurv er tom.</p>
        <Link to="/shop" className="text-[#193C32] font-semibold hover:underline">
          Gå til shop
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate Stripe / order processing
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setLoading(false);
    alert(
      'Tak for din bestilling! (Dette er en demo – i produktion ville Stripe Checkout åbne her. Ordren er simuleret.)'
    );
    navigate('/');
  };

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <Link to="/cart" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#193C32] mb-8">
        <ArrowLeft size={16} /> Tilbage til kurv
      </Link>

      <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-lg mb-5">Kontaktoplysninger</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Fulde navn *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">E-mail *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Telefon *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-lg mb-5">Leveringsadresse</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Adresse *</label>
                <input
                  required
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Postnummer *</label>
                <input
                  required
                  value={form.zip}
                  onChange={(e) => update('zip', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">By *</label>
                <input
                  required
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Bemærkninger</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              <CreditCard size={20} /> Betaling
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              I produktion integreres Stripe Checkout her. Dette er en demo – klik "Betal" for at simulere en ordre.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-xl p-4">
              <Lock size={16} />
              Sikker betaling med Stripe (testtilstand)
            </div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="font-bold text-lg mb-5">Din ordre</h2>
            <ul className="space-y-3 mb-5">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {product.name} × {quantity}
                  </span>
                  <span className="font-medium">
                    {(product.price * quantity).toLocaleString('da-DK')} kr.
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>{totalPrice.toLocaleString('da-DK')} kr.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fragt</span>
                <span>{shipping === 0 ? 'Gratis' : `${shipping} kr.`}</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2">
                <span>Total</span>
                <span className="text-[#193C32]">{total.toLocaleString('da-DK')} kr.</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-[#193C32] text-white font-semibold py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors disabled:opacity-60"
            >
              {loading ? 'Behandler...' : `Betal ${total.toLocaleString('da-DK')} kr.`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
