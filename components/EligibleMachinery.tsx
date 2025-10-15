import React from 'react';
import { WrenchScrewdriverIcon, BuildingOffice2Icon, CubeIcon, CpuChipIcon, BriefcaseIcon, TruckIcon } from './icons';

const machinery = [
  { 
    name: 'CNC Machines', 
    examples: 'Lathes, Milling, Plasma Cutters', 
    icon: <WrenchScrewdriverIcon className="h-16 w-16 text-brand-maroon" /> 
  },
  { 
    name: 'Construction Equipment', 
    examples: 'Excavators, Cranes, Loaders', 
    icon: <BuildingOffice2Icon className="h-16 w-16 text-brand-maroon" /> 
  },
  { 
    name: 'Printing Presses', 
    examples: 'Offset, Digital, Flexographic', 
    icon: <CubeIcon className="h-16 w-16 text-brand-maroon" /> 
  },
  { 
    name: 'Medical Equipment', 
    examples: 'MRI, X-Ray, Ultrasound', 
    icon: <CpuChipIcon className="h-16 w-16 text-brand-maroon" /> 
  },
  { 
    name: 'Textile Machinery', 
    examples: 'Spinning, Weaving, Knitting', 
    icon: <BriefcaseIcon className="h-16 w-16 text-brand-maroon" /> 
  },
  { 
    name: 'Farm Equipment', 
    examples: 'Tractors, Harvesters, Tillers', 
    icon: <TruckIcon className="h-16 w-16 text-brand-maroon" /> 
  },
];

const EligibleMachinery: React.FC = () => {
  return (
    <section className="py-16 bg-brand-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          We Finance a Wide Range of Machinery
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {machinery.map((item) => (
            <div key={item.name} className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
              {item.icon}
              <h3 className="mt-6 text-xl font-bold text-brand-text">{item.name}</h3>
              <p className="mt-2 text-gray-600">{item.examples}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EligibleMachinery;