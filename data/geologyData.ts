
import { Book } from '../types';

export const GEOLOGY_BOOKS: Book[] = [
  {
    id: 'book1',
    title: 'Book 1: Fundamentals of Geology',
    shortDesc: 'The cornerstone of Earth Sciences: history, philosophy, and the professional roadmap.',
    color: 'bg-emerald-900',
    icon: 'Library',
    chapters: [
      {
        id: 'b1c1',
        title: 'Defining the Earth System',
        summary: 'Geology as a holistic science and its relationship with other disciplines.',
        sections: [
          {
            subtitle: 'The Holistic Definition',
            content: 'Geology is the core discipline within Earth System Science. It investigates the solid Earth (Lithosphere), its interactions with the Atmosphere, Hydrosphere, and Biosphere, and its evolution through deep time. Unlike pure physics or chemistry, Geology is a historical science, relying on the rock record as a narrative of past events.',
          },
          {
            subtitle: 'The 12 Branches of Geology',
            content: '1. Physical Geology: Internal/external processes. 2. Petrology: Rock origins. 3. Mineralogy: Mineral chemistry. 4. Structural Geology: Rock deformation. 5. Stratigraphy: Layering. 6. Paleontology: Ancient life. 7. Economic Geology: Resources. 8. Engineering Geology: Stability. 9. Hydrogeology: Water. 10. Geophysics: Physical properties. 11. Geochemistry: Chemical cycles. 12. Environmental Geology: Hazards.',
          }
        ],
        infographic: {
          title: 'The Geological Tree of Knowledge',
          description: 'A hierarchy showing how the core sciences branch into specialized geological fields.',
          elements: ['Core Science -> Applied Field', 'Physics -> Geophysics', 'Biology -> Paleontology'],
          teachingCaptions: ['Everything in our modern life, if not grown, is mined.']
        }
      },
      {
        id: 'b1c2',
        title: 'A History of Deep Time Thought',
        summary: 'From the philosophy of Catastrophism to the modern era of Earth System Science.',
        sections: [
          {
            subtitle: 'The Uniformitarian Revolution',
            content: 'James Hutton (1785) introduced the concept that geological time is vast. Charles Lyell (1830) popularized this, arguing that slow, steady processes like erosion and sedimentation could create massive mountains and deep valleys given enough time.',
          },
          {
            subtitle: 'The Neptune vs. Pluto Debate',
            content: 'Abraham Gottlob Werner (Neptunists) believed rocks precipitated from a global ocean. James Hutton (Plutonists) correctly argued that many rocks (basalt, granite) crystallized from a molten state.',
          }
        ],
        imageSuggestions: ['Illustration of Siccar Point Unconformity', 'Portrait of Charles Lyell']
      }
    ]
  },
  {
    id: 'book2',
    title: 'Book 2: Physical Geology - Earth Interior',
    shortDesc: 'Rheology, heat flow, and the mechanics of the planetary engine.',
    color: 'bg-amber-900',
    icon: 'Globe',
    chapters: [
      {
        id: 'b2c1',
        title: 'Rheology & Internal Discontinuities',
        summary: 'Detailed mechanical layering and the physics of Earth’s interior.',
        sections: [
          {
            subtitle: 'Chemical vs. Mechanical Layers',
            content: 'Earth is chemically divided into Crust (O, Si, Al), Mantle (O, Si, Mg), and Core (Fe, Ni). Mechanically, it is divided based on strength into the brittle Lithosphere and the ductile Asthenosphere.',
          },
          {
            subtitle: 'The 4 Major Discontinuities',
            content: '1. Mohorovičić (Moho): Base of crust. 2. Repetti: Transition zone in mantle. 3. Gutenberg: Mantle-Core boundary. 4. Lehmann: Outer-Inner Core boundary.',
          }
        ],
        infographic: {
          title: 'The Rheological Profile',
          description: 'A graph showing how rock strength (rheology) changes with depth and temperature.',
          elements: ['Depth (km)', 'Strength (Pa)', 'Temperature (K)'],
          labels: ['Brittle-Ductile Transition', 'Plastic Flow Zone', 'Melt Fraction']
        }
      },
      {
        id: 'b2c2',
        title: 'The Grand Tectonic Engine',
        summary: 'Mantle convection, slab pull, and ridge push.',
        sections: [
          {
            subtitle: 'Driving Mechanisms',
            content: 'Plate motion is driven by internal heat. The most significant forces are Slab Pull (dense oceanic crust sinking) and Ridge Push (gravity-driven sliding away from mid-ocean ridges).',
          }
        ],
        imageSuggestions: ['3D Mantle Convection Diagram', 'Seafloor spreading magnetic anomalies map']
      }
    ]
  },
  {
    id: 'book3',
    title: 'Book 3: Mineralogy Encyclopedia',
    shortDesc: 'Crystallography, chemical bonding, and the systematic guide to silicates and non-silicates.',
    color: 'bg-blue-900',
    icon: 'Sparkles',
    chapters: [
      {
        id: 'b3c1',
        title: 'Symmetry & Crystal Systems',
        summary: 'The geometry of mineral growth and atomic lattices.',
        sections: [
          {
            subtitle: 'The 32 Point Groups',
            content: 'Minerals can be classified into 32 point groups of symmetry, falling into 7 major crystal systems: Cubic, Tetragonal, Hexagonal, Trigonal, Orthorhombic, Monoclinic, and Triclinic.',
          }
        ],
        infographic: {
          title: 'The 7 Geometric Families',
          description: 'Visual classification of crystal systems based on axis length and angles.',
          elements: ['Cubic (a=b=c)', 'Monoclinic (a!=b!=c, 1 angle != 90)'],
          labels: ['Miller Indices', 'Symmetry Center', 'Unit Cell']
        }
      },
      {
        id: 'b3c2',
        title: 'Silicate Chemistry',
        summary: 'Detailed guide to the rock-forming silicate groups.',
        sections: [
          {
            subtitle: 'Polymerization of the Tetrahedron',
            content: 'The SiO4 tetrahedron can link in several ways: Isolated (Olivine), Pairs (Epidote), Rings (Beryl), Single Chains (Pyroxene), Double Chains (Amphibole), Sheets (Mica), and Framework (Quartz).',
          }
        ]
      }
    ]
  },
  {
    id: 'book4',
    title: 'Book 4: Petrology - The Rock Bible',
    shortDesc: 'Magma chambers, sedimentary environments, and metamorphic facies.',
    color: 'bg-stone-800',
    icon: 'Mountain',
    chapters: [
      {
        id: 'b4c1',
        title: 'Igneous Systems',
        summary: 'Textures, structures, and classification of magmatic rocks.',
        sections: [
          {
            subtitle: 'Textures & Cooling Rates',
            content: 'Aphanitic (fast cooling, small crystals), Phaneritic (slow cooling, large crystals), Porphyritic (mixed cooling), Vitreous (instant cooling, glass).',
          }
        ],
        infographic: {
          title: 'Igneous Classification Tree',
          description: 'A ternary diagram of QAPF (Quartz, Alkali feldspar, Plagioclase, Feldspathoid).',
          elements: ['Felsic', 'Intermediate', 'Mafic', 'Ultramafic'],
          visualFlow: ['Increasing Silica -> Lightening Color -> Decreasing Density']
        }
      },
      {
        id: 'b4c2',
        title: 'Sedimentary Archives',
        summary: 'Depositional environments and lithification.',
        sections: [
          {
            subtitle: 'Clastic vs. Chemical Sediments',
            content: 'Clastic rocks are formed from rock fragments (Sandstone, Conglomerate). Chemical rocks precipitate from solution (Limestone, Rock Salt).',
          }
        ]
      },
      {
        id: 'b4c3',
        title: 'The Rock Cycle: Circularity of Earth',
        summary: 'Continuous transformation of Earth materials.',
        sections: [
          {
            subtitle: 'Transformation Pathways',
            content: 'Every sedimentary rock was once igneous or metamorphic. Every metamorphic rock can melt back into magma. This is a closed-loop system of recycling.',
          }
        ],
        infographic: {
          title: 'Full Circular Rock Cycle',
          description: 'A 360-degree flow diagram of material transformation.',
          elements: ['Magma', 'Igneous', 'Sediment', 'Sedimentary', 'Metamorphic'],
          visualFlow: ['Cooling -> Erosion -> Deposition -> Burial -> Metamorphism -> Melting'],
          teachingCaptions: ['Heat, Pressure, and Surface Weathering are the three engines of the cycle.', 'Time is the hidden dimension.']
        }
      }
    ]
  },
  {
    id: 'book5',
    title: 'Book 5: Structural Geology',
    shortDesc: 'Stress, strain, and the physical architecture of mountain belts.',
    color: 'bg-red-900',
    icon: 'UnfoldMore',
    chapters: [
      {
        id: 'b5c1',
        title: 'Folds: Ductile Architecture',
        summary: 'The geometry and mechanics of folded rock layers.',
        sections: [
          {
            subtitle: 'Anatomy of a Fold',
            content: 'Fold Hinge: The line of maximum curvature. Limb: The sides of the fold. Axial Plane: The surface connecting all hinges in a sequence of layers.',
          },
          {
            subtitle: 'Types of Folds',
            content: 'Anticline (A-shaped, oldest rocks inside), Syncline (U-shaped, youngest rocks inside), Monocline (step-like), Recumbent (sideways fold).',
          }
        ],
        infographic: {
          title: 'The Atlas of Folds',
          description: 'A comprehensive 3D visual guide to fold styles.',
          elements: ['Symmetrical', 'Asymmetrical', 'Overturned', 'Plunging', 'Chevron'],
          labels: ['Inter-limb angle', 'Axial Plane', 'Hinge Line', 'Vergence'],
          visualFlow: ['Ductile Stress -> Layer Buckling -> Limb Thickening/Thinning'],
          teachingCaptions: ['Anticlines often act as traps for oil and gas.', 'Synclines often form the centers of large mountain basins.']
        }
      },
      {
        id: 'b5c2',
        title: 'Faulting: Brittle Mechanics',
        summary: 'Normal, reverse, and strike-slip faulting systems.',
        sections: [
          {
            subtitle: 'Fault Terminology',
            content: 'Fault Plane: The surface of breaking. Hanging Wall: The block above the plane. Footwall: The block below the plane.',
          },
          {
            subtitle: 'Kinematics of Faulting',
            content: 'Normal Faults (Hanging wall down, Tensional stress). Reverse Faults (Hanging wall up, Compressional stress). Strike-slip Faults (Horizontal movement, Shear stress).',
          }
        ],
        infographic: {
          title: 'The Fault Mechanics Lab',
          description: 'Step-by-step 3D motion diagram for fault classification.',
          elements: ['Normal', 'Reverse', 'Thrust', 'Strike-Slip', 'Oblique'],
          labels: ['Fault Scarp', 'Slip Vector', 'Throw', 'Heave'],
          visualFlow: ['Brittle Stress -> Elastic Strain -> Rupture -> Seismic Wave Release'],
          teachingCaptions: ['Normal faults are dominant in Rift Valleys.', 'Thrust faults (low-angle reverse) are responsible for the Himalayas.']
        }
      }
    ]
  },
  {
    id: 'book6',
    title: 'Book 6: Stratigraphy',
    shortDesc: 'Chronological ordering of rock units and basin analysis.',
    color: 'bg-orange-800',
    icon: 'Layers',
    chapters: [
      {
        id: 'b6c1',
        title: 'Principles & Laws',
        summary: 'The fundamental rules of stratification.',
        sections: [
          {
            subtitle: 'The 4 Laws of Steno',
            content: '1. Superposition (Youngest on top). 2. Original Horizontality. 3. Lateral Continuity. 4. Cross-cutting Relationships.',
          }
        ]
      }
    ]
  },
  {
    id: 'book7',
    title: 'Book 7: Paleontology',
    shortDesc: 'Fossils, evolution, and the biological record of Earth history.',
    color: 'bg-lime-900',
    icon: 'Bug',
    chapters: [
      {
        id: 'b7c1',
        title: 'The Fossilization Window',
        summary: 'How life is transformed into geological artifacts.',
        sections: [
          {
            subtitle: 'Modes of Preservation',
            content: 'Unaltered (Frozen, Amber), Replacement (Pyritization), Permineralization (Silicification), Carbonization (Plant films).',
          }
        ]
      }
    ]
  },
  { id: 'book8', title: 'Book 8: Geological Time Scale', shortDesc: 'The master timeline of Eons, Eras, and Epochs.', color: 'bg-indigo-900', icon: 'History', chapters: [] },
  { id: 'book9', title: 'Book 9: Geomorphology', shortDesc: 'Surface landforms and surface processes.', color: 'bg-emerald-700', icon: 'Terrain', chapters: [] },
  { id: 'book10', title: 'Book 10: Sedimentology', shortDesc: 'Transport and depositional systems.', color: 'bg-yellow-700', icon: 'Sand', chapters: [] },
  { id: 'book11', title: 'Book 11: Hydrogeology', shortDesc: 'Groundwater systems and aquifer mechanics.', color: 'bg-blue-500', icon: 'Water', chapters: [] },
  { id: 'book12', title: 'Book 12: Engineering Geology', shortDesc: 'Geotechnical stability for dams, tunnels, and roads.', color: 'bg-zinc-800', icon: 'Engineering', chapters: [] },
  { id: 'book13', title: 'Book 13: Economic Geology', shortDesc: 'Ore genesis, mining districts, and industrial minerals.', color: 'bg-yellow-800', icon: 'Gold', chapters: [] },
  { id: 'book14', title: 'Book 14: Petroleum Geology', shortDesc: 'Source, reservoir, and seal: the search for hydrocarbons.', color: 'bg-stone-900', icon: 'Oil', chapters: [] },
  { id: 'book15', title: 'Book 15: Environmental Geology', shortDesc: 'Hazards, climate, and mitigation.', color: 'bg-rose-800', icon: 'Warning', chapters: [] },
  { id: 'book16', title: 'Book 16: Geophysics', shortDesc: 'Seismic, gravity, and magnetic exploration.', color: 'bg-violet-900', icon: 'Wave', chapters: [] },
  { id: 'book17', title: 'Book 17: Geochemistry', shortDesc: 'Isotopes and chemical cycling.', color: 'bg-cyan-900', icon: 'Science', chapters: [] },
  { id: 'book18', title: 'Book 18: Remote Sensing & GIS', shortDesc: 'Mapping from space and spatial analysis.', color: 'bg-sky-800', icon: 'Satellite', chapters: [] },
  { id: 'book19', title: 'Book 19: Global World Geology', shortDesc: 'The geological atlas of continents and ocean floors.', color: 'bg-teal-900', icon: 'Public', chapters: [] },
  { id: 'book20', title: 'Book 20: Field Geology & Lab Techniques', shortDesc: 'The geologist’s toolkit: mapping, thin sections, and field logs.', color: 'bg-stone-600', icon: 'Library', chapters: [] }
];

export const GEOLOGICAL_PERIODS = [
  { era: 'Cenozoic', period: 'Quaternary', age: '2.6 Ma - Present', event: 'Ice ages, rise of humans.' },
  { era: 'Cenozoic', period: 'Neogene', age: '23 - 2.6 Ma', event: 'Hominids appear.' },
  { era: 'Cenozoic', period: 'Paleogene', age: '66 - 23 Ma', event: 'Mammals diversify.' },
  { era: 'Mesozoic', period: 'Cretaceous', age: '145 - 66 Ma', event: 'T-Rex, mass extinction at end.' },
  { era: 'Mesozoic', period: 'Jurassic', age: '201 - 145 Ma', event: 'First birds, dinosaur peak.' },
  { era: 'Mesozoic', period: 'Triassic', age: '252 - 201 Ma', event: 'First dinosaurs, Pangea rifts.' },
  { era: 'Paleozoic', period: 'Permian', age: '299 - 252 Ma', event: 'Great Dying mass extinction.' },
  { era: 'Paleozoic', period: 'Carboniferous', age: '359 - 299 Ma', event: 'Coal swamps, giant insects.' },
  { era: 'Paleozoic', period: 'Devonian', age: '419 - 359 Ma', event: 'Age of Fish, first amphibians.' },
  { era: 'Paleozoic', period: 'Silurian', age: '444 - 419 Ma', event: 'First land plants.' },
  { era: 'Paleozoic', period: 'Ordovician', age: '485 - 444 Ma', event: 'Invertebrate diversification.' },
  { era: 'Paleozoic', period: 'Cambrian', age: '541 - 485 Ma', event: 'Cambrian Explosion of life.' },
  { era: 'Precambrian', period: 'Proterozoic', age: '2500 - 541 Ma', event: 'Oxygen buildup, eukaryotes.' },
  { era: 'Precambrian', period: 'Archean', age: '4000 - 2500 Ma', event: 'Oldest rocks, first life.' },
  { era: 'Precambrian', period: 'Hadean', age: '4600 - 4000 Ma', event: 'Formation of Earth and Moon.' }
];
