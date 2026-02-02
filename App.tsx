
import React, { useState } from 'react';
import { AppScreen } from './types';
import { Icons } from './constants';
import HomeScreen from './components/HomeScreen';
import LibraryScreen from './components/LibraryScreen';
import BookDetailScreen from './components/BookDetailScreen';
import ChapterDetailScreen from './components/ChapterDetailScreen';
import TimeScaleScreen from './components/TimeScaleScreen';
import QuizScreen from './components/QuizScreen';
import NotesScreen from './components/NotesScreen';
import ConceptDocsScreen from './components/ConceptDocsScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.HOME);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  const navigateToBook = (id: string) => {
    setActiveBookId(id);
    setCurrentScreen(AppScreen.BOOK_DETAIL);
  };

  const navigateToChapter = (bookId: string, chapterId: string) => {
    setActiveBookId(bookId);
    setActiveChapterId(chapterId);
    setCurrentScreen(AppScreen.CHAPTER_DETAIL);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.HOME: 
        return <HomeScreen onNavigate={setCurrentScreen} onBookNavigate={navigateToBook} />;
      case AppScreen.LIBRARY: 
        return <LibraryScreen onBookSelect={navigateToBook} />;
      case AppScreen.BOOK_DETAIL: 
        return <BookDetailScreen bookId={activeBookId} onBack={() => setCurrentScreen(AppScreen.LIBRARY)} onChapterSelect={(cid) => navigateToChapter(activeBookId!, cid)} />;
      case AppScreen.CHAPTER_DETAIL: 
        return <ChapterDetailScreen bookId={activeBookId} chapterId={activeChapterId} onBack={() => setCurrentScreen(AppScreen.BOOK_DETAIL)} />;
      case AppScreen.TIME_SCALE: 
        return <TimeScaleScreen onBack={() => setCurrentScreen(AppScreen.HOME)} />;
      case AppScreen.QUIZ: 
        return <QuizScreen onBack={() => setCurrentScreen(AppScreen.HOME)} />;
      case AppScreen.NOTES: 
        return <NotesScreen onBack={() => setCurrentScreen(AppScreen.HOME)} />;
      case AppScreen.CONCEPT_DOCS: 
        return <ConceptDocsScreen onBack={() => setCurrentScreen(AppScreen.HOME)} />;
      default: 
        return <HomeScreen onNavigate={setCurrentScreen} onBookNavigate={navigateToBook} />;
    }
  };

  const getHeaderTitle = () => {
    if (currentScreen === AppScreen.HOME) return "Learn with Faisal";
    if (currentScreen === AppScreen.LIBRARY) return "Encyclopedia";
    if (currentScreen === AppScreen.TIME_SCALE) return "Earth Timeline";
    return "Learn with Faisal";
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-stone-50 shadow-2xl relative flex flex-col overflow-hidden">
      <header className="bg-[#2d5a27] text-white p-4 sticky top-0 z-50 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          {currentScreen !== AppScreen.HOME && (
            <button 
              onClick={() => {
                if (currentScreen === AppScreen.CHAPTER_DETAIL) setCurrentScreen(AppScreen.BOOK_DETAIL);
                else if (currentScreen === AppScreen.BOOK_DETAIL) setCurrentScreen(AppScreen.LIBRARY);
                else setCurrentScreen(AppScreen.HOME);
              }}
              className="p-1 hover:bg-[#1e3d1a] rounded-full transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <h1 className="text-xl font-bold tracking-tight">{getHeaderTitle()}</h1>
        </div>
        <button 
           onClick={() => setCurrentScreen(AppScreen.CONCEPT_DOCS)}
           className="text-stone-100 opacity-80 hover:opacity-100"
        >
          <Icons.Info />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-20">
        {renderScreen()}
      </main>

      <nav className="bg-white border-t border-stone-200 fixed bottom-0 left-0 right-0 max-w-md mx-auto flex justify-around p-2 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.1)]">
        <NavButton active={currentScreen === AppScreen.HOME} onClick={() => setCurrentScreen(AppScreen.HOME)} label="Home" icon={<Icons.Home />} />
        <NavButton active={currentScreen === AppScreen.LIBRARY || currentScreen === AppScreen.BOOK_DETAIL || currentScreen === AppScreen.CHAPTER_DETAIL} onClick={() => setCurrentScreen(AppScreen.LIBRARY)} label="Library" icon={<Icons.Book />} />
        <NavButton active={currentScreen === AppScreen.TIME_SCALE} onClick={() => setCurrentScreen(AppScreen.TIME_SCALE)} label="Atlas" icon={<Icons.Globe />} />
        <NavButton active={currentScreen === AppScreen.QUIZ} onClick={() => setCurrentScreen(AppScreen.QUIZ)} label="Test" icon={<Icons.Lightbulb />} />
      </nav>
    </div>
  );
};

const NavButton: React.FC<any> = ({ active, onClick, label, icon }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-[#2d5a27] scale-110 font-bold' : 'text-stone-400'}`}
  >
    {icon}
    <span className="text-[10px] uppercase tracking-wider">{label}</span>
  </button>
);

export default App;
