import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center' | 'right';
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'left' }) => {
  const alignClass = align === 'center' ? 'items-center text-center' : align === 'right' ? 'items-end text-right' : 'items-start text-left';
  
  return (
    <div className={`flex flex-col mb-16 ${alignClass} relative`}>
      <h3 className="font-mono text-neon-orange text-sm md:text-base tracking-[0.3em] uppercase mb-2 pl-1">
        {subtitle}
      </h3>
      <h2 className="font-display font-black text-4xl md:text-6xl lg:text-7xl uppercase italic tracking-tighter text-white relative z-10">
        {title}
      </h2>
      <div className="w-24 h-2 bg-neon-purple mt-4 skew-x-[-20deg]"></div>
      
      {/* Decorative background element */}
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-neon-purple/10 blur-3xl rounded-full z-0"></div>
    </div>
  );
};

export default SectionTitle;