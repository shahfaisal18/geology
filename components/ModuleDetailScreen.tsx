
import React from 'react';
// Changed import from GEOLOGY_MODULES to GEOLOGY_BOOKS as the former doesn't exist in data/geologyData.ts
import { GEOLOGY_BOOKS } from '../data/geologyData';

interface Props {
  moduleId: string | null;
  onBack: () => void;
}

const ModuleDetailScreen: React.FC<Props> = ({ moduleId, onBack }) => {
  // Using GEOLOGY_BOOKS as the data source to fix the missing member error.
  const book = GEOLOGY_BOOKS.find(b => b.id === moduleId);

  if (!book) return <div className="p-8 text-center">Module not found.</div>;

  return (
    <div className="animate-fade-in pb-10">
      <div className="relative h-40 bg-[#2d5a27] flex items-end p-6">
        <div className="absolute inset-0 opacity-20">
          <img src={`https://picsum.photos/800/400?geology,${moduleId}`} className="w-full h-full object-cover" alt="Banner" />
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-white leading-tight">{book.title}</h2>
          <p className="text-emerald-100 text-xs mt-1 uppercase tracking-widest font-medium">{book.shortDesc}</p>
        </div>
      </div>

      <div className="p-6 space-y-10">
        {/* Mapping chapters and their sub-sections correctly */}
        {book.chapters.map((chapter, idx) => (
          <article key={idx} className="space-y-4">
            <h3 className="text-xl font-bold text-stone-800 border-b-2 border-emerald-100 pb-2 flex items-center gap-3">
              <span className="text-emerald-300 font-serif italic text-2xl">0{idx + 1}</span>
              {chapter.title}
            </h3>
            
            <p className="text-stone-700 leading-relaxed serif text-lg whitespace-pre-wrap">
              {chapter.summary}
            </p>

            {/* Render sections within each chapter */}
            {chapter.sections.map((section, sIdx) => (
              <div key={sIdx} className="pl-4 border-l-2 border-stone-100 py-2 space-y-2">
                <h4 className="text-sm font-bold text-stone-600">{section.subtitle}</h4>
                <p className="text-sm text-stone-500 leading-relaxed">{section.content}</p>
                {section.bulletPoints && (
                  <ul className="space-y-2 pl-4">
                    {section.bulletPoints.map((point, pIdx) => (
                      <li key={pIdx} className="flex gap-3 text-sm text-stone-600">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Adjusted from imagePrompt to imageSuggestions based on ChapterContent type */}
            {chapter.imageSuggestions && chapter.imageSuggestions.length > 0 && (
              <div className="bg-stone-100 rounded-2xl p-4 border border-stone-200">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-2 font-bold italic">Visual Reference Idea</p>
                <div className="aspect-video bg-stone-200 rounded-xl flex items-center justify-center p-4 text-center">
                  <p className="text-stone-500 text-sm italic">{chapter.imageSuggestions[0]}</p>
                </div>
              </div>
            )}

            {/* Adjusted from advancedNote to advancedNotes based on ChapterContent type */}
            {chapter.advancedNotes && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-xl">
                 <h4 className="text-xs font-bold text-blue-800 uppercase tracking-tighter mb-1">Advanced Note for MSc Students</h4>
                 <p className="text-sm text-blue-700 leading-relaxed italic">{chapter.advancedNotes}</p>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="px-6 pt-10 border-t border-stone-200">
        <button 
          onClick={onBack}
          className="w-full bg-[#2d5a27] text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl active:scale-95 transition-all"
        >
          Return to Library
        </button>
      </div>
    </div>
  );
};

export default ModuleDetailScreen;
