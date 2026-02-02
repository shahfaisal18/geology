
import React from 'react';
import { GEOLOGY_BOOKS } from '../data/geologyData';

interface Props {
  bookId: string | null;
  chapterId: string | null;
  onBack: () => void;
}

const ChapterDetailScreen: React.FC<Props> = ({ bookId, chapterId, onBack }) => {
  const book = GEOLOGY_BOOKS.find(b => b.id === bookId);
  const chapter = book?.chapters.find(c => c.id === chapterId);

  if (!chapter || !book) return <div className="p-10 text-center text-stone-400">Content loading or not found.</div>;

  return (
    <div className="animate-fade-in pb-20 bg-stone-50 min-h-screen">
      {/* Dynamic Sticky Header */}
      <div className={`p-6 border-b border-stone-200 bg-white sticky top-0 z-40 flex items-center gap-4 shadow-sm`}>
         <div className={`${book.color} w-3 h-10 rounded-full`}></div>
         <div>
            <h2 className="text-xl font-bold text-stone-900 leading-tight">{chapter.title}</h2>
            <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{book.title}</p>
         </div>
      </div>

      <div className="p-6 space-y-12">
        {/* Main Body Sections */}
        <div className="space-y-10">
          {chapter.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-4">
              <h3 className="text-lg font-bold text-stone-800 border-l-4 pl-4 border-stone-200">
                {section.subtitle}
              </h3>
              <p className="text-stone-700 leading-relaxed text-md serif whitespace-pre-wrap">
                {section.content}
              </p>
              {section.bulletPoints && (
                <ul className="space-y-2 pl-4">
                  {section.bulletPoints.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-3 text-sm text-stone-600">
                      <span className="w-1 h-1 bg-stone-400 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Extreme Infographic Section */}
        {chapter.infographic && (
          <section className="space-y-6 bg-[#121212] text-white p-8 rounded-[3rem] shadow-2xl relative overflow-hidden border border-white/5">
             <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                   <div className="bg-amber-500 p-2.5 rounded-2xl text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16.5c0 .38-.21.71-.53.88l-7.97 4.44c-.31.17-.69.17-1 0l-7.97-4.44c-.32-.17-.53-.5-.53-.88v-9c0-.38.21-.71.53-.88l7.97-4.44c.31-.17.69-.17 1 0l7.97 4.44c.32.17.53.5.53.88v9z" /></svg>
                   </div>
                   <h4 className="text-xl font-bold serif italic">Infographic: {chapter.infographic.title}</h4>
                </div>
                
                <p className="text-xs text-stone-400 mb-8 italic border-b border-white/10 pb-4">
                  {chapter.infographic.description}
                </p>

                <div className="grid grid-cols-1 gap-6">
                   {/* Main Elements */}
                   <div className="space-y-3">
                     <p className="text-[10px] uppercase tracking-widest text-amber-500 font-bold">Key Components</p>
                     <div className="flex flex-wrap gap-2">
                       {chapter.infographic.elements.map((el, idx) => (
                         <span key={idx} className="px-3 py-1.5 bg-white/5 rounded-xl text-[11px] border border-white/10">{el}</span>
                       ))}
                     </div>
                   </div>

                   {/* Visual Flow / Step-by-Step */}
                   {chapter.infographic.visualFlow && (
                     <div className="space-y-4">
                        <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Process Workflow</p>
                        <div className="space-y-3">
                          {chapter.infographic.visualFlow.map((step, idx) => (
                            <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 group">
                               <div className="w-8 h-8 rounded-full bg-amber-500 text-black flex items-center justify-center font-black text-xs shrink-0">{idx + 1}</div>
                               <span className="text-sm font-medium">{step}</span>
                            </div>
                          ))}
                        </div>
                     </div>
                   )}

                   {/* Teaching Captions */}
                   {chapter.infographic.teachingCaptions && (
                     <div className="bg-amber-900/20 p-6 rounded-[2rem] border border-amber-500/20">
                        <p className="text-[10px] uppercase tracking-widest text-amber-500 font-bold mb-3">Expert Teaching Summary</p>
                        <ul className="space-y-3">
                          {chapter.infographic.teachingCaptions.map((cap, idx) => (
                            <li key={idx} className="text-xs text-amber-100/80 leading-relaxed flex gap-2">
                               <span className="text-amber-500">◆</span> {cap}
                            </li>
                          ))}
                        </ul>
                     </div>
                   )}
                </div>
             </div>
             <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-amber-500/5 rounded-full blur-[100px]"></div>
          </section>
        )}

        {/* Advanced Scientific Notes */}
        {chapter.advancedNotes && (
          <section className="bg-blue-50 border-l-8 border-blue-500 p-8 rounded-r-[2.5rem] shadow-sm">
             <div className="flex items-center gap-2 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-700" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
                <h4 className="text-xs font-bold text-blue-800 uppercase tracking-widest">Post-Graduate Reference Notes</h4>
             </div>
             <p className="text-sm text-blue-900/80 leading-relaxed font-medium italic">
               {chapter.advancedNotes}
             </p>
          </section>
        )}

        {/* Atlas Visualization Suggestions */}
        {chapter.imageSuggestions && (
          <section className="space-y-4">
             <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest">Field & Thin Section Atlas Reference</h4>
             <div className="grid grid-cols-1 gap-4">
                {chapter.imageSuggestions.map((img, idx) => (
                  <div key={idx} className="bg-stone-100 p-10 rounded-[2.5rem] border-2 border-dashed border-stone-200 text-center group hover:bg-stone-200 transition-colors">
                     <p className="text-stone-500 text-sm italic">Visualizing: {img}</p>
                     <p className="text-[10px] text-stone-300 mt-2 font-bold uppercase tracking-widest">Image Content Placeholder</p>
                  </div>
                ))}
             </div>
          </section>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="px-6 py-10 bg-white border-t border-stone-200">
         <button 
           onClick={onBack}
           className="w-full bg-stone-900 text-white py-5 rounded-[2.5rem] font-bold shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-3"
         >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
             <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
           </svg>
           Library Index
         </button>
      </div>
    </div>
  );
};

export default ChapterDetailScreen;
