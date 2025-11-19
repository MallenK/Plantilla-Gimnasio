import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X } from 'lucide-react';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-16 bg-neon-darker/90 backdrop-blur-md border-b border-neon-surface z-50 flex items-center justify-between px-6">
        <div className="font-display font-bold text-xl tracking-wider text-neon-orange">
          NEON<span className="text-white">PULSE</span>
        </div>
        <button onClick={toggleMenu} className="text-white hover:text-neon-orange transition-colors">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed top-0 left-0 h-full z-50 bg-neon-dark border-r border-neon-surface transition-transform duration-300 ease-out
          w-64 lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="h-full flex flex-col justify-between p-8">
          {/* Logo Desktop */}
          <div className="hidden lg:block mb-12">
            <h1 className="font-display font-black text-3xl tracking-tighter leading-none">
              <span className="text-neon-orange block">NEON</span>
              <span className="text-white block">PULSE</span>
            </h1>
            <div className="h-1 w-12 bg-neon-purple mt-2"></div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 flex flex-col gap-2 mt-16 lg:mt-0">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-white hover:bg-neon-surface transition-all duration-200 skew-x-[-5deg] hover:translate-x-2 border-l-2 border-transparent hover:border-neon-orange"
              >
                <span className="group-hover:text-neon-orange transition-colors">{item.icon}</span>
                <span className="font-display font-bold tracking-wide uppercase text-lg">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Social / Footer Info */}
          <div className="text-xs text-gray-500 font-mono">
            <p>&copy; 2024 NEON PULSE</p>
            <p>EST. 2088</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;