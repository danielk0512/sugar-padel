import { Link } from 'react-router-dom';
import { ArrowRight, Target, Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1600&q=80')` }}
        >
          <div className="absolute inset-0 bg-[#193C32]/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <p className="text-[#B7EF67] font-medium tracking-widest uppercase text-sm mb-3">Om os</p>
            <h1 className="text-4xl lg:text-5xl font-bold">Passion for padel</h1>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-[#17231F] mb-5">Hvem er Sugar Padel?</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Sugar Padel er en dansk virksomhed skabt af padelentusiaster. Vi tror på, at det rigtige udstyr og den rigtige træning kan løfte din oplevelse på banen. Vores mission er at gøre premium padel-gear og professionel coaching tilgængeligt for alle – fra nybegyndere til erfarne spillere.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Target, title: 'Kvalitet først', text: 'Vi udvælger kun produkter, der lever op til vores høje standarder for holdbarhed og performance.' },
            { icon: Heart, title: 'Passion', text: 'Padel er mere end en sport for os. Det er fællesskab, udvikling og glæde ved at spille.' },
            { icon: Award, title: 'Ekspertise', text: 'Vores coaches og team har mange års erfaring og hjælper dig gerne med at finde det rigtige match.' }
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-[#B7EF67] rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-[#193C32]" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#193C32] rounded-3xl p-8 lg:p-12 text-white text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Klar til at spille?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Udforsk vores sortiment eller book en træningstid i dag.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#B7EF67] text-[#193C32] font-semibold px-6 py-3 rounded-full hover:bg-white transition-colors"
            >
              Shop nu <ArrowRight size={18} />
            </Link>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-colors"
            >
              Book træning
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
