import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { TextReveal } from './ui/cascade-text';

const navLinks = [
  { label: 'WORKSHOP', href: '#details' },
  { label: 'OUTCOMES', href: '#outcomes' },
  { label: 'FAQ', href: '#faq' },
  { label: 'REGISTER', href: '#register' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(11,15,30,0.92)' : 'rgba(11,15,30,0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="section-container flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-2xl font-display font-bold text-white z-50 relative" style={{ textDecoration: 'none' }}>
          <span className="text-gradient-blue">KIDROVE</span>
          <span className="text-2xl">🤖</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} style={{ textDecoration: 'none' }}>
              <TextReveal
                text={label}
                as="span"
                fontSize="0.78rem"
                color="#94A3B8"
                hoverColor="#3B82F6"
                staggerDelay={18}
                duration={200}
                style={{ padding: '0.3em 0.6em', letterSpacing: '0.08em' }}
              />
            </a>
          ))}
          <motion.a
            href="#register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 px-5 py-2 rounded-lg font-bold text-white text-sm"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FFB347)',
              textDecoration: 'none',
              boxShadow: '0 4px 15px rgba(255,107,53,0.3)',
            }}
          >
            Enroll Now →
          </motion.a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white z-50 relative p-2 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: 'transparent', border: 'none' }}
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
              className="absolute top-20 left-0 right-0 border-b border-white/10 shadow-xl p-6 flex flex-col gap-6 md:hidden z-40"
              style={{ background: '#141929' }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-lg font-medium transition-colors"
                  style={{ color: '#94A3B8', textDecoration: 'none' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#register"
                className="mt-2 py-3 rounded-lg font-bold text-white text-center"
                style={{
                  background: 'linear-gradient(135deg, #FF6B35, #FFB347)',
                  textDecoration: 'none',
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Enroll Now →
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
