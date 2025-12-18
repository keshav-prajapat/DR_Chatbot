

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ChevronDown, PlusCircle, MinusCircle, Info, Target, Smile, BookOpen, MessageCircleQuestion, X, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { INVESTIGATIONS_LIST } from '../constants';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString, InvestigationItem, ContentSection } from '../types';
import GoBackButton from '../components/GoBackButton';
import ReaderMode from '../components/ReaderMode';
import SubNavStepper from '../components/SubNavStepper';

interface InvestigationCardProps {
  item: InvestigationItem;
  isExpanded: boolean;
  onToggle: () => void;
  onRead: () => void;
}

const InvestigationCard: React.FC<InvestigationCardProps> = ({ item, isExpanded, onToggle, onRead }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-gold-200 dark:border-gold-800 shadow-2xl shadow-gold-900/10 dark:shadow-gold-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-gold-300 dark:hover:border-gold-700 hover:shadow-lg'
        }`}
        layout
    >
        {isExpanded && (
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-gold-400 to-gold-600 dark:from-gold-600 dark:to-gold-800" />
        )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-gold-100 dark:bg-gold-900/30 text-gold-600 dark:text-gold-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-gold-50 dark:group-hover:bg-gold-900/20 group-hover:text-gold-500'
          }`}>
            <item.icon size={26} className="transition-transform duration-500" />
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-slate-900 dark:text-white' : 'text-slate-800 dark:text-slate-100'
            }`}>
            {item.name[language]}
          </h3>
          <p className={`text-base font-medium leading-relaxed line-clamp-2 transition-colors duration-300 ${
                isExpanded ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}>
            {item.description.what[language]}
          </p>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-gold-100 dark:bg-gold-900/50 text-gold-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-gold-50 dark:group-hover:bg-gold-900/20'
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
                        {/* What It Is */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-400 dark:border-slate-500 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Info size={16} className="text-slate-500 dark:text-slate-400" />
                                <h4 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                                    {language === 'en' ? 'What It Is' : 'यह क्या है'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.what[language]}
                            </p>
                        </div>

                        {/* Why It's Done */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-gold-400 dark:border-gold-600 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Target size={16} className="text-gold-500 dark:text-gold-400" />
                                <h4 className="font-bold text-xs text-gold-700 dark:text-gold-300 uppercase tracking-widest">
                                    {language === 'en' ? "Why It's Done" : 'यह क्यों किया जाता है'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.why[language]}
                            </p>
                        </div>

                        {/* How It Feels */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-400 dark:border-slate-500 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Smile size={16} className="text-slate-500 dark:text-slate-400" />
                                <h4 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                                    {language === 'en' ? 'Patient Comfort' : 'रोगी का आराम'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.how[language]}
                            </p>
                        </div>
                    </div>
                    
                    <div className="mt-10 flex flex-col sm:flex-row justify-end items-center gap-4">
                        <button 
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                playTick(); 
                                const prompt = language === 'en' 
                                    ? `Explain "${item.name.en}" and what to expect during it, in simple terms.` 
                                    : `"${item.name.hi}" और इसके दौरान क्या उम्मीद करें, सरल शब्दों में समझाएँ।`;
                                openAiAssistant(prompt); 
                            }} 
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                        >
                            <Sparkles size={18} />
                            <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); playTick(); onRead(); }} 
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            <BookOpen size={18} />
                            <span>{language === 'en' ? 'Read Full Details' : 'पूर्ण विवरण पढ़ें'}</span>
                        </button>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


const Investigations: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['inv1']));
  const [readingItem, setReadingItem] = useState<InvestigationItem | null>(null);
  const [selectedTest, setSelectedTest] = useState('');
  const [lastViewedTest, setLastViewedTest] = useState('');

  useEffect(() => {
    const savedTest = localStorage.getItem('last_viewed_investigation');
    if (savedTest) {
      setLastViewedTest(savedTest);
    }
  }, []);

  const handleTestSelection = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const testId = e.target.value;
    setSelectedTest(testId);
    if (testId) {
      localStorage.setItem('last_viewed_investigation', testId);
      setLastViewedTest(testId);
    }
  };

  const selectedTestItem = INVESTIGATIONS_LIST.find(item => item.id === selectedTest);

  const transformInvestigationToReaderContent = (item: InvestigationItem | null): { title: LocalizedString; sections: ContentSection[] } | null => {
      if (!item) return null;
      return {
          title: item.name,
          sections: [
              { title: { en: 'What It Is', hi: 'यह क्या है' }, content: item.description.what },
              { title: { en: "Why It's Done", hi: 'यह क्यों किया जाता है' }, content: item.description.why },
              { title: { en: 'How It Feels', hi: 'यह कैसा लगता है' }, content: item.description.how },
              { title: { en: 'Reassurance', hi: 'आश्वासन' }, content: item.description.reassurance || { en: '', hi: '' } },
          ]
      }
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
    setExpandedIds(new Set(INVESTIGATIONS_LIST.map(f => f.id)));
  };

  const handleCollapseAll = () => {
    playTick();
    setExpandedIds(new Set());
  };

  const pageTitle: LocalizedString = { 
    en: 'Diagnostic Investigations', 
    hi: 'नैदानिक जांच' 
  };
  const pageSubtitle: LocalizedString = { 
    en: "Understanding the tests that provide clarity and guide your personalized treatment plan.",
    hi: "उन परीक्षणों को समझना जो स्पष्टता प्रदान करते हैं और आपकी व्यक्तिगत उपचार योजना का मार्गदर्शन करते हैं।"
  };

  return (
    <>
      <AnimatePresence>
        {readingItem && (
          <ReaderMode 
            title={transformInvestigationToReaderContent(readingItem)?.title!}
            sections={transformInvestigationToReaderContent(readingItem)?.sections!}
            onClose={() => setReadingItem(null)} 
          />
        )}
      </AnimatePresence>
      <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        {/* Background Accents */}
        <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-[30%] left-[-10%] w-[40vw] h-[40vw] bg-slate-200/30 dark:bg-slate-800/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] bg-gold-200/10 dark:bg-gold-900/10 rounded-full blur-[120px]" />
        </div>

        <PageHeader
          icon={FlaskConical}
          title={pageTitle}
          subtitle={pageSubtitle}
          bgClassName="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
          iconClassName="text-white/5"
        />
        <SubNavStepper />

        <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
          <GoBackButton />
          
          {/* Controls */}
          <div className="max-w-4xl mx-auto pt-8">
              <div className="flex justify-between items-center mb-8">
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                      {INVESTIGATIONS_LIST.length} {language === 'en' ? 'Tests Available' : 'परीक्षण उपलब्ध'}
                  </p>
                  <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                      <button 
                          onClick={handleExpandAll} 
                          className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                      >
                          <PlusCircle size={14} />
                          <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                      </button>
                      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                      <button 
                          onClick={handleCollapseAll} 
                          className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
                      >
                          <MinusCircle size={14} />
                          <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                      </button>
                  </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                  {INVESTIGATIONS_LIST.map((item, index) => (
                      <Reveal key={item.id} delay={index * 0.05} width="100%">
                          <InvestigationCard
                            item={item}
                            isExpanded={expandedIds.has(item.id)}
                            onToggle={() => handleToggle(item.id)}
                            onRead={() => setReadingItem(item)}
                          />
                      </Reveal>
                  ))}
              </div>
          </div>
        </div>
        
        {/* Demystify Section */}
        <div className="container mx-auto px-4 pt-16 md:pt-24 pb-12 md:pb-20 relative z-10">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none overflow-hidden relative">
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gold-100 to-transparent dark:from-gold-900/10 rounded-bl-full opacity-50" />
             
             <div className="p-10 md:p-16 text-center max-w-4xl mx-auto relative z-10">
                <Reveal>
                  <div className="inline-flex items-center justify-center p-3 bg-gold-100 dark:bg-gold-900/30 rounded-2xl mb-6 text-gold-600 dark:text-gold-400">
                      <MessageCircleQuestion size={32} />
                  </div>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-slate-900 dark:text-white">
                    {language === 'en' ? 'Demystify a Test' : 'एक परीक्षण को समझें'}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed md:text-xl mb-10 max-w-2xl mx-auto">
                    {language === 'en' ? "Feeling anxious about an upcoming procedure? Select it below for a calming, simplified explanation." : "आगामी प्रक्रिया को लेकर चिंतित महसूस कर रहे हैं? एक शांत, सरलीकृत व्याख्या के लिए नीचे इसे चुनें।"}
                  </p>
                </Reveal>
                
                <Reveal delay={0.1}>
                  <div className="relative max-w-md mx-auto group">
                      <select
                        value={selectedTest}
                        onChange={handleTestSelection}
                        className="w-full pl-8 pr-12 py-5 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-medium shadow-inner border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-4 focus:ring-gold-500/20 transition-all appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/80"
                      >
                        <option value="">{language === 'en' ? 'Select a test...' : 'एक परीक्षण चुनें...'}</option>
                        {INVESTIGATIONS_LIST.map(item => (
                            <option key={item.id} value={item.id}>{item.name[language]}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-gold-500 transition-colors" size={24} />
                  </div>
                </Reveal>

                <AnimatePresence mode="wait">
                {selectedTestItem?.description.reassurance && (
                  <motion.div
                    key={selectedTest}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="mt-10 text-left"
                  >
                    <div className="bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-gold-500" />
                        <h4 className="font-bold text-gold-600 dark:text-gold-400 uppercase tracking-widest mb-3 text-sm">
                            {language === 'en' ? 'Reassurance' : 'आश्वासन'}
                        </h4>
                        <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200 font-serif leading-relaxed">
                            "{selectedTestItem.description.reassurance[language]}"
                        </p>
                        <div className="mt-6 flex justify-end">
                            <button 
                                onClick={() => { setSelectedTest(''); playTick(); }}
                                className="text-sm font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors flex items-center gap-1"
                            >
                                {language === 'en' ? 'Clear' : 'साफ़ करें'} <X size={14} />
                            </button>
                        </div>
                    </div>
                  </motion.div>
                )}
                </AnimatePresence>
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Investigations;