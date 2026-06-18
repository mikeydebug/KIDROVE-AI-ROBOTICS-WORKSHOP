export default function Footer() {
  return (
    <footer className="bg-[#0B0F1E] border-t border-white/5 py-12">
      <div className="section-container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-display font-bold text-white mb-4">
              <span className="text-gradient-blue">KIDROVE</span>
              <span className="text-2xl">🤖</span>
            </div>
            <p className="text-[#94A3B8] max-w-sm">
              Empowering the next generation of innovators through hands-on AI and Robotics education.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><a href="#details" className="hover:text-blue-400 transition-colors">Workshop Details</a></li>
              <li><a href="#outcomes" className="hover:text-blue-400 transition-colors">Learning Outcomes</a></li>
              <li><a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              <li><a href="#register" className="hover:text-blue-400 transition-colors">Enroll Now</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Connect</h4>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><a href="https://github.com/mikeydebug" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#64748B]">
          <p>© 2026 Kidrove. Built with ❤️ for curious minds.</p>
          <p>Made by: <span className="text-white font-medium">Mayank Soni</span> | <a href="mailto:cs24b1031@iiitr.ac.in" className="hover:text-blue-400 transition-colors">cs24b1031@iiitr.ac.in</a></p>
        </div>
      </div>
    </footer>
  );
}
