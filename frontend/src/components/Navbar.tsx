import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { TextReveal } from './ui/cascade-text';

const navLinks = [
  { name: 'Workshop', href: '#details' },
  { name: 'Outcomes', href: '#outcomes' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Register', href: '#register' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F1E]/80 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-[#0B0F1E]/80 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="section-container flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-display font-bold text-white z-50 relative">
          <span className="text-gradient-blue">KIDROVE</span>
          <span className="text-2xl">🤖</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <TextReveal
              key={link.name}
              text={link.name}
              as="a"
              href={link.href}
              fontSize="0.85rem"
              color="#94A3B8"
              hoverColor="#3B82F6"
              staggerDelay={15}
              duration={200}
            />
          ))}
          <Button
            asChild
            className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] hover:scale-105 transition-transform text-white border-0"
          >
            <a href="#register">Enroll Now →</a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white z-50 relative p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-20 left-0 right-0 bg-[#141929] border-b border-white/10 shadow-xl p-6 flex flex-col gap-6 md:hidden z-40"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#94A3B8] hover:text-[#3B82F6] text-lg font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button
                asChild
                className="bg-gradient-to-r from-[#FF6B35] to-[#FFB347] text-white w-full mt-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <a href="#register">Enroll Now →</a>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
