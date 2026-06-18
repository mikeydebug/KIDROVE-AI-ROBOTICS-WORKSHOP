import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { fadeInLeft, fadeInRight } from '../../lib/animations';

const outcomes = [
  { icon: '🤖', text: 'Build real robots and program them using block-based and Python coding' },
  { icon: '🧠', text: 'Understand how AI models think and make decisions' },
  { icon: '🌐', text: 'Explore real-world applications of AI in healthcare, agriculture & more' },
  { icon: '💡', text: 'Design and prototype your own mini AI project from scratch' },
  { icon: '🔧', text: 'Develop problem-solving and computational thinking skills' },
  { icon: '🎤', text: 'Present your project to peers and gain confidence in tech communication' },
  { icon: '📜', text: 'Earn a certified completion certificate recognized by industry mentors' },
];

export default function LearningOutcomes() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#111827]">
      <div className="section-container">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="section-badge bg-blue-500/5">
            <span>🧠</span> OUTCOMES
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            What You'll <span className="text-gradient-blue">Learn</span>
          </h2>
        </div>

        {/* Zigzag Layout */}
        <div className="flex flex-col gap-8 md:gap-12 relative max-w-4xl mx-auto">
          {/* Central subtle line for visual connection on desktop */}
          <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/20 to-transparent -translate-x-1/2" />
          
          {outcomes.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                variants={isEven ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 w-full ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Space filler for zigzag */}
                <div className="hidden md:block md:w-1/2" />
                
                {/* Content Card */}
                <div className="w-full md:w-1/2 relative">
                  {/* Connector dot for desktop */}
                  <div className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)] z-10 ${
                    isEven ? '-left-[calc(3rem+2px)]' : '-right-[calc(3rem+2px)]'
                  }`} />
                  
                  <div className="bg-[#1A2235] border border-white/5 rounded-2xl p-6 shadow-xl hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/10 transition-colors duration-500" />
                    
                    <div className="flex items-start gap-4">
                      {/* Number Badge */}
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-lg shadow-lg relative z-10">
                        {index + 1}
                      </div>
                      
                      <div>
                        <div className="text-3xl mb-2">{item.icon}</div>
                        <p className="text-white font-medium text-lg leading-snug">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-24 text-center bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/10 rounded-2xl p-10 max-w-3xl mx-auto backdrop-blur-sm"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Ready to start your AI journey?
          </h3>
          <Button size="lg" className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] hover:scale-105 transition-transform text-white border-0 text-lg px-8 h-14" asChild>
            <a href="#register">Enroll Now →</a>
          </Button>
        </motion.div>

      </div>
    </section>
  );
}
