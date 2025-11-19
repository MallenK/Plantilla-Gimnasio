import React, { useState } from 'react';
import { SCHEDULE_DATA, DAYS, CLASS_TYPES } from '../../constants';
import SectionTitle from '../SectionTitle';
import { DayOfWeek, ClassType } from '../../types';

const Schedule: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek | 'All'>('Monday');
  const [selectedType, setSelectedType] = useState<ClassType | 'All'>('All');

  const filteredSchedule = SCHEDULE_DATA.filter(session => {
    const dayMatch = selectedDay === 'All' || session.day === selectedDay;
    const typeMatch = selectedType === 'All' || session.type === selectedType;
    return dayMatch && typeMatch;
  });

  // Sort by time (basic string sort for now, ideally convert to Date)
  filteredSchedule.sort((a, b) => a.time.localeCompare(b.time));

  return (
    <section id="schedule" className="py-24 bg-neon-darker relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute -right-32 top-1/3 w-96 h-96 bg-neon-orange/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle title="Battle Plan" subtitle="Reserve your spot" align="right" />

        {/* Filters */}
        <div className="flex flex-col gap-8 mb-12">
          
          {/* Day Filter */}
          <div className="flex flex-wrap justify-center lg:justify-end gap-2">
            {['All', ...DAYS].map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day as any)}
                className={`
                  px-4 py-2 text-sm font-bold uppercase tracking-wider skew-x-[-10deg] transition-all duration-300
                  ${selectedDay === day 
                    ? 'bg-neon-orange text-black shadow-[0_0_15px_#ff6b3580]' 
                    : 'bg-transparent text-gray-500 border border-gray-700 hover:border-gray-500 hover:text-white'}
                `}
              >
                <span className="skew-x-[10deg] block">{day}</span>
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap justify-center lg:justify-end gap-4">
            <span className="text-gray-500 uppercase text-sm tracking-widest self-center hidden md:block">Filter By:</span>
            {CLASS_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`
                  text-sm font-mono uppercase tracking-widest hover:text-neon-purple transition-colors
                  ${selectedType === type ? 'text-neon-purple underline decoration-2 underline-offset-4' : 'text-gray-400'}
                `}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Table/List */}
        <div className="w-full max-w-5xl ml-auto">
          {filteredSchedule.length > 0 ? (
            <div className="grid gap-4">
              {filteredSchedule.map((session) => (
                <div 
                  key={session.id} 
                  className="group flex flex-col md:flex-row items-center justify-between bg-neon-surface p-6 border-l-4 border-transparent hover:border-neon-green transition-all hover:translate-x-2"
                >
                  <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                    <div className="bg-neon-dark p-3 w-24 text-center border border-gray-700 group-hover:border-neon-green transition-colors">
                      <span className="block text-white font-bold">{session.time}</span>
                      <span className="block text-xs text-gray-500">{session.duration} min</span>
                    </div>
                    <div className="text-center md:text-left">
                      <h4 className="text-xl font-display font-bold text-white uppercase italic">{session.title}</h4>
                      <p className="text-sm text-neon-orange font-mono uppercase">{session.instructor}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mt-4 md:mt-0 w-full md:w-auto justify-between md:justify-end">
                     <span className="text-xs font-bold bg-gray-800 text-gray-300 px-3 py-1 rounded uppercase tracking-widest">
                        {session.type}
                     </span>
                     <button className="px-6 py-2 border border-white text-white font-bold text-sm uppercase hover:bg-white hover:text-black transition-colors">
                        Join
                     </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 border border-dashed border-gray-800 text-gray-500 font-mono uppercase">
              No classes scheduled for these filters.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Schedule;