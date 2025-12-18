

import React, { useState, useEffect } from 'react';
import { ShieldCheck, HeartPulse, Sparkles, PlusCircle, MinusCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { PREVENTION_LIST } from '../constants';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { LocalizedString, MedicalItem } from '../types';
import GoBackButton from '../components/GoBackButton';
import SubNavStepper from '../components/SubNavStepper';
import { motion, AnimatePresence } from 'framer-motion';

interface PreventionCardProps {
  item: MedicalItem;
  isExpanded: boolean;
  onToggle: () => void;
}

const PreventionCard: React.FC<PreventionCardProps> = ({ item, isExpanded, onToggle }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  const impactConfig = {
    high: { 
      text: { en: 'High Impact', hi: 'उच्च प्रभाव' }, 
      color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300', 
      icon: ShieldCheck, 
      iconColor: 'text-emerald-600 dark:text-emerald-400' 
    },
    significant: { 
      text: { en: 'Significant Impact', hi: 'महत्वपूर्ण प्रभाव' }, 
      color: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300', 
      icon: HeartPulse, 
      iconColor: 'text-sky-600 dark:text-sky-400' 
    },
    supporting: { 
      text: { en: 'Supporting Habit', hi: 'सहायक आदत' }, 
      color: 'bg-slate-100 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300', 
      icon: PlusCircle, 
      iconColor: 'text-slate-500 dark:text-slate-400' 
    }
  };

  const currentImpact = item.impact && impactConfig[item.impact];
  const ImpactIcon = currentImpact?.icon;

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-900 shadow-2xl shadow-emerald-900/10 dark:shadow-emerald-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-emerald-600 dark:from-emerald-600 dark:to-emerald-800" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 group-hover:text-emerald-500'
          }`}>
            {item.icon && <item.icon size={26} className="transition-transform duration-500" />}
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-emerald-900 dark:text-emerald-100' : 'text-slate-900 dark:text-slate-100'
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
            ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20'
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
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-emerald-400 dark:border-emerald-600 z-10" />
                            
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
                            <div className="bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-800/50 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-200/20 rounded-bl-full pointer-events-none" />
                                <h4 className="font-bold text-sm text-emerald-800 dark:text-emerald-300 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Sparkles size={16} />
                                    {language === 'en' ? 'Start Today' : 'आज ही शुरू करें'}
                                </h4>
                                <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 font-medium leading-relaxed italic">
                                    "{item.startToday[language]}"
                                </p>
                            </div>
                        )}

                        {item.reducesRiskFor && item.reducesRiskFor.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                                    {language === 'en' ? 'Helps Prevent' : 'रोकथाम में मदद करता है'}
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {item.reducesRiskFor.map((cancer, idx) => (
                                        <span key={idx} className="text-sm font-bold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                            {cancer[language]}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row justify-end items-center gap-4 px-6 pb-8 pl-[5.5rem] relative">
                    <button 
                        onClick={(e) => { 
                            e.stopPropagation(); 
                            playTick(); 
                            const prompt = language === 'en' 
                                ? `Explain "${item.name.en}" and its prevention tips in simple terms.` 
                                : `"${item.name.hi}" और इसके रोकथाम के सुझावों को सरल शब्दों में समझाएँ।`;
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


const Prevention: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [pledged, setPledged] = useState(false);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['p1']));

  useEffect(() => {
    const previouslyPledged = localStorage.getItem('cancer_prevention_pledge') === 'true';
    if (previouslyPledged) {
      setPledged(true);
      setShowWelcomeBack(true);
    }
  }, []);

  const handlePledge = () => {
    playTick();
    localStorage.setItem('cancer_prevention_pledge', 'true');
    setPledged(true);
    setShowWelcomeBack(false);
  };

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
    setExpandedIds(new Set(PREVENTION_LIST.map(f => f.id)));
  };

  const handleCollapseAll = () => {
    playTick();
    setExpandedIds(new Set());
  };


  const pageTitle: LocalizedString = {
    en: 'Prevention & Wellness', 
    hi: 'रोकथाम और कल्याण'
  };
  const pageSubtitle: LocalizedString = {
    en: "Proactive steps to reduce your cancer risk and embrace a vibrant, healthier life.",
    hi: "कैंसर के खतरे को कम करने और एक जीवंत, स्वस्थ जीवन अपनाने के लिए सक्रिय कदम।"
  };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vw] bg-emerald-200/20 dark:bg-emerald-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] bg-lime-200/20 dark:bg-lime-900/10 rounded-full blur-[100px]" />
      </div>

      <PageHeader
        icon={HeartPulse}
        title={pageTitle}
        subtitle={pageSubtitle}
        bgClassName="bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-900"
        iconClassName="text-white/5"
      />
      <SubNavStepper />
      
      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />
        
        <div className="max-w-4xl mx-auto pt-8">
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {PREVENTION_LIST.length} {language === 'en' ? 'Tips' : 'सुझाव'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {PREVENTION_LIST.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.05} width="100%">
                        <PreventionCard
                          item={item}
                          isExpanded={expandedIds.has(item.id)}
                          onToggle={() => handleToggle(item.id)}
                        />
                    </Reveal>
                ))}
            </div>
        </div>
      </div>
      
      {/* Pledge Section */}
      <div className="container mx-auto px-4 pt-16 md:pt-24 pb-12 relative z-20">
         <div className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 p-10 md:p-14 rounded-[2.5rem] border border-white/10 shadow-2xl shadow-emerald-900/30 text-center text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 group-hover:scale-105 transition-transform duration-[20s]"></div>
            <Sparkles className="absolute top-10 left-10 text-emerald-400/20 w-32 h-32 animate-pulse" />
            <Sparkles className="absolute bottom-10 right-10 text-emerald-400/10 w-24 h-24 animate-pulse [animation-delay:1s]" />

            <div className="relative z-10 max-w-3xl mx-auto">
                {!pledged ? (
                <Reveal>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
                    {language === 'en' ? 'Your Pledge for a Healthier Tomorrow' : 'स्वस्थ कल के लिए आपकी प्रतिज्ञा'}
                    </h2>
                    <p className="text-emerald-100/80 text-lg md:text-xl leading-relaxed mb-10">
                    {language === 'en' ? "Commit to a proactive lifestyle. Every small step is a giant leap for your long-term health." : "एक सक्रिय जीवनशैली के लिए प्रतिबद्ध हों। हर छोटा कदम आपके दीर्घकालिक स्वास्थ्य के लिए एक बड़ी छलांग है।"}
                    </p>
                    <Button variant="secondary" onClick={handlePledge} className="px-10 py-5 text-lg shadow-xl shadow-emerald-900/50 hover:shadow-emerald-900/70 border-none bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400">
                    <ShieldCheck size={22} className="mr-2"/>
                    {language === 'en' ? 'I Pledge to Be Proactive' : 'मैं सक्रिय रहने की प्रतिज्ञा करता हूँ'}
                    </Button>
                </Reveal>
                ) : (
                <Reveal>
                    {showWelcomeBack ? (
                    <>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
                        {language === 'en' ? 'Welcome Back!' : 'वापसी पर स्वागत है!'}
                        </h2>
                        <p className="text-emerald-100/80 text-lg md:text-xl leading-relaxed mb-8">
                        {language === 'en' ? "It's inspiring to see you continuing your commitment to wellness." : "आपको कल्याण के प्रति अपनी प्रतिबद्धता जारी रखते हुए देखना प्रेरणादायक है।"}
                        </p>
                    </>
                    ) : (
                    <>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
                        {language === 'en' ? 'Thank You for Your Commitment!' : 'आपकी प्रतिबद्धता के लिए धन्यवाद!'}
                        </h2>
                        <p className="text-emerald-100/80 text-lg md:text-xl leading-relaxed mb-8">
                        {language === 'en' ? "Your health is your greatest wealth. Keep making positive choices every day." : "आपका स्वास्थ्य ही आपकी सबसे बड़ी संपत्ति है। हर दिन सकारात्मक चुनाव करना जारी रखें।"}
                        </p>
                    </>
                    )}
                    <div className="inline-flex items-center gap-3 px-8 py-4 text-lg font-bold text-emerald-300 bg-emerald-900/30 rounded-full border border-emerald-500/30 backdrop-blur-md">
                        <CheckCircle2 size={24} className="text-emerald-400"/>
                        <span>{language === 'en' ? 'Pledge Active' : 'प्रतिज्ञा सक्रिय'}</span>
                    </div>
                </Reveal>
                )}
            </div>
         </div>
      </div>
    </div>
  );
};

export default Prevention;