import React, { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import { useAppContext } from '../App';
import { MedicalItem } from '../types';

interface AccordionProps {
  item: MedicalItem;
}

const Accordion: React.FC<AccordionProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, playTick } = useAppContext();

  const handleToggle = () => {
    playTick();
    setIsOpen(!isOpen);
  };

  const Icon = item.icon || BookOpen;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 mb-4 hover:shadow-lg hover:border-royal-200 dark:hover:border-royal-900">
      {/* Header */}
      <button 
        onClick={handleToggle}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus:bg-slate-50 dark:focus:bg-slate-800/50 transition-colors gap-3 group"
      >
        <div className="flex items-start gap-4">
          <div className={`p-2.5 rounded-full flex-shrink-0 mt-1 transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-6deg] ${isOpen ? 'bg-royal-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-royal-800 dark:text-gold-500'}`}>
            <Icon size={20} />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg md:text-xl text-slate-900 dark:text-slate-100 mb-1 leading-tight">
              {item.name[language]}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 font-medium">
              {item.sections[0].content[language]}
            </p>
          </div>
        </div>
        <ChevronDown 
          className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`} 
          size={24}
        />
      </button>

      {/* Content */}
      <div 
        className={`transition-[max-height] duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1500px]' : 'max-h-0'}`}
      >
        <div className="p-5 pt-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="grid gap-6 mt-4">
            {item.sections.map((section, idx) => (
              <div key={idx} className="relative pl-5 border-l-4 border-gold-400">
                <h4 className="font-bold text-royal-900 dark:text-gold-500 text-base uppercase tracking-wide mb-2">
                  {section.title[language]}
                </h4>
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-base font-medium">
                  {section.content[language]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-royal-900/30 p-4 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <div>
              <span className="font-bold text-royal-800 dark:text-royal-300 text-base block md:inline mb-1 md:mb-0">
                {language === 'en' ? 'Summary: ' : 'सारांश: '}
              </span>
              <span className="text-base text-slate-700 dark:text-slate-300 italic">
                {item.summary[language]}
              </span>
            </div>
            <div className="text-xs text-slate-400 font-medium">
              Ref: {item.reference}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;