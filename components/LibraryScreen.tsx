
import React from 'react';
import { GEOLOGY_BOOKS } from '../data/geologyData';
import { Icons } from '../constants';

interface LibraryScreenProps {
  onBookSelect: (id: string) => void;
}

const LibraryScreen: React.FC<LibraryScreenProps> = ({ onBookSelect }) => {
  return (
    <div className="p-4 space-y-6 animate-fade-in">
      <header className="pb-4">
        <h2 className="text-2xl font-bold text-stone-800">The Digital Library</h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          17 volumes covering the entire universe of Earth Sciences.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {GEOLOGY_BOOKS.map((book) => (
          <button
            key={book.id}
            onClick={() => onBookSelect(book.id)}
            className="flex items-start gap-5 bg-white border border-stone-200 p-6 rounded-[2.5rem] hover:border-[#2d5a27] transition-all text-left shadow-sm group active:scale-[0.98]"
          >
            <div className={`${book.color} text-white p-5 rounded-[2rem] shadow-lg group-hover:-translate-y-1 transition-transform`}>
              <Icons.Book />
            </div>
            <div className="flex-1 pt-1">
              <h3 className="font-bold text-stone-800 text-md leading-tight mb-2">{book.title}</h3>
              <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">{book.shortDesc}</p>
              <div className="mt-3 flex gap-2">
                 <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">{book.chapters.length} Chapters</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="py-12 text-center">
         <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-4">You have reached the end of the shelf</p>
         <div className="h-1 w-20 bg-stone-200 mx-auto rounded-full"></div>
      </div>
    </div>
  );
};

export default LibraryScreen;
