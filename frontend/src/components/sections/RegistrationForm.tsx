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
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#111827] via-[#0B0F1E] to-[#1a0a2e]">
      <div className="section-container max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="section-badge bg-white/5 border-white/10 text-white">
            <span>📝</span> REGISTER
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4">
            Reserve Your <span className="text-gradient-orange">Spot</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Side: Marketing Copy */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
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

            <div className="bg-[#1A2235]/50 border border-white/10 rounded-2xl p-6 flex items-center justify-between shadow-xl">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-red-400 font-bold tracking-wider uppercase text-sm">Only 23 seats left!</span>
              </div>
            </div>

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
              className="bg-[#1E293B] border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
              {status === 'success' ? (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12 flex flex-col items-center gap-6"
                >
                  <div className="text-6xl">🎉</div>
                  <h3 className="text-2xl font-bold text-white text-gradient-blue">Registration Successful!</h3>
                  <p className="text-slate-300 text-lg">{message}</p>
                  <Button onClick={() => { setStatus('idle'); setFormData({name:'', email:'', phone:'', age:''}); }} className="mt-4 bg-white/10 hover:bg-white/20 text-white">Register Another</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {status === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl flex items-center justify-between">
                      <span>{message}</span>
                      <button type="button" onClick={() => setStatus('idle')} className="text-red-400 hover:text-white">✕</button>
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

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#FF6B35] to-[#FFB347] hover:scale-[1.02] transition-transform text-white border-0 text-lg h-14 mt-4 font-bold tracking-wide"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="spinner"></span> Processing...
                      </span>
                    ) : (
                      "ENROLL NOW FOR ₹2,999 →"
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
