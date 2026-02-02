
import React from 'react';

const RocksScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="p-4 space-y-8 pb-10">
      <header className="py-4">
        <h2 className="text-3xl font-bold text-stone-800">Rocks & Minerals</h2>
        <p className="text-stone-500">The building blocks of our planet's crust.</p>
      </header>

      {/* The Big Three Section */}
      <section className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span className="bg-amber-800 w-2 h-6 rounded-full"></span>
          The Three Rock Types
        </h3>
        
        <RockCard 
          type="Igneous Rocks"
          description="Formed from the cooling and solidification of molten rock (magma or lava)."
          examples={["Granite", "Basalt", "Obsidian"]}
          image="https://picsum.photos/400/300?volcano"
          color="bg-red-50"
          borderColor="border-red-200"
          tagColor="bg-red-200 text-red-800"
        />

        <RockCard 
          type="Sedimentary Rocks"
          description="Formed by the accumulation and lithification of sediment particles or chemical precipitates."
          examples={["Limestone", "Sandstone", "Shale"]}
          image="https://picsum.photos/400/300?desert"
          color="bg-amber-50"
          borderColor="border-amber-200"
          tagColor="bg-amber-200 text-amber-800"
        />

        <RockCard 
          type="Metamorphic Rocks"
          description="Formed when existing rocks are subjected to intense heat and pressure without melting."
          examples={["Marble", "Quartzite", "Slate"]}
          image="https://picsum.photos/400/300?mountain"
          color="bg-blue-50"
          borderColor="border-blue-200"
          tagColor="bg-blue-200 text-blue-800"
        />
      </section>

      {/* Mineral Properties Section */}
      <section className="space-y-6 pt-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span className="bg-emerald-700 w-2 h-6 rounded-full"></span>
          Mineral Properties
        </h3>
        <p className="text-sm text-stone-600">Physical characteristics used to identify minerals in the field.</p>
        
        <div className="grid grid-cols-1 gap-4">
          <PropertyItem name="Color" def="Visible appearance based on light absorption. Not always reliable due to impurities." />
          <PropertyItem name="Luster" def="The way a mineral surface reflects light (Metallic vs. Non-metallic)." />
          <PropertyItem name="Streak" def="Color of the mineral in its powdered form, found by rubbing it on a streak plate." />
          <PropertyItem name="Hardness" def="Resistance to being scratched. Measured using the Mohs Scale (1-10)." />
          <PropertyItem name="Cleavage" def="Tendency of a mineral to break along flat, parallel planes of weak bonding." />
        </div>

        {/* Mohs Scale Table */}
        <div className="bg-emerald-900 text-white p-6 rounded-3xl overflow-hidden relative shadow-xl">
           <h4 className="font-bold text-lg mb-4">Mohs Hardness Scale</h4>
           <div className="space-y-2 text-sm opacity-90">
             <div className="flex justify-between border-b border-white/20 pb-1"><span>1. Talc</span><span className="text-emerald-300">Softest</span></div>
             <div className="flex justify-between border-b border-white/20 pb-1"><span>2. Gypsum</span><span>(Fingernail scratches)</span></div>
             <div className="flex justify-between border-b border-white/20 pb-1"><span>7. Quartz</span><span>(Scratches glass)</span></div>
             <div className="flex justify-between"><span>10. Diamond</span><span className="text-emerald-300">Hardest</span></div>
           </div>
           <div className="absolute right-[-10px] bottom-[-10px] opacity-10 rotate-12">
             <svg width="120" height="120" viewBox="0 0 24 24" fill="white"><path d="M12 2L1 12l11 10 11-10L12 2zm0 16.3L4.7 12 12 5.7l7.3 6.3-7.3 6.3z"/></svg>
           </div>
        </div>
      </section>
    </div>
  );
};

const RockCard: React.FC<any> = ({ type, description, examples, image, color, borderColor, tagColor }) => (
  <div className={`${color} border ${borderColor} rounded-2xl overflow-hidden shadow-sm`}>
    <img src={image} className="w-full h-32 object-cover opacity-90" alt={type} />
    <div className="p-4">
      <h4 className="font-bold text-lg text-stone-800">{type}</h4>
      <p className="text-sm text-stone-600 mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {examples.map((ex: string) => (
          <span key={ex} className={`${tagColor} px-2 py-1 rounded-lg text-xs font-semibold`}>{ex}</span>
        ))}
      </div>
    </div>
  </div>
);

const PropertyItem: React.FC<{name: string, def: string}> = ({name, def}) => (
  <div className="bg-white p-4 rounded-xl border border-stone-200 flex gap-4 shadow-sm items-start">
    <div className="bg-stone-100 p-2 rounded-lg text-emerald-700 font-bold uppercase text-[10px] vertical-text">
       {name[0]}
    </div>
    <div>
      <h5 className="font-bold text-stone-800 text-md">{name}</h5>
      <p className="text-xs text-stone-500 leading-normal">{def}</p>
    </div>
  </div>
);

export default RocksScreen;
