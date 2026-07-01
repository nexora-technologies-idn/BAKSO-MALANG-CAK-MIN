import React, { useState } from 'react';
import { X, Calendar, CheckCircle } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [type, setType] = useState('Makan di Tempat');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !time) {
      alert('Mohon lengkapi data nama, nomor telepon, tanggal, dan jam reservasi.');
      return;
    }

    // Dynamic pre-filled WhatsApp link for reservations
    const waText = `*RESERVASI / PERTANYAAN BARU - CAK MIN*\n` +
      `----------------------------------------\n` +
      `*Nama:* ${name}\n` +
      `*No. WA:* ${phone}\n` +
      `*Tipe Layanan:* ${type}\n` +
      `*Tanggal:* ${date}\n` +
      `*Waktu:* ${time}\n` +
      `*Jumlah Orang:* ${guests} Pax\n` +
      (notes ? `*Catatan:* ${notes}\n` : '') +
      `----------------------------------------\n` +
      `Mohon bantuannya untuk mengonfirmasi permintaan ini. Terima kasih!`;

    const encodedText = encodeURIComponent(waText);
    const waUrl = `https://wa.me/6281234567890?text=${encodedText}`;

    // Open WhatsApp in a new window/tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setIsSuccess(true);
  };

  const handleDone = () => {
    setIsSuccess(false);
    setName('');
    setPhone('');
    setDate('');
    setTime('');
    setGuests(2);
    setType('Makan di Tempat');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" id="reservation-modal-container">
      {/* Dark overlay background */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={isSuccess ? handleDone : onClose}
      />

      {/* Modal Card Frame */}
      <div className="bg-brand-background dark:bg-zinc-900 rounded-[32px] overflow-hidden max-w-lg w-full shadow-2xl relative border border-rose-950/10 dark:border-zinc-800 z-10 animate-fade-in flex flex-col max-h-[90vh]">
        
        {/* Header Title */}
        <div className="px-6 py-5 border-b border-rose-950/5 dark:border-zinc-800 flex justify-between items-center bg-brand-surface dark:bg-zinc-950/40">
          <h2 className="font-serif text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
            <Calendar size={20} className="text-brand-primary dark:text-rose-400" />
            {!isSuccess ? 'Reservasi & Layanan' : 'Reservasi Terkirim'}
          </h2>
          <button 
            onClick={isSuccess ? handleDone : onClose}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 transition-colors"
            id="btn-close-reservation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Type of Service Choice */}
              <div>
                <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                  Pilih Kebutuhan Layanan
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Makan di Tempat', 'Katering Event', 'Kemitraan Franchise', 'Tanya Cak Min'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setType(opt)}
                      className={`py-2 px-3 rounded-xl border font-sans text-xs font-semibold transition-all ${
                        type === opt
                          ? 'bg-brand-primary border-brand-primary text-white dark:bg-rose-500 dark:border-rose-500'
                          : 'bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-brand-secondary dark:text-zinc-300 hover:bg-zinc-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid 2 Columns for Personal Meta */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Nama Kontak *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    No. WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 08123456789"
                    className="w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50"
                  />
                </div>
              </div>

              {/* Grid 3 Columns for Date Time and Guest count */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Tanggal *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-xs outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Jam *
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-xs outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Jumlah Tamu
                  </label>
                  <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 rounded-xl p-1.5 bg-white dark:bg-zinc-950">
                    <button
                      type="button"
                      onClick={() => setGuests(prev => Math.max(1, prev - 1))}
                      className="px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="font-sans font-bold text-sm w-8 text-center dark:text-zinc-200">
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests(prev => prev + 1)}
                      className="px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                  Catatan atau Keterangan Tambahan
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Ingin di meja dekat jendela luar, katering untuk 100 orang, dsb."
                  className="w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50"
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl font-sans text-xs font-bold uppercase hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-sans text-xs font-bold uppercase transition-colors shadow-md shadow-brand-primary/20"
                  id="btn-reservation-submit"
                >
                  Kirim via WhatsApp
                </button>
              </div>

            </form>
          ) : (
            <div className="text-center py-8 flex flex-col items-center">
              <CheckCircle size={56} className="text-emerald-500 mb-4 animate-bounce" />
              <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">Permohonan Terkirim!</h3>
              <p className="font-sans text-xs text-brand-secondary dark:text-zinc-300 max-w-sm mx-auto leading-relaxed mb-8">
                Rincian informasi layanan Anda ({type}) telah diteruskan melalui WhatsApp. Mohon selesaikan pesan chat untuk disepakati langsung dengan staf kami.
              </p>
              <button
                onClick={handleDone}
                className="w-full py-3 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-sans text-xs font-bold uppercase tracking-wider"
                id="btn-reservation-success-done"
              >
                Selesai
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
