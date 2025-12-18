

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, ChevronDown, PlusCircle, MinusCircle, Zap, ShieldCheck, Smile, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { DIET_NUTRITION_LIST } from '../constants';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString, MedicalItem } from '../types';
import GoBackButton from '../components/GoBackButton';
import SubNavStepper from '../components/SubNavStepper';

interface DietCardProps {
  item: MedicalItem;
  isExpanded: boolean;
  onToggle: () => void;
}

const DietCard: React.FC<DietCardProps> = ({ item, isExpanded, onToggle }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  const impactConfig = {
    high: { 
      text: { en: 'High Impact', hi: 'उच्च प्रभाव' }, 
      color: 'bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300', 
      icon: Zap, 
      iconColor: 'text-lime-600 dark:text-lime-400' 
    },
    significant: { 
      text: { en: 'Significant', hi: 'महत्वपूर्ण' }, 
      color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300', 
      icon: ShieldCheck, 
      iconColor: 'text-orange-600 dark:text-orange-400' 
    },
    supporting: { 
      text: { en: 'Supporting', hi: 'सहायक' }, 
      color: 'bg-slate-100 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300', 
      icon: Smile, 
      iconColor: 'text-slate-500 dark:text-slate-400' 
    }
  };

  const currentImpact = item.impact && impactConfig[item.impact];
  const ImpactIcon = currentImpact?.icon;

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-lime-200 dark:border-lime-900 shadow-2xl shadow-lime-900/10 dark:shadow-lime-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-lime-300 dark:hover:border-lime-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-lime-400 to-orange-500 dark:from-lime-600 dark:to-orange-700" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-lime-100 dark:bg-lime-900/30 text-lime-600 dark:text-lime-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-lime-50 dark:group-hover:bg-lime-900/20 group-hover:text-lime-500'
          }`}>
            {item.icon && <item.icon size={26} className="transition-transform duration-500" />}
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-lime-900 dark:text-lime-100' : 'text-slate-900 dark:text-slate-100'
            }`}>
            {item.name[language]}
          </h3>
          <p className={`text-base font-medium leading-relaxed line-clamp-2 transition-colors duration-300 ${
                isExpanded ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}>
            {item.sections[0].content[language]}
          </p>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-lime-100 dark:bg-lime-900/50 text-lime-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-lime-50 dark:group-hover:bg-lime-900/20'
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

                    <div className="space-y-8">
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-lime-400 dark:border-lime-600 z-10" />
                            
                            {currentImpact && ImpactIcon && (
                                <div className={`inline-flex items-center gap-2 py-1.5 px-3 rounded-full text-xs font-bold mb-3 ${currentImpact.color}`}>
                                    <ImpactIcon size={14} className={currentImpact.iconColor} />
                                    <span>{currentImpact.text[language]}</span>
                                </div>
                            )}
                            
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.sections[0].content[language]}
                            </p>
                        </div>

                        {item.startToday && (
                            <div className="bg-orange-50 dark:bg-orange-900/20 p-5 rounded-2xl border border-orange-100 dark:border-orange-800/50 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-orange-200/20 rounded-bl-full pointer-events-none" />
                                <h4 className="font-bold text-sm text-orange-800 dark:text-orange-300 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Sparkles size={16} />
                                    {language === 'en' ? 'Quick Tip' : 'त्वरित सुझाव'}
                                </h4>
                                <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 font-medium leading-relaxed italic">
                                    "{item.startToday[language]}"
                                </p>
                            </div>
                        )}
                        
                        <p className="mt-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                            Ref: {item.reference}
                        </p>
                    </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row justify-end items-center gap-4 px-6 pb-8 pl-[5.5rem] relative">
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            playTick(); 
                            const prompt = language === 'en' 
                                ? `Explain "${item.name.en}" and its nutritional benefits in simple terms.` 
                                : `"${item.name.hi}" और इसके पोषण संबंधी लाभों को सरल शब्दों में समझाएँ।`;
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

const DietNutrition: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['d1']));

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
    setExpandedIds(new Set(DIET_NUTRITION_LIST.map(f => f.id)));
  };

  const handleCollapseAll = () => {
    playTick();
    setExpandedIds(new Set());
  };

  const pageTitle: LocalizedString = {
    en: 'Diet & Nutrition', 
    hi: 'आहार और पोषण'
  };
  const pageSubtitle: LocalizedString = {
    en: "Nourish your body to support healing and recovery. Practical advice for every step of your journey.",
    hi: "उपचार और रिकवरी का समर्थन करने के लिए अपने शरीर का पोषण करें। आपकी यात्रा के हर कदम के लिए व्यावहारिक सलाह।"
  };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-lime-200/20 dark:bg-lime-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] bg-orange-200/20 dark:bg-orange-900/10 rounded-full blur-[100px]" />
      </div>

      <PageHeader
        icon={Utensils}
        title={pageTitle}
        subtitle={pageSubtitle}
        bgClassName="bg-gradient-to-br from-lime-800 via-orange-900 to-slate-900"
        iconClassName="text-white/5"
      />
      <SubNavStepper />
      
      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />
        
        <div className="max-w-4xl mx-auto pt-8">
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {DIET_NUTRITION_LIST.length} {language === 'en' ? 'Insights' : 'जानकारियां'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-lime-600 dark:hover:text-lime-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-lime-600 dark:hover:text-lime-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {DIET_NUTRITION_LIST.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.05} width="100%">
                        <DietCard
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

export default DietNutrition;