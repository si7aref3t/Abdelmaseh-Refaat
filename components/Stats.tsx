
import React from 'react';
import { Target, Users, TrendingUp, Award } from 'lucide-react';

const Stats: React.FC = () => {
  const stats = [
    {
      icon: <Target className="text-blue-500" size={32} />,
      value: "50+",
      label: "Campaigns",
      desc: "Managed successfully"
    },
    {
      icon: <Users className="text-indigo-500" size={32} />,
      value: "5",
      label: "VIP Clients",
      desc: "Active scaling partnerships"
    },
    {
      icon: <TrendingUp className="text-emerald-500" size={32} />,
      value: "4.5x",
      label: "Avg. ROAS",
      desc: "Return on ad spend"
    },
    {
      icon: <Award className="text-amber-500" size={32} />,
      value: "100%",
      label: "Satisfaction",
      desc: "Performance guaranteed"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 hover:shadow-xl dark:shadow-none transition-all group text-center md:text-left">
              <div className="mb-4 md:mb-6 p-3 md:p-4 bg-white dark:bg-slate-900 rounded-xl md:rounded-2xl inline-block group-hover:scale-110 transition-transform shadow-sm">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1 md:mb-2 text-slate-900 dark:text-white">{stat.value}</div>
              <div className="text-sm md:text-lg font-semibold text-slate-700 dark:text-slate-200 mb-1 md:mb-2">{stat.label}</div>
              <p className="hidden md:block text-sm text-slate-500 dark:text-slate-400">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
