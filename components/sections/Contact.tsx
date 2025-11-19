import React, { useState } from 'react';
import SectionTitle from '../SectionTitle';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    goal: '',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', goal: '', message: '' });
      
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-neon-darker relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="w-full lg:w-1/2">
             <SectionTitle title="Initiate Protocol" subtitle="Contact Us" />
             <p className="text-gray-400 mb-12 text-lg">
               Ready to transform? Stop waiting. Visit our facility or send a transmission to start your membership process.
             </p>

             <div className="grid gap-8">
               <div className="flex items-start gap-4">
                 <div className="p-3 bg-neon-surface text-neon-orange rounded-sm">
                   <MapPin />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase mb-1">Headquarters</h4>
                   <p className="text-gray-400">1092 Cyber District, Sector 7<br/>Neo Tokyo, NT 90210</p>
                 </div>
               </div>
               
               <div className="flex items-start gap-4">
                 <div className="p-3 bg-neon-surface text-neon-green rounded-sm">
                   <Phone />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase mb-1">Secure Line</h4>
                   <p className="text-gray-400">+1 (555) 019-2834</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="p-3 bg-neon-surface text-neon-purple rounded-sm">
                   <Clock />
                 </div>
                 <div>
                   <h4 className="text-white font-bold uppercase mb-1">Operations</h4>
                   <p className="text-gray-400">Mon-Fri: 05:00 - 23:00<br/>Sat-Sun: 07:00 - 21:00</p>
                 </div>
               </div>
             </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-1/2 bg-neon-surface p-8 lg:p-12 border border-gray-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-orange via-neon-purple to-neon-green"></div>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase text-gray-500 mb-2">Identity</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-neon-dark border border-gray-700 p-4 text-white focus:border-neon-orange focus:outline-none transition-colors placeholder-gray-700"
                    placeholder="FULL NAME"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase text-gray-500 mb-2">Comms</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-neon-dark border border-gray-700 p-4 text-white focus:border-neon-orange focus:outline-none transition-colors placeholder-gray-700"
                    placeholder="EMAIL ADDRESS"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="goal" className="block text-xs font-mono uppercase text-gray-500 mb-2">Objective</label>
                <select 
                  id="goal" 
                  name="goal" 
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full bg-neon-dark border border-gray-700 p-4 text-white focus:border-neon-orange focus:outline-none transition-colors"
                >
                  <option value="" disabled>Select your main goal</option>
                  <option value="hypertrophy">Hypertrophy (Build Muscle)</option>
                  <option value="endurance">Endurance (Cardio/HIIT)</option>
                  <option value="mobility">Mobility (Yoga/Flexibility)</option>
                  <option value="general">General Fitness</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase text-gray-500 mb-2">Intel</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-neon-dark border border-gray-700 p-4 text-white focus:border-neon-orange focus:outline-none transition-colors placeholder-gray-700"
                  placeholder="ADDITIONAL DETAILS..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'submitting' || status === 'success'}
                className={`
                  w-full py-4 font-bold uppercase tracking-widest skew-x-[-5deg] transition-all duration-300
                  ${status === 'success' ? 'bg-neon-green text-black' : 'bg-white text-black hover:bg-neon-orange'}
                `}
              >
                {status === 'submitting' ? 'TRANSMITTING...' : status === 'success' ? 'TRANSMISSION RECEIVED' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;