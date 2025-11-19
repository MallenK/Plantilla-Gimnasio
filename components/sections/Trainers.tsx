import React from 'react';
import { TRAINERS } from '../../constants';
import SectionTitle from '../SectionTitle';

const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 bg-neon-surface relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="Elite Squad" subtitle="Guided by the best" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TRAINERS.map((trainer) => (
            <div key={trainer.id} className="group relative h-[450px] overflow-hidden cursor-pointer border border-transparent hover:border-neon-purple transition-all duration-300">
              {/* Image */}
              <div className="absolute inset-0">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white font-display font-bold text-2xl uppercase italic leading-none mb-1">
                  {trainer.name.split(' ').map((n, i) => (
                    <span key={i} className="block">{n}</span>
                  ))}
                </h3>
                <p className="text-neon-orange font-mono text-xs uppercase tracking-wider mb-3">
                  {trainer.specialty}
                </p>
                
                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                   <p className="text-gray-300 text-sm leading-snug border-t border-gray-700 pt-3 mt-2">
                     {trainer.bio}
                   </p>
                </div>
              </div>

              {/* Neon Accent Line */}
              <div className="absolute top-0 right-0 w-1 h-0 bg-neon-green group-hover:h-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;