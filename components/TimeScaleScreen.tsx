
import React from 'react';
import { GEOLOGICAL_PERIODS } from '../data/geologyData';

const TimeScaleScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="p-4 space-y-10 pb-10 bg-stone-50 animate-fade-in">
      <header className="py-8 text-center max-w-xs mx-auto">
        <h2 className="text-4xl font-bold text-[#3e2723] serif italic">The Atlas of Deep Time</h2>
        <p className="text-stone-500 text-sm mt-3 leading-relaxed font-medium">Tracing Earth's 4.6 billion year narrative through rocks and life.</p>
      </header>

      <div className="relative pb-20">
        {/* Central Vertical Timeline Track */}
        <div className="absolute left-8 top-0 bottom-0 w-1.5 bg-stone-200 rounded-full"></div>

        <div className="space-y-16">
          {GEOLOGICAL_PERIODS.map((item, idx) => (
            <div key={idx} className="relative flex items-start group">
              {/* Event Marker */}
              <div className={`absolute left-[1.65rem] w-8 h-8 rounded-full border-4 border-white shadow-xl z-10 transition-transform group-hover:scale-125 ${
                item.era === 'Cenozoic' ? 'bg-sky-500' : 
                item.era === 'Mesozoic' ? 'bg-emerald-500' : 
                item.era === 'Paleozoic' ? 'bg-amber-500' : 'bg-stone-500'
              }`}></div>

              <div className="ml-20 flex-1 bg-white p-7 rounded-[2.5rem] border border-stone-100 shadow-sm group-hover:shadow-xl transition-all relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
                    item.era === 'Cenozoic' ? 'bg-sky-100 text-sky-700' : 
                    item.era === 'Mesozoic' ? 'bg-emerald-100 text-emerald-700' : 
                    item.era === 'Paleozoic' ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-700'
                  }`}>{item.era}</span>
                  <span className="text-[10px] font-bold text-stone-400 font-mono tracking-tighter">{item.age}</span>
                </div>
                <h3 className="text-xl font-bold text-stone-800 serif italic">{item.period}</h3>
                <div className="mt-4 p-4 bg-stone-50 rounded-2xl">
                   <p className="text-xs text-stone-600 leading-relaxed">
                     <span className="font-black text-stone-400 uppercase text-[9px] block mb-1">Biological/Geological Shift</span>
                     {item.event}
                   </p>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-stone-50 opacity-10 rounded-full translate-x-16 -translate-y-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1a1a1a] text-white p-10 rounded-[3.5rem] text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="text-2xl font-bold mb-4 serif italic">Deep Time Context</h4>
          <p className="text-sm opacity-70 leading-relaxed mb-8">
            Earth's history is so vast that most life events are compressed into the final fraction of time. This infographic maps the journey of atoms from the Hadean hellscape to the modern Holocene.
          </p>
          <div className="flex justify-center items-center gap-2">
             <div className="w-16 h-1 bg-sky-500 rounded-full"></div>
             <div className="w-16 h-1 bg-emerald-500 rounded-full"></div>
             <div className="w-16 h-1 bg-amber-500 rounded-full"></div>
             <div className="w-16 h-1 bg-stone-500 rounded-full"></div>
          </div>
          <p className="text-[9px] uppercase tracking-widest text-stone-500 font-bold mt-4">Standard Stratigraphic Colors</p>
        </div>
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default TimeScaleScreen;
