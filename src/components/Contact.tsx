import React from 'react';
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';

interface ContactProps {
  onOpenReservation: () => void;
}

export default function Contact({ onOpenReservation }: ContactProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900 transition-colors duration-300" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Column: Details */}
        <div className="flex flex-col text-left">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-10">
            Kunjungi Kami
          </h2>

          <div className="space-y-8 mb-12">
            {/* Alamat */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-brand-primary/10 dark:bg-rose-500/10 text-brand-primary dark:text-rose-400 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-1">
                  Alamat Utama
                </h4>
                <p className="font-sans text-brand-secondary dark:text-zinc-300 text-sm sm:text-base">
                  Jl. Heritage No. 12, Malang, Jawa Timur, Indonesia
                </p>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-brand-primary/10 dark:bg-rose-500/10 text-brand-primary dark:text-rose-400 rounded-2xl flex items-center justify-center shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-1">
                  Jam Operasional
                </h4>
                <p className="font-sans text-brand-secondary dark:text-zinc-300 text-sm sm:text-base">
                  Setiap Hari: 10.00 - 22.00 WIB
                </p>
              </div>
            </div>

            {/* Kontak */}
            <div className="flex gap-5 items-start">
              <div className="w-12 h-12 bg-brand-primary/10 dark:bg-rose-500/10 text-brand-primary dark:text-rose-400 rounded-2xl flex items-center justify-center shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-1">
                  Kontak Reservasi & Katering
                </h4>
                <p className="font-sans text-brand-secondary dark:text-zinc-300 text-sm sm:text-base">
                  (0341) 1234 5678 / +62 812 3456 7890
                </p>
              </div>
            </div>
          </div>

          {/* Franchise Box */}
          <div className="p-8 bg-brand-surface dark:bg-zinc-800/50 rounded-3xl border border-rose-950/5 dark:border-zinc-800/80">
            <h4 className="font-serif text-lg font-bold text-zinc-950 dark:text-zinc-50 mb-3">
              Ingin Menjadi Mitra Franchise?
            </h4>
            <p className="font-sans text-brand-secondary dark:text-zinc-300 text-sm leading-relaxed mb-6">
              Bergabunglah dengan keluarga besar Bakso Malang Cak Min dan bawa cita rasa tradisi autentik Malang ke kota Anda dengan dukungan operasional penuh.
            </p>
            <button
              onClick={onOpenReservation}
              className="text-brand-primary dark:text-rose-400 font-sans text-sm font-bold flex items-center gap-2 hover:translate-x-2 transition-transform duration-300"
              id="btn-franchise"
            >
              Pelajari Kemitraan 
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Column: Stylized Map */}
        <div className="relative">
          <div className="rounded-[40px] overflow-hidden h-[420px] sm:h-[480px] shadow-2xl relative border border-zinc-200/50 dark:border-zinc-800/50">
            {/* Map Frame Content */}
            <div className="absolute inset-0 bg-brand-surface dark:bg-zinc-850 flex flex-col items-center justify-center p-8 text-center">
              <MapPin size={48} className="text-brand-primary/40 dark:text-rose-500/40 mb-3 animate-bounce" />
              <p className="font-serif text-lg font-bold text-zinc-800 dark:text-zinc-200 mb-1">
                Interactive Map Location
              </p>
              <p className="font-sans text-brand-secondary/80 dark:text-zinc-400 text-xs sm:text-sm max-w-xs mb-8">
                Peta menunjukkan lokasi strategis outlet utama kami di pusat kuliner kota Malang.
              </p>
              
              <img 
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40 select-none pointer-events-none" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_WQtV5DRwUmy0tUvwFxY0WXiXLXOcJM7rgqqTpYv6WS_aKh9WUv55WKwN6qlGLJKifINCJcAO-RDFLNXReDvQGKxiIF-MCRJaB_mWkFdmdGhTW-spUl5Xl0iyYp56e3EBJ7zooBihwETO-UsRZW-E5odbtDwq1Adly9PMfDm7FJsWBOL8uYjBXZII-q4JXN3lo5_V1NHD52M_LvjGKGEuMm6LKNzGepB1qnMA5GgaxukQhCcaGjluOgC2HrB7ZbqRYIFcyB5S8kci" 
                alt="Stylized Malang map"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom Floating Map Label */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md p-5 rounded-2xl flex items-center justify-between shadow-lg border border-zinc-200/20 dark:border-zinc-800/20">
              <div>
                <p className="text-[10px] sm:text-xs text-brand-secondary/80 dark:text-zinc-400 uppercase tracking-widest font-bold font-sans mb-1">
                  Lokasi Kami
                </p>
                <p className="font-serif text-sm sm:text-base font-extrabold text-zinc-900 dark:text-zinc-50">
                  Jl. Heritage No. 12, Malang
                </p>
              </div>
              <a 
                href="https://maps.google.com/?q=Jl.+Heritage+No.+12,+Malang,+Indonesia"
                target="_blank"
                referrerPolicy="no-referrer"
                className="bg-brand-primary hover:bg-brand-primary-hover text-white p-3 rounded-xl shadow-lg shadow-brand-primary/20 transition-all duration-300 active:scale-95"
                id="map-btn-directions"
                title="Get Directions"
              >
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
