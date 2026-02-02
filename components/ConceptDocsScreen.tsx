
import React from 'react';

const ConceptDocsScreen: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="p-6 space-y-8 pb-10">
      <section>
        <h2 className="text-2xl font-bold text-stone-800 mb-2">App Concept: Learn with Faisal</h2>
        <p className="text-sm text-stone-500 leading-relaxed">
          The goal is to create the most accessible and student-friendly geology mobile app for the Pakistani/International student market (BS/MSc levels).
        </p>
      </section>

      <div className="space-y-6">
        <DocItem title="1. UI/UX Strategy">
          <ul className="text-xs text-stone-600 space-y-3">
            <li>• <strong>Earth-Tone Palette:</strong> Uses Forest Green (Life/Nature), Earth Brown (Lithosphere), and Slate (Structure) to resonate with the subject matter.</li>
            <li>• <strong>Mobile-First Navigation:</strong> Persistent bottom bar and oversized "tap-friendly" cards inspired by modern educational platforms like Duolingo.</li>
            <li>• <strong>Scannable Content:</strong> Information is broken into small chunks (cards, bullet points) to prevent cognitive overload.</li>
          </ul>
        </DocItem>

        <DocItem title="2. Feature List">
          <ul className="text-xs text-stone-600 space-y-2">
            <li>• <strong>Interactive Modules:</strong> Visual explanations of rock types and Earth layers.</li>
            <li>• <strong>Real-time Quizzes:</strong> Instant validation of concepts with diagnostic feedback.</li>
            <li>• <strong>Exam Booster:</strong> Focused notes that summarize 100-page textbooks into readable bullet points.</li>
          </ul>
        </DocItem>

        <DocItem title="3. Future Roadmap">
          <ul className="text-xs text-stone-600 space-y-2">
            <li>• <strong>AI Mineral Identifier:</strong> Use camera to identify rocks/minerals from field samples.</li>
            <li>• <strong>Offline Mode:</strong> Downloadable modules for students with limited internet.</li>
            <li>• <strong>PDF Generation:</strong> Export Faisal's notes for printing and classroom sharing.</li>
            <li>• <strong>Virtual Field Trips:</strong> 360° panoramas of geological sites around the world.</li>
          </ul>
        </DocItem>
      </div>

      <div className="p-6 bg-emerald-900 text-white rounded-3xl text-center">
         <h4 className="font-bold mb-2">Designed for Excellence</h4>
         <p className="text-xs opacity-75 italic">"Simplifying the complexity of our planet, one student at a time." - Faisal</p>
      </div>
    </div>
  );
};

const DocItem: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
  <div className="border-l-2 border-emerald-500 pl-4">
    <h3 className="text-sm font-bold text-stone-800 uppercase tracking-tighter mb-2">{title}</h3>
    {children}
  </div>
);

export default ConceptDocsScreen;
