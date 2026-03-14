import React, { useRef } from 'react';
import { AlertTriangle, TrendingDown, Lock, Share2 } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const TiltCard = ({ children, delay }: { children: React.ReactNode; delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="bg-slate-800 p-8 rounded-custom border border-slate-700 flex flex-col items-start relative h-full"
    >
      <div style={{ transform: "translateZ(30px)" }} className="flex flex-col items-start w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

export default function PainPoints() {
  const handleShare = (title: string, text: string) => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: text,
        url: window.location.href,
      }).catch((error) => console.log('Error sharing', error));
    } else {
      alert(`Share this on social media:\n\n${title}\n${text}`);
    }
  };

  return (
    <section className="py-20 bg-slate-900 text-white px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Why Most Efforts Fail
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto text-balance">
            The discomfort of unlearning old technologies and habits keeps the majority trapped in the bottom 80% of earners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" style={{ perspective: 1000 }}>
          {/* The Tech Trap */}
          <TiltCard delay={0.1}>
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">The Tech Trap</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Being stuck with "old tools" and phone/fax-era thinking in an internet-accelerated world. Relying on outdated strategies is a guaranteed path to irrelevance.
            </p>
            <button 
              onClick={() => handleShare("The Tech Trap", "Being stuck with old tools and phone/fax-era thinking in an internet-accelerated world is a guaranteed path to irrelevance.")}
              className="mt-auto flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors group"
            >
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" /> Share
            </button>
          </TiltCard>

          {/* The Earning Ceiling */}
          <TiltCard delay={0.3}>
            <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-6">
              <TrendingDown className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">The Earning Ceiling</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Lacking a structured way to increase your "earning ability"—your most valuable asset. Without a proven framework, you remain capped in the bottom 80%.
            </p>
            <button 
              onClick={() => handleShare("The Earning Ceiling", "Lacking a structured way to increase your earning ability keeps you capped in the bottom 80%.")}
              className="mt-auto flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors group"
            >
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" /> Share
            </button>
          </TiltCard>

          {/* The Comfort Zone Plateau */}
          <TiltCard delay={0.5}>
            <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center mb-6">
              <Lock className="w-6 h-6 text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">The Comfort Zone Plateau</h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Failing to push against boundaries daily to achieve growth. The refusal to embrace the temporary discomfort of learning keeps you permanently stuck.
            </p>
            <button 
              onClick={() => handleShare("The Comfort Zone Plateau", "Failing to push against boundaries daily keeps you permanently stuck in the comfort zone plateau.")}
              className="mt-auto flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white transition-colors group"
            >
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" /> Share
            </button>
          </TiltCard>
        </div>

        {/* The Bridge */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="text-center bg-brandBlue/10 border border-brandBlue/20 rounded-custom p-8 max-w-4xl mx-auto shadow-2xl shadow-brandBlue/5"
        >
          <p className="text-2xl font-semibold text-white mb-3">
            Don't let these traps dictate your future.
          </p>
          <p className="text-lg text-slate-300">
            The <span className="text-brandBlue font-bold">$7 Digital Blueprint</span> is your exact bridge over these obstacles, giving you the structured framework to cross from the bottom 80% to the top 20%.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
