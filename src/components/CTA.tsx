import React, { useState } from 'react';
import { Loader2, CheckCircle, Twitter, Linkedin, Facebook, Link } from 'lucide-react';

export default function CTA() {
  const [buttonState, setButtonState] = useState<'idle' | 'loading' | 'success'>('idle');

  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://example.com';
  const shareText = "Stop wasting hours. Get the 3-minute summary and dive straight into actionable insights!";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Link copied to clipboard!');
  };

  const handleClick = () => {
    if (buttonState !== 'idle') return;
    setButtonState('loading');
    setTimeout(() => {
      setButtonState('success');
      setTimeout(() => {
        alert('Zero-friction access granted! (Simulated Redirect)');
        setButtonState('idle');
      }, 1000);
    }, 800);
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:py-24 bg-slate-50" data-purpose="st-btn-accel-container">
      <div className="max-w-4xl mx-auto">
        {/* Inner Card with Soft Shadow and Gradient Border Effect */}
        <div className="relative overflow-hidden bg-white rounded-custom border border-slate-200 shadow-xl p-8 sm:p-12 text-center" data-purpose="cta-card">
          {/* Rapid Intent Styling: Subtle Background Element */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-brandBlue/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brandGreen/5 rounded-full blur-3xl"></div>
          {/* Header Section */}
          <header className="relative z-10 mb-8">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-wider text-brandGreen uppercase bg-brandGreen/10 rounded-full">
              Immediate Access
            </span>
            <h2 className="text-4xl sm:text-5xl text-slate-900 mb-6 leading-tight text-balance">
              Stop wasting hours. <span className="text-brandBlue">Get the answers in seconds.</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto text-balance">
              We've done the heavy lifting. Skip the fluff and dive straight into the actionable insights with our streamlined toolkit.
            </p>
          </header>
          {/* Main Interaction Area */}
          <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
            {/* Primary CTA Button (The Accelerator) */}
            <div className="w-full max-w-md group">
              <button 
                onClick={handleClick}
                disabled={buttonState !== 'idle'}
                className={`w-full py-5 px-8 text-white text-xl font-bold rounded-custom shadow-lg transform transition-all duration-300 flex items-center justify-center gap-3 
                  ${buttonState === 'idle' ? 'bg-brandBlue hover:bg-blue-600 hover:-translate-y-1 hover:shadow-2xl active:scale-95 animate-pulse-soft' : ''}
                  ${buttonState === 'loading' ? 'bg-blue-500 cursor-wait' : ''}
                  ${buttonState === 'success' ? 'bg-brandGreen scale-105 shadow-brandGreen/50' : ''}
                `} 
                data-purpose="zero-friction-action" 
                id="main-cta-button"
              >
                {buttonState === 'idle' && (
                  <>
                    <span>Get the 3-minute summary</span>
                    <svg className="h-6 w-6 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                    </svg>
                  </>
                )}
                {buttonState === 'loading' && (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Processing...</span>
                  </>
                )}
                {buttonState === 'success' && (
                  <>
                    <CheckCircle className="w-6 h-6 animate-bounce" />
                    <span>Access Granted!</span>
                  </>
                )}
              </button>
            </div>
            {/* Micro-copy: Minimizing Effort and Sacrifice */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-slate-500 font-medium" data-purpose="friction-reducers">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brandGreen" fill="currentColor" viewBox="0 0 20 20">
                  <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brandGreen" fill="currentColor" viewBox="0 0 20 20">
                  <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
                </svg>
                <span>Zero learning curve</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-brandGreen" fill="currentColor" viewBox="0 0 20 20">
                  <path clipRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" fillRule="evenodd"></path>
                </svg>
                <span>Start instantly</span>
              </div>
            </div>

            {/* Urgency / Scarcity Box */}
            <div className="w-full max-w-md mt-8 pt-6 border-t border-slate-100">
              <div className="bg-amber-50 border border-amber-200 rounded-custom p-4 text-center">
                <p className="text-sm font-bold text-amber-800 uppercase tracking-wider mb-1">
                  Limited Time Bonus
                </p>
                <p className="text-sm text-amber-700">
                  Order in the next <strong className="font-bold">15 minutes</strong> to get the "Advanced Negotiation Scripts" completely free ($97 value).
                </p>
              </div>
            </div>

            {/* Social Sharing */}
            <div className="w-full max-w-md mt-4 flex flex-col items-center">
              <p className="text-sm text-slate-500 font-medium mb-3">Know someone who needs this?</p>
              <div className="flex items-center gap-3">
                <a 
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-colors shadow-sm"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a 
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition-colors shadow-sm"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors shadow-sm"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <button 
                  onClick={handleCopyLink}
                  className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-colors shadow-sm"
                  aria-label="Copy link"
                >
                  <Link className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          {/* Progress Indicator (Subtle visual cue for "Rapid") */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex justify-center space-x-4 opacity-50 grayscale transition hover:grayscale-0" data-purpose="trust-signals">
            <div className="h-8 w-24 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-400">PARTNER_A</div>
            <div className="h-8 w-24 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-400">PARTNER_B</div>
            <div className="h-8 w-24 bg-slate-200 rounded flex items-center justify-center text-[10px] font-bold text-slate-400">PARTNER_C</div>
          </div>
        </div>
      </div>
    </section>
  );
}
