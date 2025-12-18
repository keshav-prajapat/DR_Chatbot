import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Users, Clock, ChevronDown, PlusCircle, MinusCircle, CalendarPlus, CheckCircle, Sparkles } from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { SCREENING_GUIDELINES_LIST, UI_TEXT } from '../constants';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString, ScreeningGuideline } from '../types';
import GoBackButton from '../components/GoBackButton';
import Button from '../components/Button';
import SubNavStepper from '../components/SubNavStepper';

interface ScreeningCardProps {
  item: ScreeningGuideline;
  isExpanded: boolean;
  onToggle: () => void;
}

const ScreeningCard: React.FC<ScreeningCardProps> = ({ item, isExpanded, onToggle }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();

  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-cyan-200 dark:border-cyan-900 shadow-2xl shadow-cyan-900/10 dark:shadow-cyan-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-cyan-600 dark:from-cyan-600 dark:to-cyan-800" />
      )}

      <button
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/20 group-hover:text-cyan-500'
          }`}>
            <item.icon size={26} className="transition-transform duration-500" />
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-cyan-900 dark:text-cyan-100' : 'text-slate-900 dark:text-slate-100'
            }`}>
            {item.cancerName[language]}
          </h3>
          <p className={`text-base font-medium leading-relaxed line-clamp-2 transition-colors duration-300 ${
                isExpanded ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}>
            {item.description[language]}
          </p>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-cyan-50 dark:group-hover:bg-cyan-900/20'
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
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-cyan-400 dark:border-cyan-600 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Users size={16} className="text-cyan-500 dark:text-cyan-400" />
                                <h4 className="font-bold text-xs text-cyan-700 dark:text-cyan-300 uppercase tracking-widest">
                                    {language === 'en' ? 'Target Audience' : 'लक्ष्य दर्शक'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.forWhom[language]}
                            </p>
                        </div>

                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-400 dark:border-slate-500 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <ClipboardCheck size={16} className="text-slate-500 dark:text-slate-400" />
                                <h4 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                                    {language === 'en' ? 'Method' : 'तरीका'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.method[language]}
                            </p>
                        </div>

                        <div className="relative">
                            <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-gold-400 dark:border-gold-600 z-10" />
                            <div className="flex items-center gap-2 mb-2">
                                <Clock size={16} className="text-gold-500 dark:text-gold-400" />
                                <h4 className="font-bold text-xs text-gold-700 dark:text-gold-300 uppercase tracking-widest">
                                    {language === 'en' ? 'Frequency' : 'आवृत्ति'}
                                </h4>
                            </div>
                            <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                {item.frequency[language]}
                            </p>
                        </div>
                    </div>
                    
                    <div className="mt-8 flex flex-col sm:flex-row justify-end items-center gap-4">
                        <button 
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                playTick(); 
                                const prompt = language === 'en' 
                                    ? `Explain the screening guideline for "${item.cancerName.en}" in simple terms.` 
                                    : `"${item.cancerName.hi}" के लिए स्क्रीनिंग दिशानिर्देश को सरल शब्दों में समझाएँ।`;
                                openAiAssistant(prompt); 
                            }} 
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                        >
                            <Sparkles size={18} />
                            <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                        </button>
                    </div>

                    <p className="mt-8 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right">
                        Ref: {item.reference}
                    </p>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Screening: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['sg1']));
  const [hasSetReminder, setHasSetReminder] = useState(false);

  useEffect(() => {
    const savedReminder = localStorage.getItem('screening_reminder_pledge') === 'true';
    if (savedReminder) {
      setHasSetReminder(true);
    }
  }, []);

  const handleCreateReminder = () => {
    playTick();
    
    const now = new Date();
    const nextYear = new Date(now.setFullYear(now.getFullYear() + 1));
    const formatDate = (date: Date) => date.toISOString().split('T')[0].replace(/-/g, '');

    const event = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART;VALUE=DATE:${formatDate(nextYear)}`,
      `DTEND;VALUE=DATE:${formatDate(new Date(nextYear.setDate(nextYear.getDate() + 1)))}`,
      'SUMMARY:Annual Health & Screening Check-up',
      'DESCRIPTION:A personal reminder to schedule my annual health check-up. Proactive screening is the best defense.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');

    const blob = new Blob([event], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Annual_Health_Reminder.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    localStorage.setItem('screening_reminder_pledge', 'true');
    setHasSetReminder(true);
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
      setExpandedIds(new Set(SCREENING_GUIDELINES_LIST.map(f => f.id)));
  };

  const handleCollapseAll = () => {
      playTick();
      setExpandedIds(new Set());
  };
  
  const pageTitle: LocalizedString = { 
    en: 'Screening Guidelines', 
    hi: 'स्क्रीनिंग दिशानिर्देश' 
  };
  const pageSubtitle: LocalizedString = {
    en: "Early detection saves lives. Learn about recommended screenings for common cancers.",
    hi: "शीघ्र पता लगाना जीवन बचाता है। आम कैंसर के लिए अनुशंसित स्क्रीनिंग के बारे में जानें।"
  };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[30%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-200/20 dark:bg-cyan-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] left-[-10%] w-[30vw] h-[30vw] bg-teal-200/20 dark:bg-teal-900/10 rounded-full blur-[100px]" />
      </div>

      <PageHeader
        icon={ClipboardCheck}
        title={pageTitle}
        subtitle={pageSubtitle}
        bgClassName="bg-gradient-to-br from-cyan-800 via-cyan-900 to-slate-900"
        iconClassName="text-white/5"
      />
      <SubNavStepper />

      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />
        <div className="max-w-4xl mx-auto pt-8">
            <div className="flex justify-between items-center mb-8">
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest pl-2">
                    {SCREENING_GUIDELINES_LIST.length} {language === 'en' ? 'Guidelines' : 'दिशानिर्देश'}
                </p>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {SCREENING_GUIDELINES_LIST.map((item, index) => (
                    <Reveal key={item.id} delay={index * 0.05} width="100%">
                        <ScreeningCard
                          item={item}
                          isExpanded={expandedIds.has(item.id)}
                          onToggle={() => handleToggle(item.id)}
                        />
                    </Reveal>
                ))}
            </div>
        </div>
      </div>
      
      {/* Reminder Pledge Section */}
      <div className="container mx-auto px-4 pt-16 md:pt-24 pb-12 relative z-20">
         <div className="bg-white dark:bg-slate-900 p-10 md:p-14 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50 dark:bg-cyan-900/10 rounded-bl-full transition-transform duration-700 group-hover:scale-110" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <Reveal>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-slate-900 dark:text-white">
                  {hasSetReminder ? (language === 'en' ? 'Reminder Set!' : 'रिमाइंडर सेट!') : (language === 'en' ? 'Your Reminder Pledge' : 'आपकी रिमाइंडर प्रतिज्ञा')}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed md:text-xl mb-10">
                  {hasSetReminder 
                    ? (language === 'en' ? "Thank you for prioritizing your future health. Regular screening is a powerful act of self-care." : "अपने भविष्य के स्वास्थ्य को प्राथमिकता देने के लिए धन्यवाद। नियमित स्क्रीनिंग आत्म-देखभाल का एक शक्तिशाली कार्य है।")
                    : (language === 'en' ? "Proactive screening is your best defense. Download a calendar event now to set a recurring personal reminder for your annual check-up." : "सक्रिय स्क्रीनिंग आपकी सबसे अच्छी सुरक्षा है। अपनी वार्षिक जांच के लिए एक आवर्ती व्यक्तिगत अनुस्मारक सेट करने के लिए अभी एक कैलेंडर ईवेंट डाउनलोड करें।")}
                </p>
              </Reveal>
               <Reveal delay={0.1}>
                  {hasSetReminder ? (
                      <div className="inline-flex items-center gap-3 px-8 py-4 text-lg font-bold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/50 rounded-full border border-green-200 dark:border-green-800/50">
                          <CheckCircle size={24}/>
                          <span>{language === 'en' ? 'Pledge Complete' : 'प्रतिज्ञा पूरी हुई'}</span>
                      </div>
                  ) : (
                      <Button variant="secondary" onClick={handleCreateReminder} className="px-10 py-5 text-lg shadow-xl shadow-cyan-900/10 hover:shadow-cyan-900/20 border-none bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white">
                          <CalendarPlus size={22} className="mr-2"/>
                          {language === 'en' ? 'Set Annual Reminder' : 'वार्षिक रिमाइंडर सेट करें'}
                      </Button>
                  )}
               </Reveal>
            </div>
         </div>
      </div>

    </div>
  );
};

export default Screening;
