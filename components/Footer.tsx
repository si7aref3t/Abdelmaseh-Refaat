
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-white/5 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-white text-xs">A</span>
            </div>
            <span className="text-slate-900 dark:text-white">Abdelmaseh<span className="text-blue-500">.</span></span>
          </a>
          
          <div className="text-sm text-slate-500 dark:text-slate-500">
            &copy; {new Date().getFullYear()} Abdelmaseh. All rights reserved. 
            <span className="mx-2 hidden sm:inline">|</span> 
            <span className="block sm:inline">Professional Media Buying</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors">Facebook</a>
            <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
