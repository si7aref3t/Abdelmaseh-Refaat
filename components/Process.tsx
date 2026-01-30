
import React from 'react';
import { Search, PenTool, TrendingUp, BarChart3, RefreshCw } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      icon: <Search className="text-blue-500" />,
      title: "Market Analysis",
      desc: "Deep dive into your competitors, target audience behavior, and previous account performance."
    },
    {
      icon: <PenTool className="text-indigo-500" />,
      title: "Creative Strategy",
      desc: "Planning high-converting ad copies and visual hooks that resonate with your specific audience."
    },
    {
      icon: <RefreshCw className="text-emerald-500" />,
      title: "Rapid Testing",
      desc: "Launching small-scale A/B tests to identify winning audience-creative combinations quickly."
    },
    {
      icon: <TrendingUp className="text-purple-500" />,
      title: "Account Scaling",
      desc: "Aggressively increasing budget on winning ads while maintaining a target ROAS."
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-wider text-xs mb-4">How I Work</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">A proven framework for consistent growth</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-xl transition-all group">
              <div className="absolute -top-4 -left-4 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                {idx + 1}
              </div>
              <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{step.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
