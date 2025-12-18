
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, PlusCircle, MinusCircle, Info, ShieldAlert, Stethoscope, Lightbulb, BookOpen, Notebook, Save, CheckCircle, X, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { SYMPTOMS_LIST, UI_TEXT } from '../constants';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString, MedicalItem, ContentSection } from '../types';
import GoBackButton from '../components/GoBackButton';
import ReaderMode from '../components/ReaderMode';
import SubNavStepper from '../components/SubNavStepper';
import Button from '../components/Button';

interface SymptomCardProps {
    item: MedicalItem;
    isExpanded: boolean;
    onToggle: () => void;
    onRead: () => void;
}

const SymptomCard: React.FC<SymptomCardProps> = ({ item, isExpanded, onToggle, onRead }) => {
    const { language, playTick } = useAppContext();
    const { openAiAssistant } = useAiAssistant();
    const { icon: Icon } = item;

    return (
        <motion.div 
            className={`rounded-2xl border transition-all duration-500 overflow-hidden relative ${
                isExpanded 
                ? 'bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-900 shadow-2xl shadow-rose-900/10 dark:shadow-rose-900/20' 
                : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-700 hover:shadow-lg'
            }`}
            layout
        >
            {isExpanded && (
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-rose-400 to-rose-600 dark:from-rose-600 dark:to-rose-800" />
            )}
            
            <button 
                onClick={onToggle} 
                className="w-full flex items-start text-left p-6 gap-6 relative z-10" 
                aria-expanded={isExpanded}
            >
                {Icon && (
                    <div className="flex-shrink-0 pt-1">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                            isExpanded 
                            ? 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rotate-[-6deg] shadow-inner' 
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-rose-50 dark:group-hover:bg-rose-900/20 group-hover:text-rose-500'
                        }`}>
                            <Icon size={26} className="transition-transform duration-500" />
                        </div>
                    </div>
                )}
                <div className="flex-1 min-w-0">
                    <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                        isExpanded ? 'text-rose-900 dark:text-rose-100' : 'text-slate-900 dark:text-slate-100'
                    }`}>
                        {item.name[language]}
                    </h3>
                    <p className={`text-base font-medium leading-relaxed transition-colors duration-300 ${
                        isExpanded ? 'text-slate-700 dark:text-slate-300 line-clamp-none' : 'text-slate-500 dark:text-slate-400 line-clamp-2'
                    }`}>
                        {item.sections[0].content[language]}
                    </p>
                </div>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isExpanded 
                    ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-600 rotate-180' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-rose-50 dark:group-hover:bg-rose-900/20'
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
                                {item.sections.slice(1).map((section, idx) => {
                                    const icons = [ShieldAlert, Stethoscope, Lightbulb];
                                    const SectionIcon = icons[idx % icons.length];
                                    return (
                                        <div key={idx} className="relative">
                                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-rose-300 dark:border-rose-700 z-10" />
                                            
                                            <div className="flex items-center gap-2 mb-2">
                                                <SectionIcon size={16} className="text-rose-500 dark:text-rose-400" />
                                                <h4 className="font-bold text-xs text-rose-700 dark:text-rose-300 uppercase tracking-widest">
                                                    {section.title[language]}
                                                </h4>
                                            </div>
                                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                                {section.content[language]}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                            
                            <div className="mt-10 flex flex-col sm:flex-row justify-end items-center gap-4">
                                <button 
                                    onClick={(e) => { 
                                        e.stopPropagation(); 
                                        playTick(); 
                                        const prompt = language === 'en' 
                                            ? `Explain "${item.name.en}" and its symptoms in simple terms.` 
                                            : `"${item.name.hi}" और उसके लक्षणों को सरल शब्दों में समझाएँ।`;
                                        openAiAssistant(prompt); 
                                    }} 
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                                >
                                    <Sparkles size={18} />
                                    <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                                </button>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); playTick(); onRead(); }} 
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-sm font-bold hover:bg-rose-100 dark:hover:bg-rose-900/40 transition-colors"
                                >
                                    <BookOpen size={18} />
                                    <span>{language === 'en' ? 'Open Reader Mode' : 'रीडर मोड खोलें'}</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Symptoms: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(SYMPTOMS_LIST.length > 0 ? [SYMPTOMS_LIST[0].id] : []));
  const [readingItem, setReadingItem] = useState<MedicalItem | null>(null);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [logContent, setLogContent] = useState('');
  const [hasExistingLog, setHasExistingLog] = useState(false);

  useEffect(() => {
    const savedLog = localStorage.getItem('health_log_entries');
    if (savedLog) {
      setLogContent(savedLog);
      setHasExistingLog(true);
    }
  }, []);

  const handleSaveLog = () => {
    playTick();
    localStorage.setItem('health_log_entries', logContent);
    setHasExistingLog(true);
    setIsLogOpen(false);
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

  const filteredList = SYMPTOMS_LIST.filter(item => {
    const searchMatch = searchTerm === '' ||
      item.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name.en.toLowerCase().includes(searchTerm.toLowerCase());
    return searchMatch;
  });

  const handleExpandAll = () => {
    playTick();
    setExpandedIds(new Set(filteredList.map(f => f.id)));
  };

  const handleCollapseAll = () => {
    playTick();
    setExpandedIds(new Set());
  };

  const pageTitle: LocalizedString = { 
    en: 'Understanding Symptoms', 
    hi: 'लक्षणों को समझना' 
  };
  const pageSubtitle: LocalizedString = {
    en: "Recognizing early signs is crucial. Explore common symptoms associated with various cancers.",
    hi: "प्रारंभिक संकेतों को पहचानना महत्वपूर्ण है। विभिन्न कैंसर से जुड़े सामान्य लक्षणों का अन्वेषण करें।"
  };

  return (
    <>
      <AnimatePresence>
        {readingItem && (
          <ReaderMode 
            title={readingItem.name}
            sections={readingItem.sections}
            onClose={() => setReadingItem(null)} 
          />
        )}
        {isLogOpen && (
           <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[120] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setIsLogOpen(false)}
            >
              <motion.div
                initial={{ y: 50, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 50, opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="w-full max-w-2xl bg-white dark:bg-slate-950 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                <header className="flex-shrink-0 p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-3">
                      <Notebook className="text-gold-500" size={28} />
                      <span>{language === 'en' ? 'Private Health Log' : 'निजी स्वास्थ्य लॉग'}</span>
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 ml-10">
                        {language === 'en' ? 'Saved securely in your browser.' : 'आपके ब्राउज़र में सुरक्षित रूप से सहेजा गया।'}
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsLogOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </header>
                <div className="p-6 flex-grow bg-white dark:bg-slate-950">
                  <textarea
                    value={logContent}
                    onChange={(e) => setLogContent(e.target.value)}
                    placeholder={language === 'en' ? 'Note down symptoms, dates, and feelings... (e.g., "July 20th - persistent cough, feeling very tired.")' : 'लक्षण, तिथियां और भावनाएं नोट करें... (उदाहरण, "20 जुलाई - लगातार खांसी, बहुत थकान महसूस हो रही है।")'}
                    className="w-full h-64 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl text-lg text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 resize-none leading-relaxed font-medium"
                  />
                </div>
                <footer className="flex-shrink-0 p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {language === 'en' ? 'Local Storage Only' : 'केवल स्थानीय भंडारण'}
                  </span>
                  <Button onClick={handleSaveLog} variant="primary" className="shadow-lg shadow-gold-500/20">
                    <Save size={18} />
                    {language === 'en' ? 'Save Log' : 'लॉग सहेजें'}
                  </Button>
                </footer>
              </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
      <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        {/* Background Accents */}
        <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-[10%] left-[-10%] w-[30vw] h-[30vw] bg-rose-200/20 dark:bg-rose-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[10%] right-[-10%] w-[30vw] h-[30vw] bg-gold-200/20 dark:bg-gold-900/10 rounded-full blur-[100px]" />
        </div>

        <PageHeader
          icon={ShieldAlert}
          title={pageTitle}
          subtitle={pageSubtitle}
          bgClassName="bg-gradient-to-br from-rose-900 via-rose-800 to-slate-900"
          iconClassName="text-white/10"
        />
        <SubNavStepper />
        
        <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
          <GoBackButton />
          
          {/* Search Section */}
          <div className="mb-10 md:mb-14">
              <Reveal width="100%">
                  <div className="relative max-w-3xl mx-auto">
                      <div className="absolute inset-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl rounded-full shadow-2xl transform scale-y-110" />
                      <div className="relative flex items-center">
                        <Search className="absolute left-6 text-slate-400 dark:text-slate-500 pointer-events-none" size={24} />
                        <input 
                            type="text"
                            placeholder={UI_TEXT.searchPlaceholder[language]}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-16 pr-14 py-5 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-medium shadow-xl border border-white/50 dark:border-slate-700/50 focus:outline-none focus:ring-4 focus:ring-rose-500/20 transition-all placeholder:text-slate-400"
                        />
                        {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')}
                                className="absolute right-6 p-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
                            >
                                <X size={16} />
                            </button>
                        )}
                      </div>
                  </div>
              </Reveal>
          </div>

          <div className="max-w-5xl mx-auto">
            {/* Controls */}
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {filteredList.length} {language === 'en' ? 'Results' : 'परिणाम'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            {/* List */}
              {filteredList.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6">
                      {filteredList.map((item, index) => (
                          <Reveal key={item.id} delay={index * 0.05} width="100%">
                              <SymptomCard 
                                  item={item} 
                                  isExpanded={expandedIds.has(item.id)}
                                  onToggle={() => handleToggle(item.id)}
                                  onRead={() => setReadingItem(item)}
                              />
                          </Reveal>
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-32 bg-white/50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
                      <Search className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-serif font-bold text-slate-800 dark:text-slate-200 mb-2">
                          {language === 'en' ? 'No Symptoms Found' : 'कोई लक्षण नहीं मिला'}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400">
                          {language === 'en' ? `No matches for "${searchTerm}". Try a different term.` : `"${searchTerm}" के लिए कोई मेल नहीं। एक अलग शब्द का प्रयास करें।`}
                      </p>
                      <button 
                        onClick={() => setSearchTerm('')}
                        className="mt-6 text-rose-600 dark:text-rose-400 font-bold hover:underline"
                      >
                        {language === 'en' ? 'Clear Search' : 'खोज साफ़ करें'}
                      </button>
                  </div>
              )}
          </div>
        </div>
      </div>
      
       {/* Health Log CTA */}
      <div className="container mx-auto px-4 mt-8 md:mt-16 pb-12 relative z-20">
        <div className="bg-gradient-to-br from-rose-950 via-slate-900 to-rose-950 p-10 md:p-14 rounded-[2.5rem] border border-white/10 shadow-2xl shadow-rose-900/30 text-center text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 group-hover:scale-105 transition-transform duration-[20s]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            <Notebook className="absolute top-10 left-10 text-white/5 w-32 h-32 rotate-[-12deg]" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <Reveal>
                {hasExistingLog ? (
                    <>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/30 text-sm font-bold uppercase tracking-wider mb-6">
                        <CheckCircle size={16} />
                        {language === 'en' ? 'Log Active' : 'लॉग सक्रिय'}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
                        {language === 'en' ? 'Your Health Journey' : 'आपकी स्वास्थ्य यात्रा'}
                    </h2>
                    <p className="text-rose-100/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
                        {language === 'en' ? "Continue tracking your observations. Detailed notes are a powerful tool for your doctor." : "अपनी टिप्पणियों को ट्रैक करना जारी रखें। विस्तृत नोट्स आपके डॉक्टर के लिए एक शक्तिशाली उपकरण हैं।"}
                    </p>
                    <Button variant="secondary" onClick={() => setIsLogOpen(true)} className="px-10 py-5 text-lg shadow-xl shadow-rose-900/50 hover:shadow-rose-900/70 border-none bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-400 hover:to-orange-400">
                        <Notebook size={22} className="mr-2"/>
                        {language === 'en' ? 'Update Private Log' : 'निजी लॉग अपडेट करें'}
                    </Button>
                    </>
                ) : (
                    <>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white leading-tight">
                        {language === 'en' ? 'Noticing Something New?' : 'कुछ नया महसूस कर रहे हैं?'}
                    </h2>
                    <p className="text-rose-100/80 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
                        {language === 'en' ? "Don't rely on memory alone. Keep a private, secure log of your symptoms to discuss with Dr. Rathore." : "अकेले स्मृति पर भरोसा न करें। डॉ. राठौड़ के साथ चर्चा करने के लिए अपने लक्षणों का एक निजी, सुरक्षित लॉग रखें।"}
                    </p>
                    <Button variant="secondary" onClick={() => setIsLogOpen(true)} className="px-10 py-5 text-lg shadow-xl shadow-rose-900/50 hover:shadow-rose-900/70 border-none bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-400 hover:to-orange-400">
                        <Notebook size={22} className="mr-2"/>
                        {language === 'en' ? 'Start Health Log' : 'स्वास्थ्य लॉग शुरू करें'}
                    </Button>
                    </>
                )}
                </Reveal>
            </div>
         </div>
      </div>
    </>
  );
};

export default Symptoms;