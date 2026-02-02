
import React from 'react';

const EarthStructureScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="p-4 space-y-6">
      <div className="bg-stone-900 rounded-3xl p-6 text-white text-center">
        <h2 className="text-2xl font-bold mb-2">Earth's Internal Structure</h2>
        <p className="text-stone-400 text-xs">Journey to the center of our world</p>
      </div>

      <div className="relative group cursor-pointer overflow-hidden rounded-3xl border-4 border-emerald-900/10">
        <img src="https://picsum.photos/600/600?earth,core" className="w-full aspect-square object-cover transition-transform group-hover:scale-105" alt="Earth Diagram" />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-8 text-center">
          <p className="text-white text-sm font-medium leading-relaxed bg-black/40 p-4 rounded-2xl backdrop-blur-sm">
            Imagine Earth as a giant peach: The skin is the Crust, the flesh is the Mantle, and the pit is the Core.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <LayerDetail 
          name="Crust" 
          depth="0 - 70 km" 
          comp="Silicates & Alumino-silicates" 
          desc="The outermost solid shell. Divided into Continental Crust (granitic) and Oceanic Crust (basaltic)."
          color="bg-emerald-600"
        />
        <LayerDetail 
          name="Mantle" 
          depth="70 - 2,890 km" 
          comp="Silicate rocks rich in Iron/Magnesium" 
          desc="Makes up 84% of Earth's volume. Includes the Asthenosphere (plastic-like layer where plates move)."
          color="bg-orange-600"
        />
        <LayerDetail 
          name="Outer Core" 
          depth="2,890 - 5,150 km" 
          comp="Liquid Iron & Nickel" 
          desc="The source of Earth's magnetic field (Geodynamo). High heat keeps it liquid."
          color="bg-yellow-600"
        />
        <LayerDetail 
          name="Inner Core" 
          depth="5,150 - 6,370 km" 
          comp="Solid Iron & Nickel" 
          desc="Extremely hot (~5,400°C), but solid due to immense pressure from everything above."
          color="bg-red-700"
        />
      </div>

      <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl">
         <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
            Exam Tip: Discontinuities
         </h4>
         <ul className="text-sm text-blue-800 space-y-2">
           <li><strong>Mohorovičić (Moho):</strong> Boundary between Crust and Mantle.</li>
           <li><strong>Gutenberg:</strong> Boundary between Mantle and Core.</li>
         </ul>
      </div>
    </div>
  );
};

const LayerDetail: React.FC<any> = ({ name, depth, comp, desc, color }) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
    <div className="flex items-center gap-3 mb-3">
      <div className={`${color} w-4 h-10 rounded-full`}></div>
      <div>
        <h4 className="font-bold text-lg text-stone-800 leading-none">{name}</h4>
        <p className="text-[10px] text-stone-400 uppercase tracking-widest mt-1">Depth: {depth}</p>
      </div>
    </div>
    <p className="text-sm font-semibold text-emerald-800 mb-1">Composition: <span className="text-stone-600 font-normal">{comp}</span></p>
    <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
  </div>
);

export default EarthStructureScreen;
