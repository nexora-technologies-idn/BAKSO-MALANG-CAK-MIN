import React from 'react';

export default function Gallery() {
  const photos = [
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh-8sCDStLL0SYo_dTPSj6GVgjBMmsD4VO-HreVs8ohW_3e9wjxdCtaJ96lV-nn9XRugkzLdNGo8LV1wE0_vFVB56rTBIm_8SpPe38rvfWb0CtFlC5Y8DHszEn3FkQwzLkyVUOiBOZPvt6pJ4e5nmzxgPHNn-PSH3szYHdjDe87C72TbYPzShE2BSO0owuV6YfsOJTf0_LRDfy1mVOopm0XYoyHhzf7Nf0AH0g4Sf9Igbw6YlZvn-KEnVMtQzqBYoS5BU-jt-iuK5d',
      alt: 'Momen Kebersamaan urban professionals dining together',
      label: 'Momen Kebersamaan',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsqUn0bDTLcQgvXVwoStlzTUNHR5kaEYgD7U2S1u4jWR4ThSDkjCo7-CUBNEZiNJoHHS1Fsyde2Pai8J2hOV9Rpz4IgLPSQ6mVC4gvIxxxmgNW7ed1r0TXkvbfpI75N4BZRrPiQnS5Mj58sldvOlaL8WEowU9Gsl98Hc-56-4VRyzMP8w3QwkDpfp7t6NMgAU9IFma393Krf16mVf0In01IJqYrgzo3R4E1QVPo3QbnFWJWajBdv3ZY-SFRUrtvBVuJRXYs5w9EgtY',
      alt: 'Fresh chili and garlic ingredients',
      label: 'Bahan Segar Pilihan',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZAf657R3m0ZT1-bKGcN6D_FEw_sDjJLfUta1aLkqjD3AjE2oH0j1YhRocyYJBmGLwLzzzq0x2WC2Sjo1Y-sWxFLzO-slP6HDagT6eO28TxK3EtDOIznZYP4DCZFNY-4K-ZQtCP3i4LC3drE-7wLpSsfMZp_URVt44-2G5ghmhMx1CMoDWxpFS4gFcZ3hWBGkSfa9wq14y9NHytgc6bcSASRFbXWzZwdWj5EZkvLPkdE0LdTNogTcey59XP6Ww4LeueGWflo6klIUc',
      alt: 'Hot savory broth streaming',
      label: 'Kuah Kaldu Autentik',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRslD_-enUkTfTamLUGFlI0E9zWNIcf5R9AWmtvizoqQOQGF4oZ_6JEGoq2NFwob2xj0-hYGTrRIBnWbG91yS8j7CDutMtNbA0yFSgOQmyOUV4kzriA9jzzTwJ8EHIF-Ri_OHq631bsmgVTRdftQs8QjSE2LzAORXxg8o8QrnOGMdqTR4H3xETB04dnAlZwY_egzmHd08-XtImGqq_ZMw8AOWi1IAhcw7v78OhXiRsH8x2hSzJabYko1HQmdsUcoqT-6l7Y-iTzb8d',
      alt: 'Cak Min restaurant at night modern architecture',
      label: 'Suasana Malam',
    },
    {
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz0p28v-Hk6dYSp-89x2l2Oq8Pe8Exhu8qrZMxGrdu_KZLaEGAPh8n1zrE96RFfsminvguGZ8tOpIZYfmZqEMgdLiVJYMW_uIwFc6xDfCFqZ9G-XPlhoTwKJwjQEIPl1DZen5vIYW8r4ihzGvGGbIfrvXKSl6M984OjFIuAvBv2J6kjodhUjOw8CP_ffWRqGXc2Vc45E6v1UMC3Y09PGmmd0iatcpJn5gRdKwS29arSso9z0rbJmyc_croRd47imfxFKruJgNpNrel',
      alt: 'Crispy fried wontons and siomay',
      label: 'Gorengan Renyah',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900 transition-colors duration-300 overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3">
            Sudut Favorit
          </h2>
          <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm sm:text-base max-w-md mx-auto">
            Setiap jepretan momen di Bakso Malang Cak Min menyimpan untaian cerita kebahagiaan rasa.
          </p>
        </div>

        {/* Masonry Columns Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((photo, index) => (
            <div 
              key={index} 
              className="break-inside-avoid rounded-3xl overflow-hidden group relative shadow-md border border-zinc-200/20 dark:border-zinc-800/20 cursor-pointer"
              id={`gallery-item-${index}`}
            >
              <img 
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700 h-auto" 
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Overlay reveal on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-serif text-lg font-bold">
                  {photo.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
