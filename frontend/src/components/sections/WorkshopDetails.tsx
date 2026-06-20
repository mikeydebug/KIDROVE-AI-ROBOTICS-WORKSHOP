import { motion } from 'framer-motion'
import { Calendar, Clock, Monitor, IndianRupee, Users, Award } from 'lucide-react'
import { staggerContainer, fadeInUp } from '../../lib/animations'

const details = [
  { Icon: Users,        color: '#3B82F6', bg: 'rgba(59,130,246,0.12)',  label: 'AGE GROUP',  value: '8 – 14 Years'  },
  { Icon: Clock,        color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)',  label: 'DURATION',   value: '4 Weeks'        },
  { Icon: Monitor,      color: '#10B981', bg: 'rgba(16,185,129,0.12)',  label: 'MODE',       value: '100% Online'    },
  { Icon: IndianRupee,  color: '#FF6B35', bg: 'rgba(255,107,53,0.12)',  label: 'FEE',        value: '₹2,999 Only'   },
  { Icon: Calendar,     color: '#F59E0B', bg: 'rgba(245,158,11,0.12)',  label: 'START DATE', value: '15 July 2026'   },
  { Icon: Award,        color: '#EC4899', bg: 'rgba(236,72,153,0.12)',  label: 'CERTIFICATE',value: 'Yes, Certified' },
]

const weeks = [
  { week: 'Week 1', title: 'Introduction to AI Concepts', desc: 'Learn the basics of how AI models think and process data.', color: '#3B82F6' },
  { week: 'Week 2', title: 'Robotics Fundamentals', desc: 'Understand sensors, actuators, and basic block coding.', color: '#8B5CF6' },
  { week: 'Week 3', title: 'Building Your First Bot', desc: 'Simulate and program a virtual robot to navigate a maze.', color: '#FF6B35' },
  { week: 'Week 4', title: 'Final Project Showcase', desc: 'Present your very own AI/Robotics project to mentors.', color: '#10B981' },
]

export default function WorkshopDetails() {
  return (
    <div className="section-container relative z-10 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-badge mb-4">
          <span>📅</span> DETAILS
        </motion.div>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-4 py-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}
        >
          Workshop at a{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Glance
          </span>
        </motion.h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
        {/* Left Column: Grid Details */}
        <motion.div
          className="grid grid-cols-2 gap-6 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {details.map(({ Icon, color, bg, label, value }) => (
            <motion.div key={label} variants={fadeInUp} whileHover={{ y: -5, scale: 1.02 }}
              className="p-5 rounded-xl cursor-default transition-all duration-300"
              style={{ background: 'rgba(30,41,59,0.6)', border: `1px solid ${color}30`, backdropFilter: 'blur(12px)' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: bg }}>
                <Icon size={22} color={color} strokeWidth={1.8} />
              </div>
              <p className="text-xs font-semibold tracking-widest mb-1" style={{ color: '#475569' }}>{label}</p>
              <p className="text-xl font-bold" style={{ color: '#F8FAFC', fontFamily: "'Space Grotesk', sans-serif" }}>{value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Right Column: Timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h3 variants={fadeInUp} className="text-2xl font-bold text-white mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Workshop Schedule
          </motion.h3>

          <div className="relative">
            {/* Vertical connecting line */}
            <div className="absolute left-4 top-6 bottom-6 w-0.5 z-0"
              style={{ background: 'linear-gradient(to bottom, #3B82F6, #8B5CF6, #FF6B35, #10B981)' }} />

            {/* Week items */}
            <div className="flex flex-col gap-10">
              {weeks.map((week, i) => (
                <motion.div
                  key={week.week}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 items-start relative" style={{ zIndex: 1 }}
                >
                  {/* Dot — sits ON the line */}
                  <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white mt-2"
                    style={{ background: week.color, boxShadow: `0 0 14px ${week.color}70`, minWidth: 32 }}>
                    {i + 1}
                  </div>
                  {/* Content card */}
                  <div className="flex-1 rounded-xl p-4 mb-4"
                    style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p className="text-xs font-semibold mb-1" style={{ color: week.color, textTransform: 'uppercase' }}>{week.week}</p>
                    <p className="font-bold text-xl" style={{ color: '#F8FAFC', fontFamily: "'Space Grotesk', sans-serif" }}>{week.title}</p>
                    <p className="text-sm mt-1 leading-relaxed" style={{ color: '#64748B' }}>{week.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
