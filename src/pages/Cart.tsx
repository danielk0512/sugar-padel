import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const shipping = totalPrice >= 500 ? 0 : 49;
  const total = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold text-[#17231F] mb-3">Din kurv er tom</h1>
        <p className="text-gray-500 mb-8">Tilføj nogle produkter for at komme i gang.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-[#193C32] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
        >
          Gå til shop <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-8">
        Kurv <span className="text-gray-400 text-xl font-normal">({totalItems})</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-4 sm:p-5 flex gap-4 shadow-sm border border-gray-100"
            >
              <Link to={`/product/${product.slug}`} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <Link to={`/product/${product.slug}`} className="font-semibold text-[#17231F] hover:text-[#193C32] line-clamp-1">
                      {product.name}
                    </Link>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {product.category === 'padelbat' ? 'Padelbat' : product.category === 'padelsko' ? 'Padelsko' : 'Tilbehør'}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-gray-400 hover:text-red-500 p-1"
                    aria-label="Fjern"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-gray-50"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-gray-50"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-bold text-[#193C32]">
                    {(product.price * quantity).toLocaleString('da-DK')} kr.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="font-bold text-lg text-[#17231F] mb-5">Ordreoversigt</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">{totalPrice.toLocaleString('da-DK')} kr.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Fragt</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Gratis</span>
                  ) : (
                    `${shipping} kr.`
                  )}
                </span>
              </div>
              {totalPrice < 500 && (
                <p className="text-xs text-gray-400">
                  Køb for {(500 - totalPrice).toLocaleString('da-DK')} kr. mere for gratis fragt
                </p>
              )}
              <div className="border-t border-gray-100 pt-3 flex justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-[#193C32] text-lg">
                  {total.toLocaleString('da-DK')} kr.
                </span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#193C32] text-white font-semibold px-6 py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              Gå til betaling <ArrowRight size={18} />
            </Link>
            <Link
              to="/shop"
              className="mt-3 w-full inline-flex items-center justify-center text-sm text-gray-500 hover:text-[#193C32]"
            >
              Fortsæt med at handle
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
