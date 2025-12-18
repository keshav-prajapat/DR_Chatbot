

import React, { useState } from 'react';
import { ShieldX, ChevronDown, PlusCircle, MinusCircle, Shield, CheckCircle2, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { CANCER_MYTHS } from '../constants';
import Reveal from '../components/Reveal';
import { FactItem, LocalizedString } from '../types';
import PageHeader from '../components/PageHeader';
import GoBackButton from '../components/GoBackButton';
import SubNavStepper from '../components/SubNavStepper';
import { motion, AnimatePresence } from 'framer-motion';

interface MythCardProps {
  item: FactItem;
  isExpanded: boolean;
  onToggle: () => void;
}

const MythCard: React.FC<MythCardProps> = ({ item, isExpanded, onToggle }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  const harmConfig = {
    low: {
      text: { en: 'Low Harm', hi: 'कम हानिकारक' },
      color: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      iconColor: 'text-green-600 dark:text-green-400'
    },
    medium: {
      text: { en: 'Medium Harm', hi: 'मध्यम हानिकारक' },
      color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
      iconColor: 'text-yellow-600 dark:text-yellow-400'
    },
    high: {
      text: { en: 'Dangerous', hi: 'खतरनाक' },
      color: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
      iconColor: 'text-red-600 dark:text-red-400'
    },
  };
  
  const currentHarm = item.harmfulness && harmConfig[item.harmfulness];

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-purple-200 dark:border-purple-900 shadow-2xl shadow-purple-900/10 dark:shadow-purple-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-purple-600 dark:from-purple-600 dark:to-purple-800" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20 group-hover:text-purple-500'
          }`}>
            {item.icon && <item.icon size={26} className="transition-transform duration-500" />}
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <div className="flex flex-col gap-2">
            <h3 className={`text-xl font-bold mb-1 transition-colors duration-300 ${
                  isExpanded ? 'text-purple-900 dark:text-purple-100' : 'text-slate-900 dark:text-slate-100'
              }`}>
              {item.question[language]}
            </h3>
             {currentHarm && (
               <div className={`inline-flex items-center gap-2 py-1 px-3 rounded-full text-xs font-bold transition-opacity duration-300 self-start ${isExpanded ? 'opacity-100' : 'opacity-80'} ${currentHarm.color}`}>
                 <Shield size={12} className={currentHarm.iconColor} />
                 <span>{currentHarm.text[language]}</span>
               </div>
            )}
          </div>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-purple-50 dark:group-hover:bg-purple-900/20'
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

                    <div className="relative">
                        <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-green-500 z-10" />
                        
                        <div className="flex items-center gap-2 mb-3">
                            <CheckCircle2 size={18} className="text-green-500" />
                            <h4 className="font-bold text-xs text-green-600 dark:text-green-400 uppercase tracking-widest">
                                {language === 'en' ? 'The Reality' : 'वास्तविकता'}
                            </h4>
                        </div>
                        
                        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                            <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                                {item.answer[language]}
                            </p>
                        </div>
                    </div>
                    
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
                                ? `Explain the myth: "${item.question.en}" and its reality in simple terms.` 
                                : `मिथक की व्याख्या करें: "${item.question.hi}" और इसकी वास्तविकता सरल शब्दों में।`;
                            openAiAssistant(prompt); 
                        }} 
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0.5 shadow-sm hover:shadow-md"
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


const Myths: React.FC = () => {
    const { language, playTick } = useAppContext();
    const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['m1']));
  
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
        setExpandedIds(new Set(CANCER_MYTHS.map(f => f.id)));
    };

    const handleCollapseAll = () => {
        playTick();
        setExpandedIds(new Set());
    };
    
    const pageTitle: LocalizedString = { 
        en: 'Debunking Cancer Myths', 
        hi: 'कैंसर के मिथकों का भंडाफोड़' 
    };
    const pageSubtitle: LocalizedString = {
        en: "Separating fact from fiction. Explore common misconceptions about cancer and learn the truth behind them.",
        hi: "तथ्य को कल्पना से अलग करना। कैंसर के बारे में आम गलतफहमियों का अन्वेषण करें और उनके पीछे की सच्चाई जानें।"
    };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
       {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] left-[-10%] w-[30vw] h-[30vw] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px]" />
      </div>

       <PageHeader
        icon={ShieldX}
        title={pageTitle}
        subtitle={pageSubtitle}
        bgClassName="bg-gradient-to-br from-purple-800 via-indigo-900 to-slate-900"
        iconClassName="text-white/5"
      />
      <SubNavStepper />
      
      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />
        <div className="max-w-7xl mx-auto pt-8">
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {CANCER_MYTHS.length} {language === 'en' ? 'Myths' : 'मिथक'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-purple-700 dark:hover:text-purple-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-purple-700 dark:hover:text-purple-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                {CANCER_MYTHS.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.04} width="100%">
                        <MythCard 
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

export default Myths;