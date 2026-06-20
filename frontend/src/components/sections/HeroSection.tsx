import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown, Zap } from 'lucide-react'
import { TextReveal } from '../ui/cascade-text'
import InkReveal from '../ui/ink-reveal'
import { fadeInUp, staggerContainer } from '../../lib/animations'

// Floating particle component
function Particle({ x, delay, size }: { x: number; delay: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        bottom: -20,
        width: size,
        height: size,
        background: `radial-gradient(circle, rgba(59,130,246,0.6) 0%, transparent 70%)`,
      }}
      animate={{
        y: [0, -700],
        opacity: [0, 0.8, 0.8, 0],
        scale: [0.5, 1, 0.8, 0.3],
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}

export default function HeroSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const particles = Array.from({ length: 15 }, (_, i) => ({
    x: Math.random() * 100,
    delay: i * 0.5,
    size: 4 + Math.random() * 8,
  }))

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0B0F1E 0%, #0D1229 50%, #0B0F1E 100%)' }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Animated floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* Large glowing orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="section-container relative z-10 w-full py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 min-h-[85vh]">

          {/* LEFT CONTENT */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex-1 lg:max-w-[55%] flex flex-col justify-center"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="section-badge w-fit mb-6">
              <Zap size={14} />
              KIDROVE PRESENTS
            </motion.div>

            {/* Main headline */}
            <motion.div variants={fadeInUp} className="mb-2">
              <TextReveal
                text="AI & ROBOTICS"
                as="h1"
                fontSize="clamp(2.2rem, 5vw, 4rem)"
                color="#F8FAFC"
                hoverColor="#3B82F6"
                staggerDelay={35}
                duration={300}
                style={{
                  display: 'block',
                  padding: 0,
                  letterSpacing: '-0.02em',
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.05,
                }}
              />
            </motion.div>
            <motion.div variants={fadeInUp} className="mb-6">
              <TextReveal
                text="SUMMER WORKSHOP"
                as="h1"
                fontSize="clamp(2.2rem, 5vw, 4rem)"
                color="#8B5CF6"
                hoverColor="#FF6B35"
                staggerDelay={35}
                duration={300}
                style={{
                  display: 'block',
                  padding: 0,
                  letterSpacing: '-0.02em',
                  fontFamily: "'Space Grotesk', sans-serif",
                  lineHeight: 1.05,
                }}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: '#94A3B8' }}
            >
              Join the most exciting <span style={{ color: '#F8FAFC', fontWeight: 600 }}>4-week online workshop</span> where kids aged{' '}
              <span style={{ color: '#3B82F6', fontWeight: 600 }}>8–14</span> discover the future of technology through hands-on AI & robotics projects.
            </motion.p>

            {/* Stats pills */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: '🗓️', label: 'Starts July 15' },
                { icon: '⏱️', label: '4 Weeks' },
                { icon: '💸', label: '₹2,999 Only' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                  style={{
                    background: 'rgba(59,130,246,0.08)',
                    border: '1px solid rgba(59,130,246,0.25)',
                    color: '#CBD5E1',
                  }}
                >
                  <span>{stat.icon}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <motion.a
                href="#register"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,107,53,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl font-bold text-white text-base flex items-center gap-2 cursor-pointer no-underline"
                style={{
                  background: 'linear-gradient(135deg, #FF6B35, #FF8C5A)',
                  boxShadow: '0 4px 20px rgba(255,107,53,0.3)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: '0.02em',
                }}
              >
                Enroll Now <span>→</span>
              </motion.a>
              <motion.a
                href="#outcomes"
                whileHover={{ scale: 1.04, borderColor: 'rgba(139,92,246,0.6)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl font-bold text-base cursor-pointer no-underline flex items-center gap-2"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#E2E8F0',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                View Curriculum
              </motion.a>
            </motion.div>
          </motion.div>

<motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
  className="hidden lg:flex flex-1 items-center justify-center relative"
>
  {/* Glow behind image */}
  <div className="absolute inset-0 rounded-3xl opacity-30 pointer-events-none"
    style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.5) 0%, transparent 70%)' }} />

  {/* Image container with InkReveal on top */}
  <div className="relative w-full max-w-lg rounded-2xl overflow-hidden"
    style={{ height: '460px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 25px 60px rgba(0,0,0,0.7)' }}>

    <img
      src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
      alt="AI Robotics"
      className="absolute inset-0 w-full h-full object-cover"
      style={{ filter: 'brightness(0.75) saturate(1.3)' }}
    />

    {/* Dark gradient at bottom */}
    <div className="absolute bottom-0 left-0 right-0 h-2/5 pointer-events-none z-10"
      style={{ background: 'linear-gradient(to top, rgba(11,15,30,0.95), transparent)' }} />

    {/* Hint text */}
    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
      <motion.p className="text-xs tracking-widest uppercase"
        style={{ color: 'rgba(255,255,255,0.35)' }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity }}>
        ✦ hover to reveal
      </motion.p>
    </div>

    {/* InkReveal ON TOP of image */}
    <InkReveal maskColor={[11, 15, 30]} brushSize={130} lifetime={700} />
  </div>

  {/* Floating rating badge */}
  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    className="absolute top-0 right-0 flex items-center gap-2 px-4 py-2 rounded-xl z-20"
    style={{ background: 'rgba(30,41,59,0.9)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}>
    <span style={{ color: '#FFB347', fontSize: 16 }}>★</span>
    <div>
      <p className="text-xs font-bold" style={{ color: '#F8FAFC' }}>4.9/5</p>
      <p className="text-xs" style={{ color: '#64748B' }}>Rating</p>
    </div>
  </motion.div>

  {/* Floating enrolled badge */}
  <motion.div
    animate={{ y: [0, 8, 0] }}
    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
    className="absolute bottom-4 left-0 flex items-center gap-2 px-4 py-2 rounded-xl z-20"
    style={{ background: 'rgba(30,41,59,0.9)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}>
    <span style={{ fontSize: 16 }}>🏆</span>
    <div>
      <p className="text-xs font-bold" style={{ color: '#F8FAFC' }}>500+ Kids</p>
      <p className="text-xs" style={{ color: '#64748B' }}>Enrolled</p>
    </div>
  </motion.div>
</motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-xs tracking-widest uppercase" style={{ color: '#475569' }}>SCROLL</p>
        <ArrowDown size={16} style={{ color: '#475569' }} />
      </motion.div>
    </section>
  )
}
