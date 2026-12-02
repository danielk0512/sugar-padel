import { useState, useMemo } from 'react';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';
import { trainingTypes, generateTimeSlots } from '../data/training';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', participants: 1, notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const timeSlots = useMemo(
    () => (selectedDate ? generateTimeSlots(selectedDate) : []),
    [selectedDate]
  );

  const type = trainingTypes.find((t) => t.id === selectedType);

  // Generate next 14 days
  const dates = useMemo(() => {
    const arr = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push(d.toISOString().split('T')[0]);
    }
    return arr;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: save to Supabase
    const booking = {
      trainingTypeId: selectedType,
      date: selectedDate,
      time: selectedTime,
      ...form,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    const existing = JSON.parse(localStorage.getItem('sugar-padel-bookings') || '[]');
    existing.push(booking);
    localStorage.setItem('sugar-padel-bookings', JSON.stringify(existing));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-[#B7EF67] rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={32} className="text-[#193C32]" />
        </div>
        <h1 className="text-2xl font-bold text-[#17231F] mb-3">Booking bekræftet!</h1>
        <p className="text-gray-600 mb-2">
          Tak {form.name}. Vi har registreret din booking af {type?.name.toLowerCase()} den{' '}
          {new Date(selectedDate).toLocaleDateString('da-DK')} kl. {selectedTime}.
        </p>
        <p className="text-sm text-gray-500 mb-8">
          Du modtager en bekræftelse på e-mail. (Demo – gemt lokalt)
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setStep(1);
            setSelectedType(null);
            setSelectedDate('');
            setSelectedTime('');
          }}
          className="bg-[#193C32] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
        >
          Book ny tid
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="text-center mb-10">
        <h1 className="text-3xl lg:text-4xl font-bold text-[#17231F] mb-3">Book træning</h1>
        <p className="text-gray-500">Vælg type, dato og tid – vi klarer resten</p>
      </div>

      {/* Steps */}
      <div className="flex justify-center gap-2 mb-10">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`w-10 h-1 rounded-full transition-colors ${
              s <= step ? 'bg-[#193C32]' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Type */}
      {step === 1 && (
        <div className="grid md:grid-cols-3 gap-5">
          {trainingTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setSelectedType(t.id);
                setForm((f) => ({ ...f, participants: 1 }));
                setStep(2);
              }}
              className={`text-left bg-white rounded-2xl p-6 border-2 transition-all hover:shadow-lg ${
                selectedType === t.id ? 'border-[#193C32]' : 'border-transparent shadow-sm'
              }`}
            >
              <h3 className="font-bold text-lg text-[#17231F] mb-2">{t.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{t.description}</p>
              <div className="flex justify-between items-end">
                <span className="text-sm text-gray-400">{t.duration} min</span>
                <span className="font-bold text-[#193C32] text-xl">{t.price} kr.</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Step 2: Date */}
      {step === 2 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
            <Calendar size={20} /> Vælg dato
          </h2>
          <p className="text-sm text-gray-500 mb-5">{type?.name}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {dates.map((d) => {
              const date = new Date(d);
              const label = date.toLocaleDateString('da-DK', {
                weekday: 'short',
                day: 'numeric',
                month: 'short'
              });
              return (
                <button
                  key={d}
                  onClick={() => {
                    setSelectedDate(d);
                    setSelectedTime('');
                    setStep(3);
                  }}
                  className={`py-3 px-2 rounded-xl text-sm font-medium transition-colors ${
                    selectedDate === d
                      ? 'bg-[#193C32] text-white'
                      : 'bg-gray-50 hover:bg-[#B7EF67]/30 text-[#17231F]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <button onClick={() => setStep(1)} className="mt-6 text-sm text-gray-500 hover:text-[#193C32]">
            ← Tilbage
          </button>
        </div>
      )}

      {/* Step 3: Time */}
      {step === 3 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
            <Clock size={20} /> Vælg tidspunkt
          </h2>
          <p className="text-sm text-gray-500 mb-5">
            {type?.name} · {new Date(selectedDate).toLocaleDateString('da-DK', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
            {timeSlots.map(({ time, available }) => (
              <button
                key={time}
                disabled={!available}
                onClick={() => {
                  setSelectedTime(time);
                  setStep(4);
                }}
                className={`py-3 rounded-xl text-sm font-medium transition-colors ${
                  !available
                    ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    : selectedTime === time
                    ? 'bg-[#193C32] text-white'
                    : 'bg-gray-50 hover:bg-[#B7EF67]/30 text-[#17231F]'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(2)} className="mt-6 text-sm text-gray-500 hover:text-[#193C32]">
            ← Tilbage
          </button>
        </div>
      )}

      {/* Step 4: Details */}
      {step === 4 && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
            <User size={20} /> Dine oplysninger
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            {type?.name} · {new Date(selectedDate).toLocaleDateString('da-DK')} kl. {selectedTime} · {type?.price} kr.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5">Navn *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">E-mail *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Telefon *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
              />
            </div>
            {type && type.maxParticipants > 1 && (
              <div>
                <label className="block text-sm font-medium mb-1.5">Antal deltagere</label>
                <select
                  value={form.participants}
                  onChange={(e) => setForm({ ...form, participants: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
                >
                  {Array.from({ length: type.maxParticipants }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5">Bemærkninger</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#193C32]"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-5 py-3 text-sm text-gray-500 hover:text-[#193C32]"
            >
              ← Tilbage
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#193C32] text-white font-semibold py-3.5 rounded-full hover:bg-[#B7EF67] hover:text-[#193C32] transition-colors"
            >
              Bekræft booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
