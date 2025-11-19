import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/sections/Hero';
import Trainers from './components/sections/Trainers';
import Schedule from './components/sections/Schedule';
import Pricing from './components/sections/Pricing';
import Contact from './components/sections/Contact';
import Testimonials from './components/sections/Testimonials';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-neon-darker text-white selection:bg-neon-orange selection:text-black">
      {/* Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 w-full overflow-x-hidden">
        
        <Hero />
        
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 bg-neon-dark border-y border-neon-surface">
          <Counter end={1200} label="Active Members" suffix="+" />
          <Counter end={45} label="Weekly Classes" />
          <Counter end={15} label="Elite Trainers" />
          <Counter end={24} label="Access" suffix="/7" />
        </div>

        <div className="relative">
          {/* Diagonal Separator */}
          <div className="absolute top-0 left-0 w-full h-24 bg-neon-darker -skew-y-2 origin-top-left z-0 transform -translate-y-1/2 hidden lg:block"></div>

          <div className="relative z-10 bg-neon-surface">
             {/* About Section Placeholder styled within Layout for simplicity */}
             <section id="about" className="py-20 container mx-auto px-6 text-center max-w-4xl">
                <h2 className="text-neon-orange font-mono text-sm tracking-[0.5em] uppercase mb-4">The Philosophy</h2>
                <p className="text-2xl md:text-4xl font-display font-bold uppercase leading-tight">
                  We don't just build bodies. We engineer <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-green">machines</span>.
                </p>
             </section>
          </div>
        </div>

        <Trainers />
        <Schedule />
        <Pricing />
        <Testimonials />
        <Contact />

        {/* Footer */}
        <footer className="bg-black py-12 border-t border-neon-surface">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-display font-black text-2xl tracking-tighter">
              NEON<span className="text-neon-orange">PULSE</span>
            </div>
            <div className="flex gap-6 text-gray-500 text-sm font-mono">
               <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
               <a href="#" className="hover:text-white transition-colors">TIKTOK</a>
               <a href="#" className="hover:text-white transition-colors">FACEBOOK</a>
            </div>
            <div className="text-gray-600 text-xs">
              © 2024 NEON PULSE GYM. ALL RIGHTS RESERVED.
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;