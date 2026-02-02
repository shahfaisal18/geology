
import React, { useState } from 'react';
import { Question } from '../types';

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Which of the following rocks is formed from the cooling of magma inside the Earth?",
    options: ["Obsidian", "Basalt", "Granite", "Pumice"],
    correctAnswer: 2,
    explanation: "Granite is an intrusive igneous rock, meaning it cools slowly underground."
  },
  {
    id: 2,
    question: "What is the hardness of Quartz on the Mohs scale?",
    options: ["1", "3", "7", "10"],
    correctAnswer: 2,
    explanation: "Quartz has a hardness of 7, making it harder than glass but softer than topaz."
  },
  {
    id: 3,
    question: "The Moho discontinuity is the boundary between:",
    options: ["Inner Core and Outer Core", "Crust and Mantle", "Mantle and Core", "Oceanic and Continental crust"],
    correctAnswer: 1,
    explanation: "The Mohorovičić (Moho) discontinuity separates the Earth's crust from the underlying mantle."
  },
  {
    id: 4,
    question: "Which mineral is the softest on the Mohs scale?",
    options: ["Gypsum", "Talc", "Calcite", "Fluorite"],
    correctAnswer: 1,
    explanation: "Talc is the softest mineral with a hardness value of 1."
  },
  {
    id: 5,
    question: "Limestone belongs to which category of rocks?",
    options: ["Igneous", "Metamorphic", "Sedimentary", "Volcanic"],
    correctAnswer: 2,
    explanation: "Limestone is a sedimentary rock often formed from marine skeletal fragments."
  }
];

const QuizScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUESTIONS[currentIdx];

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[70vh] text-center space-y-6">
        <div className="w-40 h-40 rounded-full bg-emerald-100 flex items-center justify-center">
          <div className="text-5xl font-bold text-emerald-800">{score}/{QUESTIONS.length}</div>
        </div>
        <h2 className="text-2xl font-bold text-stone-800">Great Effort!</h2>
        <p className="text-stone-500">You've completed the geology fundamentals quiz.</p>
        <div className="flex flex-col gap-3 w-full">
          <button 
            onClick={resetQuiz}
            className="bg-emerald-600 text-white w-full py-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all"
          >
            Retake Quiz
          </button>
          <button 
            onClick={onBack}
            className="bg-stone-200 text-stone-800 w-full py-4 rounded-2xl font-bold shadow-sm active:scale-95 transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col min-h-[70vh]">
      <div className="flex justify-between items-center mb-6">
        <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Question {currentIdx + 1} of {QUESTIONS.length}</span>
        <div className="flex gap-1">
          {QUESTIONS.map((_, idx) => (
            <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIdx ? 'w-8 bg-emerald-600' : 'w-2 bg-stone-200'}`}></div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-xl border border-stone-100 mb-8">
        <h3 className="text-lg font-bold text-stone-800 leading-snug">{currentQuestion.question}</h3>
      </div>

      <div className="space-y-3 flex-1">
        {currentQuestion.options.map((option, idx) => {
          let stateClass = "bg-white border-stone-200 text-stone-700 hover:border-emerald-300";
          if (isAnswered) {
            if (idx === currentQuestion.correctAnswer) {
              stateClass = "bg-emerald-100 border-emerald-500 text-emerald-900";
            } else if (idx === selectedOption) {
              stateClass = "bg-red-50 border-red-300 text-red-800 opacity-80";
            } else {
              stateClass = "bg-stone-50 border-stone-100 text-stone-400 opacity-50";
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => handleOptionClick(idx)}
              className={`${stateClass} w-full p-5 rounded-2xl border-2 text-left font-medium transition-all duration-300 flex justify-between items-center group shadow-sm`}
            >
              <span>{option}</span>
              {isAnswered && idx === currentQuestion.correctAnswer && (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                 </svg>
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="animate-fade-in mt-6 space-y-4">
          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
            <p className="text-sm font-bold text-emerald-800 mb-1">💡 Explanation</p>
            <p className="text-xs text-emerald-700">{currentQuestion.explanation}</p>
          </div>
          <button 
            onClick={handleNext}
            className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold shadow-xl active:scale-95 transition-all"
          >
            {currentIdx < QUESTIONS.length - 1 ? 'Next Question' : 'View Result'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
