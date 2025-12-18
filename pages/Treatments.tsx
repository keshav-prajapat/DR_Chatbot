

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, ChevronDown, PlusCircle, MinusCircle, BrainCircuit, Crosshair, HeartHandshake, CheckCircle2, BookOpen, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { TREATMENTS_LIST } from '../constants';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString, TreatmentItem, ContentSection } from '../types';
import GoBackButton from '../components/GoBackButton';
import ReaderMode from '../components/ReaderMode';
import SubNavStepper from '../components/SubNavStepper';
import Button from '../components/Button';

interface TreatmentCardProps {
  item: TreatmentItem;
  isExpanded: boolean;
  onToggle: () => void;
  onRead: () => void;
}

const TreatmentCard: React.FC<TreatmentCardProps> = ({ item, isExpanded, onToggle, onRead }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-teal-200 dark:border-teal-900 shadow-2xl shadow-teal-900/10 dark:shadow-teal-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-teal-400 to-teal-600 dark:from-teal-600 dark:to-teal-800" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/20 group-hover:text-teal-500'
          }`}>
            <item.icon size={26} className="transition-transform duration-500" />
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-teal-900 dark:text-teal-100' : 'text-slate-900 dark:text-slate-100'
            }`}>
            {item.name[language]}
          </h3>
          <p className={`text-base font-medium leading-relaxed line-clamp-2 transition-colors duration-300 ${
                isExpanded ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}>
            {item.description.howItWorks[language]}
          </p>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-teal-100 dark:bg-teal-900/50 text-teal-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/20'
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
                        {/* How It Works */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-teal-400 dark:border-teal-600 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <BrainCircuit size={16} className="text-teal-500 dark:text-teal-400" />
                                <h4 className="font-bold text-xs text-teal-700 dark:text-teal-300 uppercase tracking-widest">
                                    {language === 'en' ? 'Mechanism' : 'तंत्र'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.howItWorks[language]}
                            </p>
                        </div>

                        {/* Best For */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-400 dark:border-slate-500 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Crosshair size={16} className="text-slate-500 dark:text-slate-400" />
                                <h4 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                                    {language === 'en' ? "Indication" : 'संकेत'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.bestFor[language]}
                            </p>
                        </div>

                        {/* Experience */}
                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-gold-400 dark:border-gold-600 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <HeartHandshake size={16} className="text-gold-500 dark:text-gold-400" />
                                <h4 className="font-bold text-xs text-gold-700 dark:text-gold-300 uppercase tracking-widest">
                                    {language === 'en' ? 'Experience' : 'अनुभव'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.description.experience[language]}
                            </p>
                        </div>
                    </div>
                    
                    <div className="mt-10 flex flex-col sm:flex-row justify-end items-center gap-4">
                        <button 
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                playTick(); 
                                const prompt = language === 'en' 
                                    ? `Explain "${item.name.en}" and its mechanism in simple terms.` 
                                    : `"${item.name.hi}" और इसके तंत्र को सरल शब्दों में समझाएँ।`;
                                openAiAssistant(prompt); 
                            }} 
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                        >
                            <Sparkles size={18} />
                            <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); playTick(); onRead(); }} 
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 text-sm font-bold hover:bg-teal-100 dark:hover:bg-teal-900/40 transition-colors"
                        >
                            <BookOpen size={18} />
                            <span>{language === 'en' ? 'Read Full Guide' : 'पूरी गाइड पढ़ें'}</span>
                        </button>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Treatments: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['t1']));
  const [readingItem, setReadingItem] = useState<TreatmentItem | null>(null);
  const [hasContributed, setHasContributed] = useState(false);
  const [particleCount, setParticleCount] = useState(30);

  useEffect(() => {
    const savedContribution = localStorage.getItem('beacon_of_hope_contribution') === 'true';
    if (savedContribution) {
      setHasContributed(true);
      setParticleCount(prev => prev + 1); // User's particle is included
    }
  }, []);

  const handleContribute = () => {
    playTick();
    if (!hasContributed) {
      setHasContributed(true);
      setParticleCount(prev => prev + 1);
      localStorage.setItem('beacon_of_hope_contribution', 'true');
    }
  };

  const particles = useMemo(() => Array.from({ length: particleCount }).map((_, i) => ({
    id: i,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * -20,
    opacity: Math.random() * 0.5 + 0.1,
    isUserParticle: hasContributed && i === particleCount - 1
  })), [particleCount, hasContributed]);

  const transformTreatmentToReaderContent = (item: TreatmentItem | null): { title: LocalizedString; sections: ContentSection[] } | null => {
      if (!item) return null;
      return {
          title: item.name,
          sections: [
              { title: { en: 'How It Works', hi: 'यह कैसे काम करता है' }, content: item.description.howItWorks },
              { title: { en: 'Best For', hi: 'इसके लिए सर्वश्रेष्ठ' }, content: item.description.bestFor },
              { title: { en: 'Patient Experience', hi: 'रोगी का अनुभव' }, content: item.description.experience },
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
    setExpandedIds(new Set(TREATMENTS_LIST.map(f => f.id)));
  };

  const handleCollapseAll = () => {
    playTick();
    setExpandedIds(new Set());
  };

  const pageTitle: LocalizedString = { 
    en: 'Advanced Treatments', 
    hi: 'उन्नत उपचार' 
  };
  const pageSubtitle: LocalizedString = {
    en: "Leveraging state-of-the-art technology and research to create personalized, effective cancer treatment plans.",
    hi: "व्यक्तिगत, प्रभावी कैंसर उपचार योजनाएँ बनाने के लिए अत्याधुनिक तकनीक और अनुसंधान का लाभ उठाना।"
  };

  return (
    <>
      <AnimatePresence>
        {readingItem && (
          <ReaderMode 
            title={transformTreatmentToReaderContent(readingItem)?.title!}
            sections={transformTreatmentToReaderContent(readingItem)?.sections!}
            onClose={() => setReadingItem(null)} 
          />
        )}
      </AnimatePresence>
      <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        {/* Background Accents */}
        <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-teal-200/20 dark:bg-teal-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[20%] left-[-10%] w-[30vw] h-[30vw] bg-cyan-200/20 dark:bg-cyan-900/10 rounded-full blur-[100px]" />
        </div>

        <PageHeader
          icon={Atom}
          title={pageTitle}
          subtitle={pageSubtitle}
          bgClassName="bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900"
          iconClassName="text-white/5"
        />
        <SubNavStepper />

        <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-10">
          <GoBackButton />
          
          <div className="max-w-4xl mx-auto pt-8">
              {/* Controls */}
              <div className="flex justify-between items-center mb-8">
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                      {TREATMENTS_LIST.length} {language === 'en' ? 'Options' : 'विक विकल्प'}
                  </p>
                  <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                      <button 
                          onClick={handleExpandAll} 
                          className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                      >
                          <PlusCircle size={14} />
                          <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                      </button>
                      <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                      <button 
                          onClick={handleCollapseAll} 
                          className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                      >
                          <MinusCircle size={14} />
                          <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                      </button>
                  </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                  {TREATMENTS_LIST.map((item, index) => (
                      <Reveal key={item.id} delay={index * 0.05} width="100%">
                          <TreatmentCard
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
        
        {/* Beacon of Hope Section */}
        <div className="container mx-auto px-4 pt-16 md:pt-24 pb-12 relative z-20">
          <div className="bg-gradient-to-br from-slate-900 via-royal-950 to-slate-900 p-10 md:p-14 rounded-[2.5rem] border border-white/10 shadow-2xl shadow-royal-900/30 text-center text-white relative overflow-hidden group">
              <div className="absolute inset-0 h-full w-full pointer-events-none">
                {particles.map(p => (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                      left: p.x,
                      top: p.y,
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.isUserParticle ? '#fbbf24' : 'rgba(255, 255, 255, 0.7)',
                      boxShadow: p.isUserParticle ? '0 0 15px 2px #fbbf24' : 'none',
                      opacity: p.isUserParticle ? 1 : p.opacity,
                      zIndex: p.isUserParticle ? 10 : 1
                    }}
                    initial={{ y: '110%' }}
                    animate={{ y: ['110%', '-10%'] }}
                    transition={{
                      duration: p.duration,
                      delay: p.delay,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                ))}
              </div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <Reveal>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-gold-200 to-white">
                    {language === 'en' ? 'Beacon of Hope' : 'आशा का प्रकाश स्तंभ'}
                  </h2>
                  <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-10">
                    {language === 'en' ? "Every journey is unique, but hope is a shared light. Add your light to this beacon, a symbol of our collective strength." : "हर यात्रा अद्वितीय है, लेकिन आशा एक साझा प्रकाश है। इस प्रकाश स्तंभ में अपनी रोशनी जोड़ें, जो हमारी सामूहिक शक्ति का प्रतीक है।"}
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  {hasContributed ? (
                    <div className="inline-flex items-center gap-3 px-8 py-4 text-lg font-bold text-gold-300 bg-gold-900/20 rounded-full border border-gold-500/30 backdrop-blur-md">
                        <CheckCircle2 size={24} className="text-gold-400"/>
                        <span>{language === 'en' ? 'Thank you for sharing your strength' : 'अपनी शक्ति साझा करने के लिए धन्यवाद'}</span>
                    </div>
                  ) : (
                    <Button variant="secondary" onClick={handleContribute} className="px-10 py-5 text-lg shadow-xl shadow-gold-500/20 hover:shadow-gold-500/40 border-none bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400">
                      <Sparkles size={22} className="mr-2"/>
                      {language === 'en' ? 'Add Your Light' : 'अपनी रोशनी जोड़ें'}
                    </Button>
                  )}
                </Reveal>
              </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Treatments;