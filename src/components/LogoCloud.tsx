import React from 'react';

export default function LogoCloud() {
  return (
    <section className="py-10 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">
          Methods trusted by professionals at top companies
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center justify-center h-8 text-xl font-extrabold text-slate-500 tracking-tighter">TECH_CORP</div>
          <div className="flex items-center justify-center h-8 text-xl font-bold text-slate-500 tracking-widest">GLOBAL_FINANCE</div>
          <div className="flex items-center justify-center h-8 text-xl font-serif italic font-bold text-slate-500">Innovate Inc.</div>
          <div className="flex items-center justify-center h-8 text-xl font-black text-slate-500 uppercase">Nexus Systems</div>
          <div className="flex items-center justify-center h-8 text-xl font-medium text-slate-500 tracking-tight">STARTUP_X</div>
        </div>
      </div>
    </section>
  );
}
