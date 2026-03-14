import React from 'react';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white" data-purpose="hero-offer-section" id="ST-HERO-01">
      {/* Background Split Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="flex h-full w-full">
          <div className="w-full lg:w-1/2 bg-white"></div>
          <div className="hidden lg:block lg:w-1/2 bg-slate-900"></div>
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0">
        <div className="split-hero-container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* BEGIN: Copy Content (Left Side) */}
          <div className="flex flex-col space-y-8" data-purpose="hero-copy">
            <div className="inline-flex items-center space-x-2">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold tracking-wider uppercase rounded-full">
                The $7 Digital Blueprint
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl leading-tight text-slate-900 animate-fade-in font-extrabold tracking-tight">
              Shatter Your <br/>
              <span className="text-primary">Earning Ceiling</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
              The Law of Capital dictates that your earning ability is your most valuable asset. Stop trading time for pennies. Use our structured framework to rapidly acquire high-income skills and join the <strong className="text-slate-900">top 20% of earners</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* CTA Button */}
              <a className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white text-lg font-bold rounded-custom hover:bg-blue-600 transition-all shadow-lg hover:shadow-primary/30" data-purpose="cta-button" href="#">
                Get the Blueprint — $7
              </a>
              <div className="flex flex-col justify-center">
                <div className="flex items-center space-x-2 mb-1">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"></div>
                    <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white"></div>
                    <div className="w-6 h-6 rounded-full bg-slate-400 border-2 border-white"></div>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">12,400+ Successes</span>
                </div>
                <div className="flex items-center space-x-1 text-xs font-bold text-red-500">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span>Offer expires in 14:59</span>
                </div>
              </div>
            </div>
          </div>
          {/* END: Copy Content */}
          {/* BEGIN: Visual/Score Content (Right Side) */}
          <div className="relative lg:h-full flex items-center justify-center py-12 lg:py-0" data-purpose="hero-visual">
            {/* Mobile Background for dark side */}
            <div className="absolute inset-0 lg:hidden bg-slate-900 rounded-custom -mx-4"></div>
            <div className="relative z-10 text-center lg:text-left">
              {/* Outcome Score Card */}
              <div className="bg-slate-800/50 backdrop-blur-md p-10 lg:p-12 border border-slate-700 rounded-custom shadow-2xl">
                <div className="mb-6">
                  <h3 className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-2">Outcome Status</h3>
                  <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-full shadow-[0_0_10px_#34A853]"></div>
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-9xl lg:text-[10rem] font-extrabold text-accent score-glow leading-none">100</span>
                  <div className="flex items-center space-x-3 -mt-2">
                    <span className="text-4xl text-slate-400 font-bold">/</span>
                    <span className="text-4xl text-slate-400 font-bold uppercase tracking-tighter">100</span>
                  </div>
                  <p className="mt-8 text-white text-xl font-semibold tracking-wide flex items-center">
                    <svg className="w-6 h-6 text-accent mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
                    </svg>
                    DREAM OUTCOME SECURED
                  </p>
                </div>
                {/* Success Indicators */}
                <div className="mt-10 grid grid-cols-2 gap-4">
                  <div className="bg-slate-700/50 p-3 rounded-custom text-center border border-slate-600">
                    <span className="block text-slate-400 text-xs uppercase font-bold">Clarity</span>
                    <span className="text-white font-bold">MAX</span>
                  </div>
                  <div className="bg-slate-700/50 p-3 rounded-custom text-center border border-slate-600">
                    <span className="block text-slate-400 text-xs uppercase font-bold">Velocity</span>
                    <span className="text-white font-bold">FAST</span>
                  </div>
                </div>
              </div>
              {/* Floating Decoration Element */}
              <div className="absolute -top-6 -right-6 hidden lg:block">
                <div className="bg-brand text-white p-4 rounded-custom shadow-xl rotate-12">
                  <p className="text-xs font-bold uppercase">Limited Offer</p>
                  <p className="text-2xl font-extrabold">$7.00</p>
                </div>
              </div>
            </div>
          </div>
          {/* END: Visual/Score Content */}
        </div>
      </div>
    </section>
  );
}
