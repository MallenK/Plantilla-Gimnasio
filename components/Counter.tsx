import React, { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  duration?: number;
  label: string;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2000, label, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <div ref={countRef} className="flex flex-col items-center justify-center p-6 border border-neon-surface bg-neon-dark/50 backdrop-blur hover:border-neon-purple transition-colors duration-300 group">
      <div className="text-4xl md:text-6xl font-display font-black text-white group-hover:text-neon-green transition-colors shadow-neon-glow">
        {count}{suffix}
      </div>
      <div className="mt-2 text-sm md:text-base font-mono uppercase tracking-widest text-gray-400">
        {label}
      </div>
    </div>
  );
};

export default Counter;