
import React from 'react';
import { Facebook, Search, ShoppingBag, BarChart, Settings, Users } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Meta Ads Strategy",
      description: "Full-funnel advertising on Facebook and Instagram targeting high-intent audiences and retargeting warm leads.",
      icon: <Facebook className="text-blue-600" />
    },
    {
      title: "Google Search & Display",
      description: "Capturing search intent through optimized SEM campaigns and expanding brand reach via the Display network.",
      icon: <Search className="text-red-500" />
    },
    {
      title: "E-commerce Scaling",
      description: "Specialized in growing Shopify and WooCommerce stores using catalog sales and high-converting creative testing.",
      icon: <ShoppingBag className="text-purple-500" />
    },
    {
      title: "Performance Audits",
      description: "Comprehensive review of your current ad accounts to identify leaks, missed opportunities, and scale potential.",
      icon: <BarChart className="text-green-500" />
    },
    {
      title: "Optimization & A/B Testing",
      description: "Continuous testing of creative, copy, and audience variables to lower CPAs and increase conversion rates.",
      icon: <Settings className="text-orange-500" />
    },
    {
      title: "Lead Generation",
      description: "Building automated lead magnets and high-performing forms to feed your sales team with quality inquiries.",
      icon: <Users className="text-cyan-500" />
    }
  ];

  return (
    <section id="services" className="py-20 md:py-24 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12 md:mb-16">
          <h2 className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Services that drive <br />real business impact</h3>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400">
            Every business is unique. I tailor my media buying strategies based on your specific goals, market competition, and target ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 hover:border-blue-500/30 hover:shadow-xl transition-all group active:scale-[0.98]">
              <div className="w-14 h-14 bg-white dark:bg-slate-950 rounded-2xl flex items-center justify-center mb-6 md:mb-8 border border-slate-200 dark:border-white/5 group-hover:border-blue-500/50 transition-colors shadow-sm">
                {React.cloneElement(service.icon as React.ReactElement<any>, { size: 28 })}
              </div>
              <h4 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-slate-900 dark:text-white">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
