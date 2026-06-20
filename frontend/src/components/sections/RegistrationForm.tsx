import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { submitEnquiry } from '../../lib/api';

export default function RegistrationForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', age: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2 || !/^[a-zA-Z\s]+$/.test(formData.name)) {
      newErrors.name = 'Please enter a valid name (letters only)';
    }
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone || !/^(\+91)?[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }
    if (!formData.age) {
      newErrors.age = 'Please select an age';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus('idle');
    try {
      const res = await submitEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        age: parseInt(formData.age, 10)
      });
      
      if (res.success) {
        setStatus('success');
        setMessage(res.message);
      } else {
        setStatus('error');
        setMessage(res.message);
      }
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container relative z-10 max-w-6xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="section-badge bg-white/5 border-white/10 text-white mb-4">
          <span>📝</span> REGISTER
        </div>
        <h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-4 text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}
        >
          Reserve Your{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #FFB347)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Spot
          </span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Side: Marketing Copy */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Join 500+ Kids Already Enrolled
            </h3>
            <ul className="space-y-4">
              {['100% Money-back guarantee (7 days)', 'Live sessions + recordings', 'Industry-certified certificate', 'WhatsApp mentor support'].map((benefit, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 text-lg text-slate-300 font-medium"
                >
                  <span className="text-xl">✅</span> {benefit}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden mt-2 border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80" 
              alt="Technology and coding" 
              className="w-full h-48 object-cover opacity-80 mix-blend-lighten"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F1E] to-transparent"></div>
            
            <div className="absolute bottom-4 left-4 flex items-center gap-3 py-2 px-4 rounded-xl backdrop-blur-md" style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <motion.div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ background: '#EF4444', boxShadow: '0 0 10px #EF4444' }}
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <p className="text-sm font-bold tracking-wide" style={{ color: '#FCA5A5' }}>
                ONLY 23 SEATS LEFT!
              </p>
            </div>
          </motion.div>

          <div className="bg-[#1A2235]/80 border border-blue-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-bl-xl shadow-lg">50% OFF</div>
            <div className="text-slate-400 text-lg font-medium mb-1">Total Fee</div>
            <div className="flex items-end gap-3">
              <div className="text-4xl font-bold text-white">₹2,999</div>
              <div className="text-xl text-slate-500 line-through mb-1">₹5,999</div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card animated-gradient-border p-8 shadow-2xl"
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="rounded-2xl p-8 text-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.1))',
                  border: '1px solid rgba(16,185,129,0.3)',
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.3, 1] }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-5xl mb-4 block"
                >
                  🎉
                </motion.div>
                <p className="text-2xl font-bold mb-2" style={{ color: '#10B981', fontFamily: "'Space Grotesk', sans-serif" }}>
                  You're In!
                </p>
                <p className="text-base" style={{ color: '#94A3B8' }}>
                  {message}
                </p>
                <p className="text-sm mt-3" style={{ color: '#64748B' }}>
                  Check your email for confirmation. Workshop starts 15 July 2026 🚀
                </p>
                <Button onClick={() => { setStatus('idle'); setFormData({name:'', email:'', phone:'', age:''}); }} className="mt-6 bg-[#10B981] hover:bg-[#059669] text-white">Register Another</Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {status === 'error' && (
                  <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl flex items-center justify-between">
                    <span>{message}</span>
                    <button type="button" onClick={() => setStatus('idle')} className="text-red-400 hover:text-white cursor-pointer">✕</button>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Student's Full Name *</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g., Arjun Sharma" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="bg-[#141929] border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500 h-12 text-lg"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-sm mt-1">{errors.name}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Parent's Email *</Label>
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="parent@email.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="bg-[#141929] border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500 h-12 text-lg"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-sm mt-1">{errors.email}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Phone Number *</Label>
                    <Input 
                      id="phone" 
                      type="tel"
                      placeholder="+91 98765 43210" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-[#141929] border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-blue-500 h-12 text-lg"
                    />
                    <AnimatePresence>
                      {errors.phone && (
                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-sm mt-1">{errors.phone}</motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Student's Age *</Label>
                    <select
                      id="age"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      className="flex w-full rounded-md border border-white/10 bg-[#141929] px-3 py-2 text-lg text-white ring-offset-background placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 h-12 appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select age</option>
                      {[8, 9, 10, 11, 12, 13, 14].map(age => (
                        <option key={age} value={age}>{age} Years</option>
                      ))}
                    </select>
                    <AnimatePresence>
                      {errors.age && (
                        <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="text-red-400 text-sm mt-1">{errors.age}</motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full text-white text-lg h-14 mt-4 font-bold rounded-xl flex items-center justify-center cursor-pointer disabled:opacity-70"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B35, #FF8C5A)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    letterSpacing: '0.04em',
                    boxShadow: '0 4px 20px rgba(255,107,53,0.3)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="spinner"></span> Processing...
                    </span>
                  ) : (
                    "ENROLL NOW FOR ₹2,999 →"
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
