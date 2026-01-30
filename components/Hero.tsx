
import React from 'react';
import { ArrowRight, ChevronRight, BarChart2, ShieldCheck, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToPortfolio = (e: React.MouseEvent) => {
    e.preventDefault();
    const portfolio = document.getElementById('portfolio');
    if (portfolio) {
      window.scrollTo({
        top: portfolio.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="about" className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden scroll-mt-20">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -z-10 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-blue-600/10 dark:bg-blue-600/10 blur-[80px] md:blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-indigo-600/10 dark:bg-indigo-600/10 blur-[80px] md:blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-wider mb-8 animate-pulse">
            <Zap size={14} /> Available for new projects
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 md:mb-8 leading-[1.1] text-slate-900 dark:text-white">
            Scaling Businesses with <br />
            <span className="gradient-text">Data-Driven Ads</span>
          </h1>
          
          <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 mb-8 md:mb-10 leading-relaxed max-w-2xl mx-auto">
            Professional Media Buyer specializing in high-converting campaigns across Meta, Google, and TikTok. 
            I help businesses turn ad spend into profitable revenue with strategic precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a 
              href="#portfolio" 
              onClick={scrollToPortfolio}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-200 transition-all group shadow-xl active:scale-95"
            >
              View My Work
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a 
              href="https://wa.me/201286215076" 
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700 shadow-md active:scale-95"
            >
              Let's Talk
              <ChevronRight size={18} />
            </a>
          </div>

          {/* Social proof icons */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 py-8 border-t border-slate-200 dark:border-white/5 opacity-60 hover:opacity-100 transition-all group">
             <div className="flex items-center gap-2 font-semibold text-sm md:text-base text-slate-700 dark:text-slate-400"><BarChart2 className="text-blue-500" /> Meta Ads Expert</div>
             <div className="flex items-center gap-2 font-semibold text-sm md:text-base text-slate-700 dark:text-slate-400"><ShieldCheck className="text-green-500" /> Certified Buyer</div>
             <div className="flex items-center gap-2 font-semibold font-serif text-sm md:text-base text-slate-700 dark:text-slate-400">Google Ads</div>
             <div className="flex items-center gap-2 font-semibold text-sm md:text-base text-slate-700 dark:text-slate-400">TikTok Ads</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
