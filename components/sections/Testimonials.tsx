import React from 'react';
import { TESTIMONIALS } from '../../constants';
import SectionTitle from '../SectionTitle';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-neon-dark relative">
       <div className="container mx-auto px-6">
        <SectionTitle title="Success Stories" subtitle="Real Results" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-neon-surface/50 p-8 border-t-2 border-neon-purple relative">
               <Quote className="absolute top-4 right-4 text-neon-purple/20 w-12 h-12" />
               <p className="text-gray-300 italic mb-6 relative z-10">"{testimonial.comment}"</p>
               <div className="flex items-center gap-4">
                 <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-neon-orange grayscale" />
                 <div>
                   <h4 className="text-white font-bold font-display tracking-wide">{testimonial.name}</h4>
                   <p className="text-xs text-gray-500 uppercase">{testimonial.role}</p>
                 </div>
               </div>
            </div>
          ))}
        </div>
       </div>
    </section>
  );
};

export default Testimonials;