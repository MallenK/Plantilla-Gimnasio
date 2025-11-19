import React from 'react';
import { PRICING_PLANS } from '../../constants';
import SectionTitle from '../SectionTitle';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-neon-surface">
      <div className="container mx-auto px-6">
        <SectionTitle title="Invest In Yourself" subtitle="Membership Tiers" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`
                relative p-8 flex flex-col transition-all duration-300 hover:-translate-y-4
                ${plan.recommended 
                  ? 'bg-neon-dark border-2 border-neon-purple shadow-[0_0_30px_rgba(176,38,255,0.2)] scale-105 z-10' 
                  : 'bg-neon-dark/50 border border-gray-700 hover:border-gray-500'}
              `}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-neon-purple text-white text-xs font-bold uppercase tracking-widest px-4 py-1 shadow-lg">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-mono text-gray-400 uppercase tracking-widest mb-4">{plan.name}</h3>
              <div className="flex items-baseline mb-8">
                <span className="text-5xl font-display font-black text-white">{plan.price}</span>
                <span className="text-gray-500 ml-2">{plan.period}</span>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="text-neon-green w-5 h-5 shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`
                w-full py-4 font-bold uppercase tracking-wider transition-colors clip-diagonal
                ${plan.recommended 
                  ? 'bg-neon-purple text-white hover:bg-white hover:text-black' 
                  : 'bg-transparent border border-gray-600 text-white hover:bg-white hover:text-black hover:border-white'}
              `}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;