import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../types';

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3">
            Apa Kata Mereka?
          </h2>
          <p className="font-sans text-brand-secondary dark:text-zinc-400 text-sm sm:text-base max-w-md mx-auto">
            Testimoni jujur dari para penikmat kuliner sejati yang telah merasakan langsung kehangatan rasa kami.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <div 
              key={index}
              className="bg-brand-background dark:bg-zinc-900 p-8 rounded-[32px] border border-rose-950/5 dark:border-zinc-800/80 shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              id={`review-card-${index}`}
            >
              <div>
                {/* 5 Stars */}
                <div className="flex text-brand-gold gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                
                {/* Feedback */}
                <p className="font-sans italic text-brand-secondary dark:text-zinc-300 text-sm sm:text-base leading-relaxed mb-8">
                  {review.text}
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-zinc-200/40 dark:border-zinc-800/40">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 flex-shrink-0">
                  <img 
                    className="w-full h-full object-cover" 
                    src={review.avatar} 
                    alt={review.name}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-sm sm:text-base font-extrabold text-zinc-950 dark:text-zinc-50">
                    {review.name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-brand-primary dark:text-rose-400 uppercase tracking-widest font-bold font-sans">
                    {review.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
