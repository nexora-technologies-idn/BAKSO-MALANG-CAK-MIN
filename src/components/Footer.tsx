import React from 'react';
import { Mail, Phone, MapPin, Smile, Camera, Share2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'menu') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent, tab: 'home' | 'menu') => {
    e.preventDefault();
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-brand-surface dark:bg-zinc-950 border-t border-rose-950/5 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        
        {/* Brand Section */}
        <div className="flex flex-col text-left space-y-6">
          <div>
            <span className="font-serif text-2xl font-extrabold text-brand-primary dark:text-rose-400 block tracking-tight">
              Bakso Malang Cak Min
            </span>
            <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-brand-secondary/60 dark:text-zinc-500 block mt-1">
              Authentic Heritage, Modern Taste
            </span>
          </div>
          
          <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm leading-relaxed">
            Melestarikan kekayaan kuliner Nusantara yang legendaris dengan jaminan kualitas bahan murni terbaik dan ketulusan pelayanan sepenuh hati.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-brand-secondary dark:text-zinc-400 hover:bg-brand-primary hover:text-white dark:hover:bg-rose-500 hover:border-transparent transition-all duration-300"
              aria-label="Smile"
            >
              <Smile size={16} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-brand-secondary dark:text-zinc-400 hover:bg-brand-primary hover:text-white dark:hover:bg-rose-500 hover:border-transparent transition-all duration-300"
              aria-label="Instagram"
            >
              <Camera size={16} />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-brand-secondary dark:text-zinc-400 hover:bg-brand-primary hover:text-white dark:hover:bg-rose-500 hover:border-transparent transition-all duration-300"
              aria-label="Share"
            >
              <Share2 size={16} />
            </a>
          </div>
        </div>

        {/* Column 2: Navigasi */}
        <div className="flex flex-col text-left space-y-6">
          <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Navigasi
          </h4>
          <ul className="space-y-3 font-sans text-brand-secondary dark:text-zinc-400 text-sm">
            <li>
              <a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">
                Beranda
              </a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')} className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">
                Menu Favorit
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">
                Galeri Foto
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Layanan */}
        <div className="flex flex-col text-left space-y-6">
          <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Layanan
          </h4>
          <ul className="space-y-3 font-sans text-brand-secondary dark:text-zinc-400 text-sm">
            <li>
              <a href="#contact" className="hover:text-brand-primary transition-colors">Dine In (Makan di Tempat)</a>
            </li>
            <li>
              <a href="#menu" onClick={(e) => handleLinkClick(e, 'menu')} className="hover:text-brand-primary transition-colors">Delivery Order (Kirim Alamat)</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-brand-primary transition-colors">Catering Event & Acara</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-brand-primary transition-colors">Kemitraan Franchise</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Hubungi Kami */}
        <div className="flex flex-col text-left space-y-6">
          <h4 className="font-serif text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Hubungi Kami
          </h4>
          <ul className="space-y-4 font-sans text-brand-secondary dark:text-zinc-400 text-sm">
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-brand-primary dark:text-rose-400 shrink-0" />
              <span>halo@cakmin.id</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-brand-primary dark:text-rose-400 shrink-0" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-brand-primary dark:text-rose-400 mt-0.5 shrink-0" />
              <span>Jl. Heritage No. 12, Malang, Jawa Timur</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal / Copyright Section */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-zinc-400 dark:text-zinc-500">
        <p>© 2026 Bakso Malang Cak Min. Authentic Heritage, Modern Taste.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-primary dark:hover:text-rose-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
