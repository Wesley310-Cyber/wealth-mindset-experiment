import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Guarantee() {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-brandBlue/5 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brandBlue/20 mb-8 border border-brandBlue/30">
          <ShieldCheck className="w-10 h-10 text-brandBlue" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
          100% Risk-Free Guarantee
        </h2>
        
        <div className="bg-slate-800/50 border border-slate-700 rounded-custom p-8 md:p-10 mb-10 shadow-xl">
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-6">
            We are completely transparent: this is a one-time payment of <strong className="text-white font-extrabold">$7.00</strong>. No hidden fees, no recurring subscriptions, no gimmicks.
          </p>
          <p className="text-slate-400 leading-relaxed">
            If you don't feel this blueprint gives you the exact framework to increase your earning ability and break into the top 20%, simply email us within <strong>30 days</strong> for a full, no-questions-asked refund. Plus, you keep all the materials.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-semibold text-slate-300">
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-brandGreen" />
            Secure Checkout
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-brandGreen" />
            Instant Access
          </div>
          <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-brandGreen" />
            30-Day Money Back
          </div>
        </div>
      </div>
    </section>
  );
}
