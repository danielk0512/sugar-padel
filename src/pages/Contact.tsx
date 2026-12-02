import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-3">Kontakt os</h1>
        <p className="text-gray-500">Vi er klar til at hjælpe dig</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="space-y-6 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#B7EF67] rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="text-[#193C32]" size={22} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Adresse</h3>
                <p className="text-gray-500">Padelvej 12<br />2100 København Ø</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#B7EF67] rounded-xl flex items-center justify-center shrink-0">
                <Phone className="text-[#193C32]" size={22} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Telefon</h3>
                <a href="tel:+4512345678" className="text-gray-500 hover:text-[#193C32]">+45 12 34 56 78</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#B7EF67] rounded-xl flex items-center justify-center shrink-0">
                <Mail className="text-[#193C32]" size={22} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">E-mail</h3>
                <a href="mailto:info@sugarpadel.dk" className="text-gray-500 hover:text-[#193C32]">info@sugarpadel.dk</a>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 rounded-2xl h-64 flex items-center justify-center text-gray-400">
            Kort (Google Maps placeholder)
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-100">
          {sent ? (
            <div className="text-center py-10">
              <p className="text-lg font-semibold text-[#193C32] mb-2">Tak for din besked!</p>
              <p className="text-gray-500">Vi vender tilbage hurtigst muligt.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Navn *</label>
                <input required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">E-mail *</label>
                <input type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Emne</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Besked *</label>
                <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]" />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#193C32] text-white font-semibold py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
              >
                <Send size={18} /> Send besked
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
