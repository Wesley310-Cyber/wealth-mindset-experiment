/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import TrustGrid from './components/TrustGrid';
import PainPoints from './components/PainPoints';
import EarningAbility from './components/EarningAbility';
import Testimonials from './components/Testimonials';
import Guarantee from './components/Guarantee';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      <Hero />
      <LogoCloud />
      <TrustGrid />
      <PainPoints />
      <EarningAbility />
      <Testimonials />
      <Guarantee />
      <CTA />
      <Footer />
    </div>
  );
}
