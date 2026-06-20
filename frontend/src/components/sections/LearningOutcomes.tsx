import { motion } from 'framer-motion'
import { Bot, BrainCircuit, Globe, Lightbulb, Wrench, Mic, Award } from 'lucide-react'
import { fadeInUp } from '../../lib/animations'

const outcomes = [
  { icon: Bot, title: 'Build Real Robots', text: 'Program them using block-based and Python coding', color: '#3B82F6' },
  { icon: BrainCircuit, title: 'Understand AI', text: 'Learn how AI models think and make decisions', color: '#8B5CF6' },
  { icon: Globe, title: 'Real-world Apps', text: 'Explore applications in healthcare & agriculture', color: '#10B981' },
  { icon: Lightbulb, title: 'Design & Prototype', text: 'Create your own mini AI project from scratch', color: '#F59E0B' },
  { icon: Wrench, title: 'Problem Solving', text: 'Develop computational thinking skills', color: '#EC4899' },
  { icon: Mic, title: 'Tech Communication', text: 'Present your project to peers and mentors', color: '#FF6B35' },
  { icon: Award, title: 'Certification', text: 'Earn a recognized completion certificate', color: '#14B8A6' },
]

const OutcomeCard = (props: any) => {
  const { icon: Icon, title, text, color } = props;
  return (
    <motion.div 
      className="rounded-xl p-5 max-w-sm w-full cursor-pointer relative overflow-hidden group"
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ 
        background: 'rgba(30,41,59,0.7)', 
        border: `1px solid ${color}30`, 
        backdropFilter: 'blur(12px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at center, ${color}20 0%, transparent 70%)` }} />
        
      <div className="flex items-start gap-4 relative z-10">
        <motion.div 
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl shadow-lg"
          style={{ background: `linear-gradient(135deg, ${color}20, ${color}40)`, border: `1px solid ${color}50` }}
          whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
          transition={{ duration: 0.5 }}
        >
          <Icon size={24} color={color} />
        </motion.div>
        <div>
          <p className="text-base font-bold mb-1" style={{ color: '#F8FAFC', fontFamily: "'Space Grotesk', sans-serif" }}>{title}</p>
          <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>{text}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function LearningOutcomes() {
  return (
    <div className="section-container relative z-10 py-10">
      <div className="flex flex-col items-center text-center mb-32">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-badge mb-6 px-6 py-2 text-sm">
          <span>🧠</span> OUTCOMES
        </motion.div>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-extrabold text-center mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}
        >
          What You'll{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Learn
          </span>
        </motion.h2>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Center vertical line — only on desktop */}
        <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 hidden md:block"
          style={{ background: 'linear-gradient(to bottom, transparent, #3B82F6 10%, #8B5CF6 50%, #10B981 90%, transparent)' }} />

        <div className="flex flex-col gap-8 relative z-10">
          {outcomes.map((outcome, index) => {
            const isEven = index % 2 === 0
            const { color } = outcome

            return (
              <motion.div
                key={outcome.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-6 md:gap-0"
              >
                {/* Left card — even numbered outcomes */}
                <div className="hidden md:flex flex-1 justify-end pr-6">
                  {isEven && <OutcomeCard {...outcome} />}
                </div>

                {/* Center circle — on the line */}
                <div className="relative z-10 flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white"
                  style={{ background: `linear-gradient(135deg, ${color}, ${color}99)`, boxShadow: `0 0 18px ${color}50`, fontFamily: "'Space Grotesk', sans-serif", minWidth: 36 }}>
                  {index + 1}
                </div>

                {/* Right card — odd numbered outcomes */}
                <div className="hidden md:flex flex-1 justify-start pl-6">
                  {!isEven && <OutcomeCard {...outcome} />}
                </div>

                {/* Mobile: show all cards in single column */}
                <div className="flex-1 md:hidden">
                  <OutcomeCard {...outcome} />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
