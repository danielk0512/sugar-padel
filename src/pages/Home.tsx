import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Trophy, Zap } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts } from '../data/products';

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] lg:h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1600&q=80')`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#193C32]/95 via-[#193C32]/75 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-xl text-white">
            <p className="text-[#B7EF67] font-medium tracking-widest uppercase text-sm mb-4">Play Your Way</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Find dit næste<br />padel-gear.
            </h1>
            <p className="text-white/80 text-lg mb-8 max-w-md">
              Premium padelbat, sko og tilbehør. Professionel træning. Alt du behøver for at spille på dit bedste niveau.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#B7EF67] text-[#193C32] font-semibold px-7 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                Shop nu <ArrowRight size={18} />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-colors"
              >
                Book træning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-3">Shop efter kategori</h2>
          <p className="text-gray-500">Find præcis det udstyr, du har brug for</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Padelbat', to: '/shop/padelbat', img: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80', desc: 'Fra kontrol til power' },
            { title: 'Padelsko', to: '/shop/padelsko', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', desc: 'Greb, komfort & hastighed' },
            { title: 'Tilbehør', to: '/shop/tilbehoer', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', desc: 'Grips, tasker & bolde' }
          ].map((cat) => (
            <Link
              key={cat.to}
              to={cat.to}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-shadow"
            >
              <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#193C32]/90 via-[#193C32]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{cat.title}</h3>
                <p className="text-white/80 text-sm mb-3">{cat.desc}</p>
                <span className="inline-flex items-center gap-1 text-[#B7EF67] font-medium text-sm group-hover:gap-2 transition-all">
                  Se produkter <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-2">Fremhævede produkter</h2>
              <p className="text-gray-500">Vores mest populære valg</p>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-1 text-[#193C32] font-semibold hover:text-[#B7EF67] transition-colors">
              Se alle <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80"
              alt="Sugar Padel"
              className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#B7EF67] text-[#193C32] p-6 rounded-2xl shadow-lg hidden sm:block">
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm font-medium">Glade kunder</p>
            </div>
          </div>
          <div>
            <p className="text-[#193C32] font-medium tracking-widest uppercase text-sm mb-3">Om Sugar Padel</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-5">Passion for padel</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Vi er en dansk padelvirksomhed med fokus på kvalitet, performance og stil. Vores sortiment er nøje udvalgt, så du får udstyr, der matcher dit spil – uanset om du er nybegynder eller erfaren spiller.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Ud over webshoppen tilbyder vi professionel træning med erfarne coaches, så du kan udvikle dig på banen.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-[#193C32] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              Læs mere om os <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Training teaser */}
      <section className="bg-[#193C32] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#B7EF67] font-medium tracking-widest uppercase text-sm mb-3">Træning</p>
              <h2 className="text-3xl lg:text-4xl font-bold mb-5">Bliv en bedre spiller</h2>
              <p className="text-white/80 leading-relaxed mb-8">
                Book privat, duo eller holdtræning hos vores erfarne coaches. Vi hjælper dig med teknik, taktik og mental styrke – uanset dit niveau.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Users, title: 'Privat', price: '599 kr.' },
                  { icon: Zap, title: 'Duo', price: '399 kr.' },
                  { icon: Trophy, title: 'Hold', price: '249 kr.' }
                ].map((t) => (
                  <div key={t.title} className="bg-white/10 rounded-xl p-4 text-center">
                    <t.icon className="mx-auto mb-2 text-[#B7EF67]" size={24} />
                    <p className="font-semibold">{t.title}</p>
                    <p className="text-sm text-white/70">{t.price}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-[#B7EF67] text-[#193C32] font-semibold px-6 py-3 rounded-full hover:bg-white transition-colors"
              >
                Book træning nu <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80"
                alt="Padel træning"
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-3">Hvad siger kunderne?</h2>
          <p className="text-gray-500">Ægte anmeldelser fra vores spillere</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Mads K.', text: 'Fantastisk bat! Vertex Pro har forbedret mit spil markant. Hurtig levering og god service.', rating: 5 },
            { name: 'Sofie L.', text: 'Bookede duo-træning – super professionel coach og rigtig god oplevelse. Kommer helt sikkert igen.', rating: 5 },
            { name: 'Jonas R.', text: 'Skoene er super komfortable og har godt greb. Shoppen er nem at bruge og produkterne i topkvalitet.', rating: 5 }
          ].map((r) => (
            <div key={r.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-[#B7EF67] text-[#B7EF67]" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">"{r.text}"</p>
              <p className="font-semibold text-[#17231F]">{r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#F6F7F2] border-t border-gray-200 py-14">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#17231F] mb-3">Hold dig opdateret</h2>
          <p className="text-gray-500 mb-6">Tilmeld dig vores nyhedsbrev og få eksklusive tilbud og nyheder.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Tak for din tilmelding!');
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              placeholder="Din e-mailadresse"
              className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32] bg-white"
            />
            <button
              type="submit"
              className="bg-[#193C32] text-white font-semibold px-8 py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              Tilmeld
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
