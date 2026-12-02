import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.stock < 10 && product.stock > 0 && (
          <span className="absolute top-3 left-3 bg-[#193C32] text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Kun {product.stock} tilbage
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
            Udsolgt
          </span>
        )}
      </Link>

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-1 mb-1.5">
          <Star size={14} className="fill-[#B7EF67] text-[#B7EF67]" />
          <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
        </div>
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-semibold text-[#17231F] group-hover:text-[#193C32] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-1">{product.shortDescription}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-[#193C32]">{product.price.toLocaleString('da-DK')} kr.</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              if (product.stock > 0) addToCart(product);
            }}
            disabled={product.stock === 0}
            className="w-10 h-10 rounded-full bg-[#193C32] text-white flex items-center justify-center hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Læg i kurv"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
