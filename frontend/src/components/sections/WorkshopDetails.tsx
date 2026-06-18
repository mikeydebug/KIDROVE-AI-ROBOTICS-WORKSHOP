import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, fadeInRight } from '../../lib/animations';

const details = [
  { icon: '👶', title: 'Age Group', value: '8 – 14 Years' },
  { icon: '🗓️', title: 'Duration', value: '4 Weeks' },
  { icon: '💻', title: 'Mode', value: '100% Online' },
  { icon: '💰', title: 'Fee', value: '₹2,999 Only' },
  { icon: '📅', title: 'Start Date', value: '15 July 2026' },
  { icon: '🎓', title: 'Certificate', value: 'Yes, Certified' },
];

const schedule = [
  { week: 'Week 1', title: 'Introduction to AI Concepts', desc: 'Learn the basics of how AI models think and process data.' },
  { week: 'Week 2', title: 'Robotics Fundamentals', desc: 'Understand sensors, actuators, and basic block coding.' },
  { week: 'Week 3', title: 'Building Your First Bot', desc: 'Simulate and program a virtual robot to navigate a maze.' },
  { week: 'Week 4', title: 'Final Project Showcase', desc: 'Present your very own AI/Robotics project to mentors.' },
];

export default function WorkshopDetails() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0B0F1E]">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="section-badge">
            <span>📋</span> DETAILS
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            Workshop at a <span className="text-gradient-blue">Glance</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Grid Details */}
          <motion.div 
            className="grid grid-cols-2 gap-4 md:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {details.map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="workshop-card gradient-border p-6 flex flex-col gap-3"
              >
                <div className="text-3xl">{item.icon}</div>
                <div>
                  <div className="text-[#64748B] text-sm font-medium uppercase tracking-wider">{item.title}</div>
                  <div className="text-white font-semibold text-lg mt-1">{item.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right Column: Timeline */}
          <motion.div 
            className="relative"
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Workshop Schedule</h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-purple-500 before:to-transparent">
              {schedule.map((item, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  {/* Timeline dot */}
                  <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-[#0B0F1E] bg-blue-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(59,130,246,0.5)] absolute left-0 md:left-1/2 -translate-x-1/2" />
                  
                  {/* Content Card */}
                  <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 p-5 rounded-xl bg-[#1A2235] border border-white/5 shadow-xl transition-all hover:border-blue-500/50 hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-blue-400 text-sm">{item.week}</div>
                    </div>
                    <div className="text-white font-bold text-lg mb-2">{item.title}</div>
                    <div className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
