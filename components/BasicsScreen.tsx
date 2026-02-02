
import React from 'react';

interface Props {
  onBack: () => void;
}

const BasicsScreen: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="animate-fade-in">
      <div className="relative h-48 bg-emerald-900 overflow-hidden">
        <img src="https://picsum.photos/800/600?nature,earth" className="w-full h-full object-cover opacity-60" alt="Earth" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 flex items-end p-6">
          <h2 className="text-3xl font-bold text-white">Basics of Geology</h2>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <Section title="What is Geology?">
          <p className="text-stone-700 leading-relaxed mb-4">
            Geology is the scientific study of the <strong className="text-emerald-800">Earth</strong>, the materials it is made of, the physical and chemical processes that take place on its surface and in its interior, and the history of the planet and its life forms.
          </p>
          <div className="bg-emerald-50 p-4 rounded-xl border-l-4 border-emerald-500">
            <p className="text-sm font-medium text-emerald-900">Etymology:</p>
            <p className="text-sm text-emerald-800">Derived from Greek: <span className="italic">Geo</span> (Earth) + <span className="italic">Logos</span> (Study).</p>
          </div>
        </Section>

        <Section title="Main Branches">
          <ul className="space-y-4">
            <BranchItem name="Physical Geology" desc="Study of Earth's physical features and the processes that shape them (weathering, erosion, volcanism)." />
            <BranchItem name="Petrology" desc="Origin, structure, and composition of rocks (Igneous, Sedimentary, Metamorphic)." />
            <BranchItem name="Mineralogy" desc="Study of minerals, their chemical composition, and internal structure." />
            <BranchItem name="Structural Geology" desc="How rocks deform and break under stress (faults, folds)." />
            <BranchItem name="Economic Geology" desc="Exploration and use of Earth's resources like oil, gas, minerals, and water." />
          </ul>
        </Section>

        <Section title="Scope & Career Opportunities">
          <div className="grid grid-cols-1 gap-3 text-stone-600 text-sm">
            <div className="flex items-center gap-3 p-3 bg-stone-100 rounded-lg">
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold">1</span>
              <span>Oil & Gas Exploration Companies</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-stone-100 rounded-lg">
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold">2</span>
              <span>Mining and Mineral Extraction Industry</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-stone-100 rounded-lg">
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold">3</span>
              <span>Environmental and Water Resource Consultancies</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-stone-100 rounded-lg">
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold">4</span>
              <span>Geotechnical Engineering and Construction</span>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="animate-slide-up">
    <h3 className="text-xl font-bold text-stone-900 mb-4 border-b border-stone-200 pb-2">{title}</h3>
    {children}
  </div>
);

const BranchItem: React.FC<{ name: string; desc: string }> = ({ name, desc }) => (
  <li className="flex gap-4">
    <div className="mt-1.5 min-w-[6px] h-1.5 bg-emerald-500 rounded-full"></div>
    <div>
      <h4 className="font-bold text-stone-800">{name}</h4>
      <p className="text-sm text-stone-600 leading-snug">{desc}</p>
    </div>
  </li>
);

export default BasicsScreen;
