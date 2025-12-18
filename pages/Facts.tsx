

import React, { useState } from 'react';
import { Lightbulb, ChevronDown, PlusCircle, MinusCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { CANCER_FACTS } from '../constants';
import Reveal from '../components/Reveal';
import { FactItem, LocalizedString } from '../types';
import PageHeader from '../components/PageHeader';
import GoBackButton from '../components/GoBackButton';
import SubNavStepper from '../components/SubNavStepper';
import { motion, AnimatePresence } from 'framer-motion';

interface FactCardProps {
  item: FactItem;
  isExpanded: boolean;
  onToggle: () => void;
}

const FactCard: React.FC<FactCardProps> = ({ item, isExpanded, onToggle }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  const impactConfig = {
    prevention: {
      text: { en: 'Prevention Insight', hi: 'बचाव अंतर्दृष्टि' },
      color: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      icon: ShieldCheck,
      iconColor: 'text-green-600 dark:text-green-400'
    },
    discovery: {
      text: { en: 'Scientific Discovery', hi: 'वैज्ञानिक खोज' },
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      icon: Lightbulb,
      iconColor: 'text-blue-600 dark:text-blue-400'
    },
    hope: {
      text: { en: 'Hope & Progress', hi: 'आशा और प्रगति' },
      color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
      icon: Sparkles,
      iconColor: 'text-amber-600 dark:text-amber-400'
    },
  };

  const currentImpact = item.impact && impactConfig[item.impact];
  const ImpactIcon = currentImpact?.icon;

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-900 shadow-2xl shadow-amber-900/10 dark:shadow-amber-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-400 to-amber-600 dark:from-amber-600 dark:to-amber-800" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20 group-hover:text-amber-500'
          }`}>
            {item.icon && <item.icon size={26} className="transition-transform duration-500" />}
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-amber-900 dark:text-amber-100' : 'text-slate-900 dark:text-slate-100'
            }`}>
            {item.question[language]}
          </h3>
           {currentImpact && ImpactIcon && (
             <div className={`inline-flex items-center gap-2 py-1 px-3 rounded-full text-xs font-bold transition-opacity duration-300 self-start ${isExpanded ? 'opacity-100' : 'opacity-80'} ${currentImpact.color}`}>
               <ImpactIcon size={12} className={currentImpact.iconColor} />
               <span>{currentImpact.text[language]}</span>
             </div>
          )}
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-amber-50 dark:group-hover:bg-amber-900/20'
        }`}>
          <ChevronDown size={22} />
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
                <div className="px-6 pb-8 pt-2 pl-[5.5rem] relative">
                    {/* Connector Line */}
                    <div className="absolute left-[3.5rem] top-0 bottom-8 w-px bg-slate-200 dark:bg-slate-800 border-l border-dashed border-slate-300 dark:border-slate-700 opacity-50" />

                    <div className="max-w-none text-slate-700 dark:text-slate-200 leading-relaxed font-medium text-base md:text-lg mb-6">
                        <p>{item.answer[language]}</p>
                    </div>

                    {item.takeaway && (
                        <div className="bg-amber-50 dark:bg-amber-900/20 p-5 rounded-2xl border border-amber-100 dark:border-amber-800/50 relative overflow-hidden">
                            <h4 className="font-bold text-sm text-amber-800 dark:text-amber-300 uppercase tracking-widest mb-2">
                                {language === 'en' ? 'Key Takeaway' : 'मुख्य सीख'}
                            </h4>
                            <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 font-medium leading-relaxed italic">
                                "{item.takeaway[language]}"
                            </p>
                        </div>
                    )}
                    
                    <p className="mt-6 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right">
                        Ref: {item.reference}
                    </p>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row justify-end items-center gap-4 px-6 pb-8 pl-[5.5rem] relative">
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            playTick(); 
                            const prompt = language === 'en' 
                                ? `Explain the fact: "${item.question.en}" in simple terms.` 
                                : `तथ्य की व्याख्या करें: "${item.question.hi}" सरल शब्दों में।`;
                            openAiAssistant(prompt); 
                        }} 
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                    >
                        <Sparkles size={18} />
                        <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                    </button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const Facts: React.FC = () => {
    const { language, playTick } = useAppContext();
    const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['fact-1']));
  
    const handleToggle = (id: string) => {
      playTick();
      setExpandedIds(prev => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        return newSet;
      });
    };

    const handleExpandAll = () => {
        playTick();
        setExpandedIds(new Set(CANCER_FACTS.map(f => f.id)));
    };

    const handleCollapseAll = () => {
        playTick();
        setExpandedIds(new Set());
    };
    
    const pageTitle: LocalizedString = { 
        en: 'Surprising Cancer Facts', 
        hi: 'कैंसर के आश्चर्यजनक तथ्य' 
    };
    const pageSubtitle: LocalizedString = {
        en: "Uncover fascinating and little-known truths about cancer, science, and the natural world.",
        hi: "कैंसर, विज्ञान और प्राकृतिक दुनिया के बारे में आकर्षक और अल्पज्ञात सत्यों को उजागर करें।"
    };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-amber-200/20 dark:bg-amber-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] bg-orange-200/20 dark:bg-orange-900/10 rounded-full blur-[100px]" />
      </div>

      <PageHeader
        icon={Lightbulb}
        title={pageTitle}
        subtitle={pageSubtitle}
        bgClassName="bg-gradient-to-br from-amber-600 via-amber-700 to-slate-900"
        iconClassName="text-white/10"
      />
      <SubNavStepper />
      
      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />
        <div className="max-w-7xl mx-auto pt-8">
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {CANCER_FACTS.length} {language === 'en' ? 'Facts' : 'तथ्य'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                {CANCER_FACTS.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.04} width="100%">
                        <FactCard 
                            item={item} 
                            isExpanded={expandedIds.has(item.id)}
                            onToggle={() => handleToggle(item.id)}
                        />
                    </Reveal>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Facts;