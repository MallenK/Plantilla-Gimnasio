import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col lg:flex-row relative overflow-hidden">
      
      {/* Left Content - Text */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-24 lg:pt-0 relative z-10 bg-neon-darker">
        <div className="absolute top-0 left-0 w-full h-full bg-cyber-grid opacity-10 pointer-events-none"></div>
        
        <div className="inline-block mb-4 border border-neon-green/50 px-4 py-1 rounded-full w-fit bg-neon-green/10">
           <span className="text-neon-green font-mono text-xs tracking-widest uppercase animate-pulse">System Online • 2024</span>
        </div>

        <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl uppercase leading-[0.9] italic text-white mb-6">
          Forge <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-orange to-neon-purple">Your</span> <br/>
          Legacy
        </h1>

        <p className="font-sans text-gray-400 text-lg md:text-xl max-w-md mb-10 leading-relaxed border-l-4 border-neon-surface pl-6">
          Stop exercising. Start training. Enter a facility designed for the obsessed. Premium equipment, elite coaching, cyberpunk aesthetics.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#contact" className="group relative px-8 py-4 bg-neon-orange text-black font-bold uppercase tracking-wider skew-x-[-10deg] hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2">
            <span className="skew-x-[10deg]">Join The Cult</span>
            <ArrowRight className="skew-x-[10deg] w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#schedule" className="group px-8 py-4 border border-white text-white font-bold uppercase tracking-wider skew-x-[-10deg] hover:bg-white/10 transition-colors duration-300 flex items-center justify-center">
            <span className="skew-x-[10deg]">View Schedule</span>
          </a>
        </div>
      </div>

      {/* Right Content - Visual */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative">
        <div className="absolute inset-0 bg-neon-purple/20 mix-blend-overlay z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neon-darker via-transparent to-transparent z-20 lg:bg-gradient-to-l"></div>
        
        {/* Placeholder for video or animated image */}
        <img 
          src="https://picsum.photos/id/736/1200/1200" 
          alt="Athlete training" 
          className="w-full h-full object-cover filter contrast-125 grayscale-[50%]"
        />
        
        {/* Diagonal Cut Effect (Desktop only) */}
        <div className="hidden lg:block absolute top-0 left-0 w-24 h-full bg-neon-darker transform -skew-x-12 -translate-x-12 z-20"></div>
      </div>
    </section>
  );
};

export default Hero;