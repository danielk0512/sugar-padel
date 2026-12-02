import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { getProductBySlug } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const handleAdd = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#193C32] mb-8">
        <ArrowLeft size={16} /> Tilbage til shop
      </Link>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 mb-4">
            <img
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-[#193C32]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-[#193C32] font-medium uppercase tracking-wider mb-2">
            {product.category === 'padelbat' ? 'Padelbat' : product.category === 'padelsko' ? 'Padelsko' : 'Tilbehør'}
          </p>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.round(product.rating || 0) ? 'fill-[#B7EF67] text-[#B7EF67]' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} ({product.reviews} anmeldelser)
            </span>
          </div>
          <p className="text-3xl font-bold text-[#193C32] mb-6">
            {product.price.toLocaleString('da-DK')} kr.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          <div className="flex items-center gap-2 mb-6">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                product.stock > 0 ? 'bg-green-500' : 'bg-red-500'
              }`}
            />
            <span className="text-sm font-medium">
              {product.stock > 0 ? `${product.stock} på lager` : 'Udsolgt'}
            </span>
          </div>

          {product.stock > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50"
                >
                  <Plus size={18} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#193C32] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
              >
                {added ? (
                  <>
                    <Check size={20} /> Tilføjet
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} /> Læg i kurv
                  </>
                )}
              </button>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6 space-y-3 text-sm text-gray-600">
            <p>✓ Gratis fragt over 500 kr.</p>
            <p>✓ 30 dages returret</p>
            <p>✓ Hurtig levering 1-3 hverdage</p>
          </div>
        </div>
      </div>
    </div>
  );
}
