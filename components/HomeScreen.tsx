
import React from 'react';
import { AppScreen } from '../types';
import { Icons } from '../constants';
import { GEOLOGY_BOOKS } from '../data/geologyData';

interface HomeScreenProps {
  onNavigate: (screen: AppScreen) => void;
  onBookNavigate: (id: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, onBookNavigate }) => {
  return (
    <div className="p-4 space-y-6">
      {/* Hero Welcome Section */}
      <section className="bg-gradient-to-br from-[#3e2723] to-[#2d5a27] text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-widest bg-white/20 px-2 py-1 rounded-full font-bold mb-4 inline-block">University Level Reference</span>
          <h2 className="text-3xl font-bold mb-3 serif italic">Learn with Faisal</h2>
          <p className="text-stone-200 text-sm opacity-90 leading-relaxed mb-6">
            The complete Geology digital encyclopedia. 17 books, 100+ chapters, and interactive visual aids.
          </p>
          <button 
            onClick={() => onNavigate(AppScreen.LIBRARY)}
            className="bg-amber-500 text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg hover:bg-amber-600 active:scale-95 transition-all"
          >
            Open Library
          </button>
        </div>
        <div className="absolute bottom-[-40px] right-[-40px] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </section>

      {/* Featured Feature: Time Scale */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate(AppScreen.TIME_SCALE)}
          className="bg-indigo-50 border border-indigo-100 p-5 rounded-3xl flex flex-col items-start gap-4 text-left shadow-sm group hover:shadow-md transition-all"
        >
          <div className="bg-indigo-600 text-white p-3 rounded-2xl group-hover:scale-110 transition-transform">
            <Icons.Globe />
          </div>
          <div>
            <h3 className="font-bold text-indigo-900 leading-tight">Geological Time Scale</h3>
            <p className="text-[10px] text-indigo-700 mt-1">4.6 Billion Years History</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate(AppScreen.QUIZ)}
          className="bg-emerald-50 border border-emerald-100 p-5 rounded-3xl flex flex-col items-start gap-4 text-left shadow-sm group hover:shadow-md transition-all"
        >
          <div className="bg-emerald-600 text-white p-3 rounded-2xl group-hover:scale-110 transition-transform">
            <Icons.Lightbulb />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900 leading-tight">Daily Quiz Lab</h3>
            <p className="text-[10px] text-emerald-700 mt-1">Self-Assessment Tests</p>
          </div>
        </button>
      </div>

      {/* Book Shelf Preview */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h4 className="font-bold text-stone-800 uppercase text-xs tracking-widest">Featured Books</h4>
          <button onClick={() => onNavigate(AppScreen.LIBRARY)} className="text-xs text-emerald-700 font-bold">See All 17 Books</button>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {GEOLOGY_BOOKS.slice(0, 4).map(book => (
            <button 
              key={book.id}
              onClick={() => onBookNavigate(book.id)}
              className="bg-white border border-stone-200 p-5 rounded-[2.5rem] flex items-center justify-between group hover:border-emerald-500 transition-all shadow-sm"
            >
              <div className="flex items-center gap-4">
                 <div className={`${book.color} text-white p-4 rounded-2xl group-hover:scale-105 transition-transform`}>
                    <Icons.Book />
                 </div>
                 <div className="text-left">
                    <h5 className="font-bold text-stone-800 text-sm">{book.title}</h5>
                    <p className="text-[10px] text-stone-400 line-clamp-1">{book.shortDesc}</p>
                 </div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-stone-300 group-hover:text-emerald-500 transition-colors" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          ))}
        </div>
      </section>

      {/* Motivation Section */}
      <div className="bg-stone-100 p-6 rounded-3xl border border-dashed border-stone-300">
         <p className="text-sm text-stone-600 leading-relaxed italic text-center">
            "The search for resources, the understanding of hazards, and the story of our home planet are all written in the rocks."
         </p>
      </div>
    </div>
  );
};

export default HomeScreen;
