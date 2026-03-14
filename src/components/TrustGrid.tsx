import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    id: 1,
    quote: "This framework completely changed how I approach my daily tasks. My output has doubled in just two weeks.",
    author: "Sarah Jenkins",
    role: "Startup Founder"
  },
  {
    id: 2,
    quote: "The 30-day sprint exercise revealed so many time leaks I didn't know I had. The $7 was the best ROI I've had this year.",
    author: "Marcus Thompson",
    role: "Senior Engineer"
  },
  {
    id: 3,
    quote: "Finally, a system that focuses on disciplined execution rather than just theory. It's practical, ruthless, and effective.",
    author: "Elena Rodriguez",
    role: "Independent Consultant"
  }
];

export default function TrustGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-24">
      {/* BEGIN: HeaderSection */}
      <header className="text-center mb-16" data-purpose="header-section">
        <h1 className="text-4xl md:text-5xl text-slate-900 mb-4">Success Score Trust Grid</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Evaluating the Likelihood of Achievement through structured metrics and disciplined execution.</p>
      </header>
      {/* END: HeaderSection */}
      {/* BEGIN: TrustGrid2x2 */}
      <section ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16" data-purpose="2x2-modular-grid">
        {/* Grid Item 1: Time Management */}
        <article className="bg-white p-8 rounded-custom shadow-sm border border-slate-100 flex flex-col items-start" data-purpose="time-management-card">
          <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-full bg-blue-50 text-primary">
            {/* Line-art Icon for Time Management */}
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
          <h2 className="text-2xl text-slate-900 mb-3 uppercase">Time Management</h2>
          <p className="text-slate-600 leading-relaxed">Optimization of daily schedules and prioritization of high-impact tasks to maximize output per hour.</p>
          <div className="mt-6 w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-primary h-full transition-all duration-1000 ease-out"
              style={{ width: isVisible ? '85%' : '0%' }}
            ></div>
          </div>
          <span className="mt-2 text-sm font-semibold text-primary">85% Efficiency Rating</span>
        </article>
        {/* Grid Item 2: Self-Discipline */}
        <article className="bg-white p-8 rounded-custom shadow-sm border border-slate-100 flex flex-col items-start" data-purpose="self-discipline-card">
          <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-full bg-green-50 text-accent">
            {/* Line-art Icon for Self-Discipline */}
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
          <h2 className="text-2xl text-slate-900 mb-3 uppercase">Self-Discipline</h2>
          <p className="text-slate-600 leading-relaxed">The internal commitment to maintain consistency and resist short-term gratification for long-term wins.</p>
          <div className="mt-6 w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-accent h-full transition-all duration-1000 ease-out delay-150"
              style={{ width: isVisible ? '92%' : '0%' }}
            ></div>
          </div>
          <span className="mt-2 text-sm font-semibold text-accent">92% Consistency Score</span>
        </article>
        {/* Grid Item 3: Likelihood of Achievement */}
        <article className="bg-slate-900 p-8 rounded-custom shadow-lg text-white flex flex-col justify-center items-center text-center" data-purpose="achievement-probability">
          <h2 className="text-xl uppercase tracking-widest text-slate-400 mb-2">Likelihood of Achievement</h2>
          <div className="text-7xl success-score-value mb-4">94.8%</div>
          <p className="text-slate-400 text-sm italic">Based on current performance trends and resource allocation</p>
        </article>
        {/* Grid Item 4: Success Score Metrics */}
        <article className="bg-white p-8 rounded-custom shadow-sm border border-slate-100" data-purpose="metrics-summary">
          <h2 className="text-2xl text-slate-900 mb-6 uppercase">Success Metrics</h2>
          <ul className="space-y-4 w-full">
            <li className="flex justify-between items-center pb-2 border-b border-slate-50">
              <span className="text-slate-500">Resource Availability</span>
              <span className="font-bold text-slate-900">High</span>
            </li>
            <li className="flex justify-between items-center pb-2 border-b border-slate-50">
              <span className="text-slate-500">Focus Retention</span>
              <span className="font-bold text-slate-900">9.2/10</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-slate-500">Strategic Alignment</span>
              <span className="font-bold text-slate-900">Optimal</span>
            </li>
          </ul>
          <button className="mt-8 w-full bg-primary text-white font-bold py-3 px-6 rounded-custom hover:opacity-90 transition-opacity uppercase text-sm tracking-wider">
            View Detailed Analytics
          </button>
        </article>
      </section>
      {/* END: TrustGrid2x2 */}

      {/* BEGIN: Testimonial Carousel */}
      <section className="mb-16 bg-slate-900 rounded-custom p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full bg-blue-500/5"></div>
        <h3 className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-8 relative z-10">Verified Success Stories</h3>
        <div className="relative h-64 sm:h-48 md:h-32 flex items-center justify-center z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full max-w-3xl mx-auto px-4"
            >
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white font-medium mb-6 leading-relaxed">
                "{testimonials[currentTestimonial].quote}"
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-600 flex items-center justify-center text-white font-bold">
                  {testimonials[currentTestimonial].author.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-white font-bold text-sm">{testimonials[currentTestimonial].author}</div>
                  <div className="text-slate-400 text-xs">{testimonials[currentTestimonial].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-2 mt-8 relative z-10">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentTestimonial(idx)}
              className={`w-2 h-2 rounded-full transition-all ${idx === currentTestimonial ? 'bg-blue-500 w-6' : 'bg-slate-600 hover:bg-slate-500'}`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </section>
      {/* END: Testimonial Carousel */}

      {/* BEGIN: 30DayGoalExercise */}
      <motion.section 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white border-2 border-dashed border-slate-200 rounded-custom p-8 md:p-12" 
        data-purpose="30-day-exercise-section" 
        id="goal-exercise"
      >
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <span className="inline-block px-3 py-1 bg-customPurple/10 text-customPurple text-xs font-bold rounded-full mb-4 uppercase tracking-tighter">Strategic Protocol</span>
            <h2 className="text-3xl text-slate-900 mb-6 uppercase leading-tight">30-Day Goal Exercise</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our structured framework for rapid milestone achievement. This exercise is designed to validate the success score by implementing strict time-blocking and discipline audits over a 4-week sprint.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phase 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">01</div>
                <div>
                  <h3 className="text-sm font-bold uppercase mb-1">Audit Phase</h3>
                  <p className="text-xs text-slate-500">Days 1-7: Identify leakages in time and focus.</p>
                </div>
              </div>
              {/* Phase 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">02</div>
                <div>
                  <h3 className="text-sm font-bold uppercase mb-1">Integration</h3>
                  <p className="text-xs text-slate-500">Days 8-14: Apply discipline protocols.</p>
                </div>
              </div>
              {/* Phase 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">03</div>
                <div>
                  <h3 className="text-sm font-bold uppercase mb-1">Acceleration</h3>
                  <p className="text-xs text-slate-500">Days 15-25: High-intensity output phase.</p>
                </div>
              </div>
              {/* Phase 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm">04</div>
                <div>
                  <h3 className="text-sm font-bold uppercase mb-1">Review</h3>
                  <p className="text-xs text-slate-500">Days 26-30: Score recalculation and scaling.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-80 bg-slate-50 p-6 rounded-custom border border-slate-100" data-purpose="exercise-cta">
            <h3 className="text-lg font-bold mb-4 uppercase text-center">Start Exercise</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Primary Objective</label>
                <input className="w-full border-slate-200 rounded-custom text-sm focus:ring-primary focus:border-primary" placeholder="e.g. Q4 Revenue Growth" type="text" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Deadline</label>
                <input className="w-full border-slate-200 rounded-custom text-sm focus:ring-primary focus:border-primary" type="date" />
              </div>
              <button className="w-full bg-accent text-white font-bold py-3 rounded-custom shadow-md hover:shadow-lg transition-all uppercase text-sm" type="submit">
                Initiate 30-Day Sprint
              </button>
            </form>
          </div>
        </div>
      </motion.section>
      {/* END: 30DayGoalExercise */}
    </main>
  );
}
