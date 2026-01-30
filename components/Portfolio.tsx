
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 700 },
  { name: 'Mar', value: 1200 },
  { name: 'Apr', value: 2400 },
  { name: 'May', value: 3800 },
  { name: 'Jun', value: 5200 },
];

const Portfolio: React.FC = () => {
  const cases = [
    {
      title: "E-commerce Scale-up",
      industry: "Retail & Apparel",
      description: "Scaled monthly revenue from $5k to $45k in 4 months using creative-first testing strategies.",
      metric: "8.4x ROAS",
      color: "#3b82f6"
    },
    {
      title: "Real Estate Leads",
      industry: "Service Business",
      description: "Generated 450+ high-quality seller leads for a luxury real estate group with an average CPL under $12.",
      metric: "450+ Leads",
      color: "#10b981"
    },
    {
      title: "Local Gym Launch",
      industry: "Health & Fitness",
      description: "Sold out 100 'Founding Member' spots in 14 days using hyper-local geo-targeting on Meta Ads.",
      metric: "100% Sold Out",
      color: "#a855f7"
    }
  ];

  return (
    <section id="portfolio" className="container mx-auto px-6 py-4 scroll-mt-24">
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 md:mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">Case Studies</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">Proven Results Across Industries</h3>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400">
            A glimpse into how I manage campaigns to maximize ROI and efficiency. 
            I prioritize clarity and transparency in reporting.
          </p>
        </div>
        <div className="px-4 py-2 md:px-6 md:py-3 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-600 dark:text-blue-400 font-bold text-xs md:text-sm whitespace-nowrap">
          50+ Campaigns Completed
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {cases.map((c, idx) => (
          <div key={idx} className="group bg-white dark:bg-slate-950 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 flex flex-col h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="h-40 md:h-48 bg-slate-50 dark:bg-slate-900 relative p-6 overflow-hidden">
               {/* Small Chart Mockup */}
               <div className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke={c.color} 
                        fill={c.color} 
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
               <div className="relative z-10">
                  <span className="px-3 py-1 rounded-full bg-white/80 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5 shadow-sm uppercase">
                    {c.industry}
                  </span>
                  <div className="mt-4 text-2xl md:text-3xl font-bold text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform origin-left">
                    {c.metric}
                  </div>
               </div>
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <h4 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{c.title}</h4>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-6 md:mb-8 flex-1 leading-relaxed">
                {c.description}
              </p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
                <div className="flex -space-x-2">
                   {['M', 'G', 'T'].map((label, i) => (
                     <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-950 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-300 shadow-sm">
                        {label}
                     </div>
                   ))}
                </div>
                <button className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  View Full Case <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
