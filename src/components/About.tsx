import React from 'react';

export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-background dark:bg-zinc-950 transition-colors duration-300 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Column: Image Mosaic */}
        <div className="grid grid-cols-2 gap-4 relative">
          <div className="space-y-4 pt-10">
            <div className="rounded-[32px] overflow-hidden aspect-[3/4] shadow-md border border-zinc-200/20 dark:border-zinc-800/20 transform hover:-rotate-1 transition-transform duration-500">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvYUf5gxxhN3x9fJJn5ArZyFozi6qNj8nyZqGr7_YY0-iKfCTKkwMEcFdmJ7DgHBlUO-7bdXGMOo4XK9oA1v8glNVBUdRdmx6vVbbAk4W8oHTDl2qMbBUEvR2w6leFDmoRv-DL3itUTH7YZ2GzIjKY0KebWWSg7CveDwZL5xlaAkIHmWcFluZdf4Fijm8fThTgr_3QolH12Ge8NKgXPdRwb_6u013R4QkiNaRdh-_PsMRVYQfFSyS9LiAgFXszc5_dO80N4mfLfJDs" 
                alt="Traditional food cart heritage"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-[32px] overflow-hidden aspect-square shadow-md border border-zinc-200/20 dark:border-zinc-800/20 transform hover:rotate-1 transition-transform duration-500">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIi5Z7XD-0F-jn2c-N3Vr258wnvA24SMRdHhfpcnkqR5SWb-uKYsqqEMP2i5dMKmjPT6v8Ml4G7GaL-H189cXcczQT6uoyuaZt2P78Nep_n8jI5Z5XVID98ZNT6F_ZRgqNWRc2V55QJnJDH0dkSV7d8KMFqreqgeyIZ8PAYE0r6OyUnwRsZTejS8N_rQQ5AYnGz5Kp7lK3XyL8Sjf1p0uChFyoTwcZJls_l3QNlTpcc0Ei000PTPeDbvFAMSmnPQ-t_MJI1RjQXrXb" 
                alt="Rolling meatballs crafted by hand"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[32px] overflow-hidden aspect-square shadow-md border border-zinc-200/20 dark:border-zinc-800/20 transform hover:rotate-1 transition-transform duration-500">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-QxJLVr89DHIY_YkVUZEAoWXqKqd826ziQQEs88t6r5DMLML7Jgtd6yl31TzebsxmvIpz4Tc55GiDr898NhQ-74wb3sU6v3UqH8v-rqmamZT9gXClZTCWEfIYsn_Y_-Owr6bk6lHcO-cVJf6oi0UxGENPeMfIvhPyXfYyTS0rUcvY_c3DpZEczH55WWWTOnlUUmhHCXIK_lknoqb3YFgs8FtQCEiLNqGsMfKP_hi0Z9OiIN9dA3lgp4wI4YHVX6GtiAEbdAij5Nfd" 
                alt="Boutique restaurant interior"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-[32px] overflow-hidden aspect-[3/4] shadow-md border border-zinc-200/20 dark:border-zinc-800/20 transform hover:-rotate-1 transition-transform duration-500">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5NQU3_xAzRKEQ5vBwZrpvKyuV91OsYNJu7RBabmE7NMYwSew3xjgggJAHe9qUrjj-PHqEzNAmgnReR31KGantxV3VjbCSAmePOKYec6PVs8u1bQ2flR40asdGuh9Mdw4VLoRO_3cb4SC1JZtCjRuAE4GoVbx4OG7MKI50vPh5W1tSqfrmeBD14VKyEQScIsYwZ-CBRFTqI7kQov9GEzGgth6gxBppJSkXmZjlFhSJHMEYyxmvZKlYJ6HWbmZNZxb96AnF_Uylbv9_" 
                alt="Cak Min Portrait smiling"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Historical Content */}
        <div className="flex flex-col items-start text-left">
          <span className="text-xs uppercase tracking-widest font-sans font-bold text-brand-primary dark:text-rose-400 mb-3">
            Kisah & Tradisi
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight mb-6">
            Warisan Rasa dari Kota Malang
          </h2>
          
          <div className="space-y-6 font-sans text-brand-secondary dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              Berawal dari sebuah gerobak sederhana di sudut kota Malang pada tahun 1988, Cak Min membawa mimpi besar untuk menyajikan semangkuk bakso hangat yang tidak hanya sekadar mengenyangkan, tetapi juga memberikan kehangatan tulus layaknya di rumah sendiri.
            </p>
            <p>
              Rahasia kelezatan abadi kami terletak pada komitmen tanpa batas dalam memilih daging sapi segar berkualitas tertinggi dan racikan kaldu bumbu rempah rahasia yang telah diwariskan turun-temurun selama lebih dari 3 dekade.
            </p>
          </div>

          {/* Stats Metrics Grid */}
          <div className="mt-10 grid grid-cols-3 gap-6 sm:gap-10 border-t border-zinc-200/60 dark:border-zinc-800/60 pt-8 w-full">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-primary dark:text-rose-500 mb-1">
                35+
              </p>
              <p className="text-[10px] sm:text-xs text-brand-secondary/80 dark:text-zinc-400 uppercase tracking-widest font-bold font-sans">
                Tahun Pengalaman
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-primary dark:text-rose-500 mb-1">
                12
              </p>
              <p className="text-[10px] sm:text-xs text-brand-secondary/80 dark:text-zinc-400 uppercase tracking-widest font-bold font-sans">
                Cabang Kota
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-extrabold text-brand-primary dark:text-rose-500 mb-1">
                1M+
              </p>
              <p className="text-[10px] sm:text-xs text-brand-secondary/80 dark:text-zinc-400 uppercase tracking-widest font-bold font-sans">
                Mangkuk Terjual
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
