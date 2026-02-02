
import React from 'react';

const NotesScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <header className="py-2">
        <h2 className="text-2xl font-bold text-stone-800">Quick Study Notes</h2>
        <p className="text-sm text-stone-500">Exam-oriented bullet points for last-minute revision.</p>
      </header>

      <NoteSection title="Basic Definitions">
        <ul className="list-disc pl-5 text-sm text-stone-600 space-y-2">
          <li><strong>Geology:</strong> Study of Earth's materials, history, and processes.</li>
          <li><strong>Weathering:</strong> Breaking down of rocks in place.</li>
          <li><strong>Erosion:</strong> Transport of weathered material (by wind, water, ice).</li>
          <li><strong>Lithification:</strong> Process of turning sediment into stone.</li>
        </ul>
      </NoteSection>

      <NoteSection title="Rock Cycles & Key Differences">
        <div className="space-y-4">
           <div>
             <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Igneous Key Points</h4>
             <ul className="text-sm text-stone-600 space-y-1">
               <li>• Intrusive: Slow cooling = Big crystals (e.g. Granite)</li>
               <li>• Extrusive: Fast cooling = Small/No crystals (e.g. Basalt)</li>
             </ul>
           </div>
           <div>
             <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Sedimentary Key Points</h4>
             <ul className="text-sm text-stone-600 space-y-1">
               <li>• Clastic: Made of fragments (Sandstone)</li>
               <li>• Chemical: From solutions (Rock Salt)</li>
               <li>• Organic: From living remains (Coal)</li>
             </ul>
           </div>
        </div>
      </NoteSection>

      <NoteSection title="Mohs Hardness Memory Aid">
        <p className="text-xs text-stone-500 mb-3 italic">Use this mnemonic to remember the scale:</p>
        <div className="bg-stone-50 border border-stone-200 p-4 rounded-xl text-stone-700 font-medium text-sm">
           <p className="mb-2">"<strong>T</strong>all <strong>G</strong>irls <strong>C</strong>an <strong>F</strong>ight <strong>A</strong>nd <strong>O</strong>ther <strong>Q</strong>ueer <strong>T</strong>hings <strong>C</strong>an <strong>D</strong>ie"</p>
           <p className="text-[10px] text-stone-400 mt-2">
             Talc, Gypsum, Calcite, Fluorite, Apatite, Orthoclase, Quartz, Topaz, Corundum, Diamond.
           </p>
        </div>
      </NoteSection>

      <div className="bg-stone-200 p-8 rounded-3xl text-center">
         <p className="text-stone-500 text-xs italic">More notes coming soon for Structural Geology and Paleontology!</p>
      </div>
    </div>
  );
};

const NoteSection: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-100">
    <h3 className="text-lg font-bold text-emerald-800 mb-3">{title}</h3>
    {children}
  </div>
);

export default NotesScreen;
