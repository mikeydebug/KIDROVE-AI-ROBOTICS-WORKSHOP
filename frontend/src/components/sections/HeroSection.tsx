import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '../ui/button';
import { TextReveal } from '../ui/cascade-text';
import InkReveal from '../ui/ink-reveal';
import { fadeInUp, staggerContainer, slideInFromBottom, fadeInRight } from '../../lib/animations';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0B0F1E] bg-grid-pattern">
      {/* Background Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col items-start gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeInUp} className="section-badge">
            <span>🚀</span> KIDROVE PRESENTS
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col gap-2 leading-none">
            <TextReveal 
              text="AI & ROBOTICS" 
              as="h1" 
              fontSize="clamp(2.5rem, 6vw, 5rem)" 
              color="#F8FAFC" 
              hoverColor="#3B82F6" 
              staggerDelay={30} 
            />
            <TextReveal 
              text="SUMMER WORKSHOP" 
              as="h1" 
              fontSize="clamp(2.5rem, 6vw, 5rem)" 
              color="#FF6B35" 
              hoverColor="#8B5CF6" 
              staggerDelay={30} 
            />
          </motion.div>

          <motion.p variants={fadeInUp} className="text-lg text-slate-300 max-w-2xl mt-2 leading-relaxed">
            Join the most exciting 4-week online workshop where kids aged 8-14 discover the future of technology through hands-on AI & robotics projects.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mt-2">
            <div className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-slate-200 text-sm font-medium hover:border-blue-500/50 transition-colors">
              🗓️ Starts July 15
            </div>
            <div className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-slate-200 text-sm font-medium hover:border-blue-500/50 transition-colors">
              ⏱️ 4 Weeks
            </div>
            <div className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-slate-200 text-sm font-medium hover:border-blue-500/50 transition-colors">
              ₹2,999 Only
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 mt-6">
            <Button size="lg" className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] hover:scale-105 transition-transform text-white border-0 text-lg px-8 h-14" asChild>
              <a href="#register">Enroll Now →</a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white text-lg px-8 h-14 bg-transparent" asChild>
              <a href="#details">View Curriculum</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Content - Image & Ink Reveal */}
        <motion.div 
          className="lg:col-span-5 relative h-[500px] w-full mt-10 lg:mt-0"
          variants={fadeInRight}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute inset-0 rounded-2xl overflow-hidden gradient-border p-1">
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#1E293B]">
              {/* Background Image */}
              <img 
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80" 
                alt="AI Robotics Workshop" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Ink Reveal Canvas over the image */}
              <InkReveal 
                maskColor={[11, 15, 30]} 
                brushSize={120} 
                className="mix-blend-normal" 
              />
            </div>
          </div>

          {/* Floating Badges */}
          <div className="absolute -bottom-6 -left-6 z-20 animate-float">
            <div className="bg-[#1A2235] border border-white/10 shadow-2xl rounded-xl p-4 flex items-center gap-3 backdrop-blur-md">
              <div className="text-2xl">🏆</div>
              <div className="font-bold text-white text-sm">500+ Kids<br/>Enrolled</div>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 z-20 animate-float-delay">
            <div className="bg-[#1A2235] border border-white/10 shadow-2xl rounded-xl p-4 flex items-center gap-3 backdrop-blur-md">
              <div className="text-2xl">⭐</div>
              <div className="font-bold text-white text-sm">4.9/5<br/>Rating</div>
            </div>
          </div>
        </motion.div>
        
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        variants={slideInFromBottom}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <a href="#details" className="text-white/50 hover:text-white transition-colors flex flex-col items-center gap-2">
            <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
