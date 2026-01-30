
import React from 'react';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Ahmed Hassan",
      role: "E-com Founder",
      text: "Abdelmaseh transformed our marketing strategy. Our cost per acquisition dropped by 40% in the first two months.",
      avatar: "https://picsum.photos/seed/person1/100/100"
    },
    {
      name: "Sarah Miller",
      role: "Marketing Director",
      text: "The reporting is so detailed. We finally understand exactly where every dollar is going and how it's coming back.",
      avatar: "https://picsum.photos/seed/person2/100/100"
    },
    {
      name: "John Wick",
      role: "Real Estate Broker",
      text: "The lead quality from his Meta campaigns is exceptional. We've closed 3 deals in the last quarter just from Facebook.",
      avatar: "https://picsum.photos/seed/person3/100/100"
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">Client Love</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">What My Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-8 md:p-10 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 relative hover:shadow-xl transition-all">
              <Quote className="absolute top-6 right-6 md:top-8 md:right-8 text-blue-600/10 dark:text-blue-500/20" size={48} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 mb-8 italic leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  loading="lazy"
                  className="w-12 h-12 rounded-full border-2 border-blue-500/30 object-cover" 
                />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{t.name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
