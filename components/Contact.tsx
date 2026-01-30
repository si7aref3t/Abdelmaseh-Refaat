
import React from 'react';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 bg-white dark:bg-slate-950 relative overflow-hidden scroll-mt-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600/5 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto rounded-3xl md:rounded-[3rem] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/5 overflow-hidden shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Info Side */}
            <div className="p-8 md:p-12 lg:p-16 bg-blue-600 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 leading-tight relative z-10">Let's grow your business together.</h2>
              <p className="text-blue-100 text-base md:text-lg mb-8 md:mb-12 opacity-90 relative z-10">
                Ready to stop guessing and start scaling? Contact me today for a free 15-minute audit of your ad accounts.
              </p>

              <div className="space-y-6 md:space-y-8 relative z-10">
                <a href="mailto:abdelmaseh.official@gmail.com" className="flex items-center gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-blue-600 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-blue-100/70 font-medium uppercase tracking-wider">Email Me</div>
                    <div className="text-sm md:text-lg font-bold break-all">abdelmaseh.official@gmail.com</div>
                  </div>
                </a>

                <a href="tel:01286215076" className="flex items-center gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-blue-600 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-blue-100/70 font-medium uppercase tracking-wider">Call Me</div>
                    <div className="text-sm md:text-lg font-bold">01286215076</div>
                  </div>
                </a>

                <a href="https://wa.me/201286215076" target="_blank" className="flex items-center gap-4 md:gap-6 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:text-blue-600 transition-all">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-blue-100/70 font-medium uppercase tracking-wider">WhatsApp Me</div>
                    <div className="text-sm md:text-lg font-bold">Message on WhatsApp</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Action Side */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center items-center text-center bg-white dark:bg-slate-900">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-500/10 rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8">
                <Send className="text-blue-600 dark:text-blue-500" size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white">Quick Contact</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 md:mb-10 text-sm md:text-base leading-relaxed">
                The fastest way to reach me is via WhatsApp. I usually respond within an hour during business hours.
              </p>
              
              <div className="flex flex-col gap-4 w-full max-w-sm">
                 <a 
                   href="https://wa.me/201286215076" 
                   target="_blank"
                   className="w-full py-4 md:py-5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-green-900/10 flex items-center justify-center gap-3 active:scale-95"
                 >
                   <MessageCircle size={20} /> Start WhatsApp Chat
                 </a>
                 <a 
                   href="mailto:abdelmaseh.official@gmail.com"
                   className="w-full py-4 md:py-5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-3 active:scale-95 shadow-md shadow-slate-900/10"
                 >
                   <Mail size={20} /> Send an Email
                 </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
