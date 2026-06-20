import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeInUp } from '../../lib/animations'

const faqs = [
  { question: "Do I need prior coding experience?", answer: "No prior experience needed! This workshop is designed for complete beginners. We start from scratch and progress at a comfortable pace." },
  { question: "What devices are required for the workshop?", answer: "You'll need a laptop or desktop computer with a stable internet connection. We provide all software (free) and detailed setup guides before the workshop begins." },
  { question: "How are the online sessions conducted?", answer: "Sessions run live via Zoom/Google Meet for 2 hours every weekday. All sessions are recorded and available for 6 months in case you miss one." },
  { question: "Is the ₹2,999 fee inclusive of all materials?", answer: "Yes! The fee covers all session access, digital learning materials, robot simulation tools, and your certificate of completion. No hidden charges." },
  { question: "What if my child needs extra help?", answer: "Our mentors hold 1-on-1 doubt-clearing sessions every Saturday for 2 hours. We also have an active WhatsApp group for peer learning." },
  { question: "Are there any assessments or exams?", answer: "No stressful exams! Instead, students complete a final project in Week 4 which they present to the group. This builds both tech skills and presentation confidence." },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="section-container relative z-10 max-w-4xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-badge mb-4">
          <span>❓</span> FAQ
        </motion.div>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}
        >
          Got{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FFB347)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Questions?
          </span>
        </motion.h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left Side: Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.3)] animate-float glass-card animated-gradient-border">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80" 
              alt="Kids learning robotics" 
              className="w-full h-auto object-cover aspect-[4/5] rounded-xl mix-blend-overlay opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1E] via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="glass-card p-4 rounded-xl border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 text-blue-400">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Secure & Safe</h4>
                  <p className="text-slate-400 text-xs mt-1">100% money-back guarantee</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative glowing orb */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/30 blur-[80px] rounded-full -z-10 animate-pulse-glow"></div>
        </motion.div>

        {/* Right Side: FAQs */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {faqs.map(({ question: q, answer: a }, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="rounded-xl overflow-hidden"
              style={{
                background: 'rgba(30,41,59,0.6)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderLeft: `3px solid ${openIndex === i ? '#FF6B35' : 'rgba(59,130,246,0.3)'}`,
                backdropFilter: 'blur(12px)',
                transition: 'border-color 0.3s ease',
              }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                style={{ background: 'transparent', border: 'none' }}>
                <span className="font-semibold text-base" style={{ color: '#E2E8F0', fontFamily: "'Space Grotesk', sans-serif" }}>{q}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xl font-light"
                  style={{
                    background: openIndex === i ? 'rgba(255,107,53,0.15)' : 'rgba(255,255,255,0.05)',
                    color: openIndex === i ? '#FF6B35' : '#64748B',
                    lineHeight: 1,
                  }}>
                  +
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                    <div className="px-6 pb-5">
                      <div className="h-px mb-4" style={{ background: 'rgba(255,255,255,0.05)' }} />
                      <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>{a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <p style={{ color: '#64748B' }}>Still have questions?</p>
        <a href="mailto:cs24b1031@iiitr.ac.in" className="inline-block mt-2 font-bold text-lg" style={{ color: '#3B82F6', textDecoration: 'none' }}>
          cs24b1031@iiitr.ac.in
        </a>
      </motion.div>
    </div>
  )
}
