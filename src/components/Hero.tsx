import React from 'react';
import { ArrowRight, MessageSquare, Star } from 'lucide-react';

interface HeroProps {
  onSeeMenu: () => void;
  onOpenReservation: () => void;
}

export default function Hero({ onSeeMenu, onOpenReservation }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-brand-background dark:bg-zinc-950 transition-colors duration-300">
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-brand-gold/20 dark:bg-brand-gold/10 rounded-full blur-3xl opacity-50 animate-pulse pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-brand-primary/10 dark:bg-brand-primary/5 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        {/* Left column - text & actions */}
        <div className="flex flex-col items-start text-left max-w-xl animate-fade-in" style={{ animationDelay: '100ms' }}>
          <span className="inline-flex items-center px-4 py-1.5 bg-brand-primary/10 dark:bg-rose-500/10 text-brand-primary dark:text-rose-400 rounded-full text-xs font-bold tracking-wider uppercase mb-6 border border-brand-primary/10 dark:border-rose-400/10">
            Resep Warisan Sejak 1988
          </span>
          
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white">
            Kuah Kaldu Gurih,
           <br />
           <span className="text-brand-primary dark:text-rose-500">
             Bakso Asli Malang
           </span>
           <br />
           Sejak 1988
           </h1>
          
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300 max-w-xl">
            Nikmati kelezatan Bakso Malang autentik dengan kuah kaldu sapi yang dimasak
            berjam-jam, bakso premium, pangsit renyah, dan cita rasa legendaris yang
            telah dipercaya ribuan pelanggan selama puluhan tahun.
          </p>

          <div className="flex items-center gap-3 mb-10">
  <div className="flex text-yellow-400">
    <Star fill="currentColor" size={18} />
    <Star fill="currentColor" size={18} />
    <Star fill="currentColor" size={18} />
    <Star fill="currentColor" size={18} />
    <Star fill="currentColor" size={18} />
  </div>

  <p className="text-sm text-zinc-600 dark:text-zinc-400">
    <span className="font-bold">4.9/5</span> dari lebih dari{" "}
    <span className="font-bold">2.000+</span> pelanggan
  </p>
</div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={onSeeMenu}
              className="px-8 py-4 bg-gradient-to-r from-brand-primary to-red-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 group transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30"
              id="hero-btn-menu"
            >
              Lihat Menu Lengkap
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <a
              href="https://wa.me/6281234567890?text=Halo%20Bakso%20Malang%20Cak%20Min%2C%20saya%20ingin%20memesan%20bakso..."
              target="_blank"
              referrerPolicy="no-referrer"
              className="px-8 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-2xl font-sans text-sm font-bold flex items-center justify-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-all duration-300 hover:shadow-lg"
              id="hero-btn-whatsapp"
            >
              <MessageSquare size={18} className="text-emerald-500" />
              Pesan via WhatsApp
            </a>
          </div>

          {/* Quick trust metrics */}
          <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-10 border-t border-zinc-200/60 dark:border-zinc-800/60 pt-8 w-full">
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary dark:text-rose-500">100%</p>
              <p className="text-xs text-brand-secondary/80 dark:text-zinc-400 font-sans mt-1">Daging Sapi Pilihan</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary dark:text-rose-500">No MSG</p>
              <p className="text-xs text-brand-secondary/80 dark:text-zinc-400 font-sans mt-1">Berlebih & Alami</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary dark:text-rose-500">⭐ 4.9 Rating</p>
              <p className="text-xs text-brand-secondary/80 dark:text-zinc-400 font-sans mt-1">🍜 25.000+ Porsi Terjual</p>
            </div>
          </div>
        </div>

        {/* Right column - image with nice container shape */}
        <div className="relative flex justify-center lg:justify-end animate-fade-in" style={{ animationDelay: '300ms' }}>
          {/* Decorative Backdrops */}
          <div className="absolute -top-4 -left-4 w-72 h-72 bg-rose-200/20 dark:bg-rose-950/20 rounded-[50px] transform -rotate-6 pointer-events-none" />
          <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-amber-100/30 dark:bg-yellow-950/10 rounded-[40px] transform rotate-6 pointer-events-none" />
          
          <div className="relative z-10 rounded-[50px] overflow-hidden aspect-square max-w-xl w-full shadow-2xl border border-zinc-200/50 dark:border-zinc-800/50">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 via-transparent to-yellow-300/20 rounded-[50px] z-10"></div>
            <img 
              className="w-full h-full object-cover transform hover:scale-1 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFDrke-EolFLhj-NBQGFGSleou0UuBhhAbttTJ-r11RYbRZ2TEIOkA5o-OWiaU0v4hNg_aqHoAExyYu221MW8Nj8_xfgOQWFcZyaHU6iu0s5otbnPM4juplRRKljpw23sMfMpjsfE4bf9GH2-_wBZI25zi_fj00uTQfNWA-HF917vXAjUvZD9wqPvoK5MFn47WQSN9bGt60myP7zr412viYQvopdDyf9PJF4L5bM4I4fvh8EE9H7wyRvs9ledsd33SnFbl51_16-_k" 
              alt="Steaming bowl of authentic Bakso Malang"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
