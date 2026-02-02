
import React from 'react';
import { GEOLOGY_BOOKS } from '../data/geologyData';

interface BookDetailScreenProps {
  bookId: string | null;
  onBack: () => void;
  onChapterSelect: (id: string) => void;
}

const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ bookId, onBack, onChapterSelect }) => {
  const book = GEOLOGY_BOOKS.find(b => b.id === bookId);

  if (!book) return <div className="p-10 text-center">Book not found</div>;

  return (
    <div className="animate-fade-in min-h-screen bg-stone-50">
      <div className={`${book.color} p-8 text-white relative overflow-hidden`}>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold serif mb-2">{book.title}</h2>
          <p className="text-white/80 text-sm leading-relaxed max-w-xs">{book.shortDesc}</p>
        </div>
        <div className="absolute top-[-20px] right-[-20px] text-white opacity-10">
           <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
           </svg>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-6">Table of Contents</h3>
        
        {book.chapters.length === 0 ? (
          <div className="bg-stone-100 p-10 rounded-3xl text-center border-2 border-dashed border-stone-200">
             <p className="text-stone-400 text-sm font-medium italic">Detailed chapters for this volume are currently being digitized. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {book.chapters.map((chapter, idx) => (
              <button
                key={chapter.id}
                onClick={() => onChapterSelect(chapter.id)}
                className="w-full bg-white p-6 rounded-3xl border border-stone-200 flex items-center gap-5 hover:border-emerald-500 hover:shadow-md transition-all group text-left"
              >
                <div className="text-2xl font-serif italic text-stone-300 group-hover:text-emerald-500 transition-colors">
                  0{idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-stone-800 mb-1">{chapter.title}</h4>
                  <p className="text-xs text-stone-500 leading-snug line-clamp-1">{chapter.summary}</p>
                </div>
                <div className="bg-stone-50 p-2 rounded-full group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-6 pt-0">
         <button 
           onClick={onBack}
           className="w-full border-2 border-stone-200 text-stone-500 py-4 rounded-3xl font-bold hover:bg-stone-100 transition-all uppercase tracking-widest text-xs"
         >
           Back to Library
         </button>
      </div>
    </div>
  );
};

export default BookDetailScreen;
