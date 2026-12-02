import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'name';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || '';
  const q = searchParams.get('q') || '';
  const [sort, setSort] = useState<SortOption>('popular');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (categoryFilter) {
      list = list.filter(p => p.category === categoryFilter);
    }
    if (q) {
      const lower = q.toLowerCase();
      list = list.filter(
        p =>
          p.name.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.shortDescription.toLowerCase().includes(lower)
      );
    }
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return list;
  }, [categoryFilter, q, sort]);

  const setCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams);
    if (cat) params.set('category', cat);
    else params.delete('category');
    setSearchParams(params);
  };

  const categories = [
    { value: '', label: 'Alle' },
    { value: 'padelbat', label: 'Padelbat' },
    { value: 'padelsko', label: 'Padelsko' },
    { value: 'tilbehoer', label: 'Tilbehør' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-2">Shop</h1>
        <p className="text-gray-500">
          {filtered.length} produkt{filtered.length !== 1 ? 'er' : ''}
          {q && ` for "${q}"`}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className={`lg:w-56 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-24">
            <h3 className="font-semibold text-[#17231F] mb-4">Kategorier</h3>
            <ul className="space-y-2">
              {categories.map((c) => (
                <li key={c.value}>
                  <button
                    onClick={() => setCategory(c.value)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      categoryFilter === c.value
                        ? 'bg-[#193C32] text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold text-[#17231F] mt-6 mb-3">Sorter efter</h3>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#193C32]"
            >
              <option value="popular">Popularitet</option>
              <option value="price-asc">Pris: lav-høj</option>
              <option value="price-desc">Pris: høj-lav</option>
              <option value="name">Navn</option>
            </select>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6 gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium"
            >
              <SlidersHorizontal size={16} /> Filtre
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
              <Search size={16} />
              {q ? `Søgeresultater for "${q}"` : 'Alle produkter'}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl">
              <p className="text-gray-500 mb-4">Ingen produkter fundet.</p>
              <Link to="/shop" className="text-[#193C32] font-semibold hover:underline">
                Se alle produkter
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
