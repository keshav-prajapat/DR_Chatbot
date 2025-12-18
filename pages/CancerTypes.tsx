import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Dna, ChevronDown, PlusCircle, MinusCircle, AlertTriangle, Stethoscope, BookOpen, Bookmark, X, Filter, Printer, Loader2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext, useAiAssistant } from '../App';
import { CANCER_LIST, UI_TEXT, CANCER_CATEGORIES, CONTACT_INFO } from '../constants';
import Reveal from '../components/Reveal';
import { MedicalItem, LocalizedString } from '../types';
import PageHeader from '../components/PageHeader';
import GoBackButton from '../components/GoBackButton';
import ReaderMode from '../components/ReaderMode';
import SubNavStepper from '../components/SubNavStepper';
import { GoogleGenAI } from "@google/genai";

interface CancerCardProps {
  item: MedicalItem;
  isExpanded: boolean;
  onToggle: () => void;
  onRead: () => void;
  isBookmarked: boolean;
  onBookmark: (e: React.MouseEvent) => void;
}

const CancerCard: React.FC<CancerCardProps> = ({ item, isExpanded, onToggle, onRead, isBookmarked, onBookmark }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant } = useAiAssistant();
  const Icon = item.icon;
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are a helpful medical assistant for Dr. Narendra Rathore, an oncologist.
        Your task is to create a concise, one-page, printer-friendly summary about a specific cancer type for patients and their families.
        The output MUST be a single block of clean, well-formatted HTML. Do not include \`\`\`html wrapper or the <html>, <head>, <body> tags.

        **HTML Structure and Styling Instructions:**
        1.  Use simple HTML tags: <h1> for the main title, <h2> for sections, <p> for text, <ul> and <li> for lists.
        2.  Do NOT use any external stylesheets or <link> tags.
        3.  The language of the summary should be ${language === 'en' ? 'English' : 'Hindi'}.
        
        **Content Instructions:**
        1.  Use clear, simple language. Avoid overly technical jargon.
        2.  The main title (<h1>) should be "${item.name[language]}".
        3.  Include these sections with <h2> headings: "Overview" (अवलोकन), "Key Symptoms" (प्रमुख लक्षण), and "Treatment Options" (उपचार के विकल्प).
        4.  Keep the content for each section brief and to the point.
        5.  Conclude with a short, hopeful message in a <p> with a class="hope-message".
        
        **Cancer Information to Summarize:**
        - Overview: ${item.sections.find(s => s.title.en === 'Overview')?.content[language]}
        - Symptoms: ${item.sections.find(s => s.title.en === 'Key Symptoms')?.content[language]}
        - Treatments: ${item.sections.find(s => s.title.en === 'Treatment Options')?.content[language]}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const summaryHtml = response.text;
      
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html lang="${language}">
            <head>
              <title>${item.name[language]} Summary</title>
              <link rel="preconnect" href="https://fonts.googleapis.com">
              <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
              <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
              <style>
                body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
                .container { max-width: 800px; margin: 0 auto; padding: 40px; }
                h1 { font-family: 'Playfair Display', serif; color: #1e3a8a; font-size: 28px; border-bottom: 2px solid #fbbf24; padding-bottom: 10px; margin-bottom: 20px; }
                h2 { font-family: 'Playfair Display', serif; color: #1e3a8a; font-size: 20px; margin-top: 30px; border-left: 4px solid #fbbf24; padding-left: 10px; }
                p, ul { margin-bottom: 15px; font-size: 14px; }
                ul { padding-left: 20px; }
                .hope-message { font-style: italic; color: #555; text-align: center; margin-top: 30px; border-top: 1px dashed #ccc; padding-top: 20px; }
                .footer { position: fixed; bottom: 0; left: 0; right: 0; padding: 15px 40px; border-top: 1px solid #eee; font-size: 11px; color: #666; background-color: white; display: flex; justify-content: space-between; font-family: 'Inter', sans-serif; }
                @media print {
                  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                  .footer { position: fixed; bottom: 0; }
                  @page { margin: 1in; }
                }
              </style>
            </head>
            <body>
              <div class="container">
                ${summaryHtml}
              </div>
              <div class="footer">
                <div><strong>Dr. Narendra Rathore</strong> | Senior Oncologist</div>
                <div><strong>Contact:</strong> ${CONTACT_INFO.phoneDisplay} | <strong>Website:</strong> drnarendrarathore.com</div>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.onafterprint = () => printWindow.close();
        }, 500);
      }
    } catch (err: any) {
      console.error("Error generating summary:", err);
      let errorMsg = language === 'en' ? 'Failed to generate summary.' : 'सारांश बनाने में विफल।';
      
      const errStr = JSON.stringify(err);
      const errMsg = err?.message || '';
      const isQuota = errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');

      if (isQuota) {
          errorMsg = language === 'en' ? 'Quota exceeded. Please try later.' : 'कोटा पार हो गया। कृपया बाद में प्रयास करें।';
      }
      setError(errorMsg);
      setTimeout(() => setError(null), 3000);
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <motion.div 
        className={`rounded-2xl border transition-all duration-500 overflow-hidden relative group ${
            isExpanded 
            ? 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-900 shadow-2xl shadow-indigo-900/10 dark:shadow-indigo-900/20' 
            : 'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg'
        }`}
        layout
    >
      {isExpanded && (
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-400 to-indigo-600 dark:from-indigo-600 dark:to-indigo-800" />
      )}

      <button
          onClick={onBookmark}
          aria-label={isBookmarked ? 'Remove from reading list' : 'Add to reading list'}
          className={`absolute top-4 right-4 z-20 p-2.5 rounded-full transition-all duration-300 ${
              isBookmarked 
              ? 'bg-gold-100 text-gold-600 dark:bg-gold-900/30 dark:text-gold-400' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-gold-50 hover:text-gold-500 dark:hover:bg-slate-700'
          }`}
      >
          <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
      </button>

      <button 
        onClick={onToggle}
        className="w-full flex items-start text-left p-6 gap-6 relative z-10"
        aria-expanded={isExpanded}
      >
        <div className="flex-shrink-0 pt-1">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
              isExpanded 
              ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rotate-[-6deg] shadow-inner' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 group-hover:text-indigo-500'
          }`}>
            {Icon && <Icon size={26} className="transition-transform duration-500" />}
          </div>
        </div>
        <div className="flex-1 min-w-0 pr-10">
          <h3 className={`text-xl font-serif font-bold mb-2 transition-colors duration-300 ${
                isExpanded ? 'text-indigo-900 dark:text-indigo-100' : 'text-slate-900 dark:text-slate-100'
            }`}>
            {item.name[language]}
          </h3>
          <p className={`text-base font-medium leading-relaxed line-clamp-3 transition-colors duration-300 ${
                isExpanded ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}>
            {item.sections[0].content[language]}
          </p>
        </div>
        <div className={`absolute bottom-6 right-6 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isExpanded 
            ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 rotate-180' 
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20'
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
                            const icons = [AlertTriangle, Stethoscope];
                            const SectionIcon = icons[idx % icons.length];
                            return (
                                <div key={idx} className="relative">
                                    <div className="absolute -left-[2.5rem] top-1 w-3 h-3 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-300 dark:border-indigo-700 z-10" />
                                    
                                    <div className="flex items-center gap-2 mb-2">
                                        <SectionIcon size={16} className="text-indigo-500 dark:text-indigo-400" />
                                        <h4 className="font-bold text-xs text-indigo-700 dark:text-indigo-300 uppercase tracking-widest">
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
                                    ? `Explain "${item.name.en}" and its treatment options in simple terms.` 
                                    : `"${item.name.hi}" और उसके उपचार विकल्पों को सरल शब्दों में समझाएँ।`;
                                openAiAssistant(prompt); 
                            }} 
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-royal-50 dark:bg-royal-900/20 text-royal-700 dark:text-royal-300 text-sm font-bold hover:bg-royal-100 dark:hover:bg-royal-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                        >
                            <Sparkles size={18} />
                            <span>{language === 'en' ? 'Ask Asha about this' : 'आशा से इसके बारे में पूछें'}</span>
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); playTick(); handleGenerateSummary(); }}
                          disabled={isGenerating}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isGenerating ? (
                            <>
                              <Loader2 size={18} className="animate-spin" />
                              <span>{language === 'en' ? 'Generating...' : 'बनाया जा रहा है...'}</span>
                            </>
                          ) : (
                            <>
                              <Printer size={18} />
                              <span>{language === 'en' ? 'Generate Summary' : 'सारांश बनाएँ'}</span>
                            </>
                          )}
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); playTick(); onRead(); }} 
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 text-sm font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
                        >
                            <BookOpen size={18} />
                            <span>{language === 'en' ? 'View Comprehensive Guide' : 'व्यापक गाइड देखें'}</span>
                        </button>
                    </div>
                     {error && <p className="text-right text-red-500 text-xs mt-2">{error}</p>}
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CancerTypes: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(CANCER_LIST.length > 0 ? [CANCER_LIST[0].id] : []));
  const [readingItem, setReadingItem] = useState<MedicalItem | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  useEffect(() => {
    const savedBookmarks = localStorage.getItem('cancer_reading_list');
    if (savedBookmarks) {
      setBookmarkedIds(JSON.parse(savedBookmarks));
    }
  }, []);

  const handleBookmarkToggle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    playTick();
    const newBookmarkedIds = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter(bId => bId !== id)
      : [...bookmarkedIds, id];
    setBookmarkedIds(newBookmarkedIds);
    localStorage.setItem('cancer_reading_list', JSON.stringify(newBookmarkedIds));
  };

  const bookmarkedItems = CANCER_LIST.filter(item => bookmarkedIds.includes(item.id));

  const handleCategoryClick = (categoryId: string) => {
    playTick();
    setActiveCategory(categoryId);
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

  const filteredList = CANCER_LIST.filter(item => {
    const categoryMatch = activeCategory === 'all' || item.bodyParts?.includes(activeCategory);
    const searchMatch = searchTerm === '' ||
      item.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name['en'].toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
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
    en: 'Understanding Cancer Types', 
    hi: 'कैंसर के प्रकारों को समझना' 
  };
  const pageSubtitle: LocalizedString = {
    en: "Explore comprehensive information about different cancer types. Use the filters to navigate.",
    hi: "विभिन्न प्रकार के कैंसर के बारे में विस्तृत जानकारी का अन्वेषण करें। नेविगेट करने के लिए फ़िल्टर का उपयोग करें।"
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
      </AnimatePresence>
      <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        {/* Background Accents */}
        <div className="fixed inset-0 pointer-events-none">
            <div className="absolute top-[20%] right-[-5%] w-[40vw] h-[40vw] bg-indigo-200/20 dark:bg-indigo-900/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-[20%] left-[-10%] w-[30vw] h-[30vw] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-[100px]" />
        </div>

        <PageHeader
          icon={Dna}
          title={pageTitle}
          subtitle={pageSubtitle}
          bgClassName="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-900"
          iconClassName="text-white/10"
        />
        <SubNavStepper />
        
        <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
          <GoBackButton />

          <AnimatePresence>
            {bookmarkedItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                <div className="p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-gold-200 dark:border-gold-800/30 rounded-3xl shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-50/50 to-transparent dark:from-gold-900/10 dark:to-transparent pointer-events-none" />
                  <h3 className="text-xl font-serif font-bold text-royal-900 dark:text-gold-400 mb-4 flex items-center gap-2 relative z-10">
                    <Bookmark size={20} className="text-gold-500" />
                    {language === 'en' ? 'Reading List' : 'पठन सूची'}
                  </h3>
                  <div className="flex flex-wrap gap-3 relative z-10">
                    {bookmarkedItems.map(item => (
                      <Link
                        key={item.id}
                        to={`/types#${item.id}`} // Anchor link to scroll
                        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-gold-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:scale-105"
                      >
                        {item.name[language]}
                        <button 
                            onClick={(e) => { e.preventDefault(); handleBookmarkToggle(e, item.id); }} 
                            className="w-5 h-5 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
                            className="w-full pl-16 pr-14 py-5 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-medium shadow-xl border border-white/50 dark:border-slate-700/50 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400"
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

          <div className="mb-10">
            <div className="relative w-full max-w-6xl mx-auto">
              {/* Blur curtains for horizontal scroll indication */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none md:hidden" />
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none md:hidden" />
              
              <div className="flex gap-3 px-4 pb-4 -mx-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden justify-start md:justify-center">
                  {CANCER_CATEGORIES.map(category => (
                      <button 
                          key={category.id} 
                          onClick={() => handleCategoryClick(category.id)}
                          className={`relative shrink-0 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 border ${
                              activeCategory === category.id 
                              ? 'bg-royal-900 dark:bg-gold-500 text-white dark:text-slate-900 border-royal-900 dark:border-gold-500 shadow-lg shadow-royal-900/20 dark:shadow-gold-500/20 transform scale-105' 
                              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-royal-300 dark:hover:border-gold-500/50 hover:bg-slate-50 dark:hover:bg-slate-700'
                          }`}
                      >
                           {category.label[language]}
                      </button>
                  ))}
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto">
            {/* List Controls */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-slate-400" />
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                        {filteredList.length} {language === 'en' ? 'Types' : 'प्रकार'}
                    </p>
                </div>
                <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 p-1.5 rounded-full backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button 
                        onClick={handleExpandAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                        <PlusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Expand All' : 'सभी को विस्तृत करें'}</span>
                    </button>
                    <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
                    <button 
                        onClick={handleCollapseAll} 
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                        <MinusCircle size={14} />
                        <span className="hidden sm:inline">{language === 'en' ? 'Collapse All' : 'सभी को संक्षिप्त करें'}</span>
                    </button>
                </div>
            </div>

              {filteredList.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                      {filteredList.map((item, index) => (
                          <Reveal key={item.id} delay={index * 0.04} width="100%">
                              <div id={item.id}>
                                <CancerCard 
                                    item={item} 
                                    isExpanded={expandedIds.has(item.id)}
                                    onToggle={() => handleToggle(item.id)}
                                    onRead={() => setReadingItem(item)}
                                    isBookmarked={bookmarkedIds.includes(item.id)}
                                    onBookmark={(e) => handleBookmarkToggle(e, item.id)}
                                />
                              </div>
                          </Reveal>
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-32 bg-white/50 dark:bg-slate-900/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
                      <Search className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-serif font-bold text-slate-800 dark:text-slate-200 mb-2">
                          {language === 'en' ? 'No Results Found' : 'कोई परिणाम नहीं मिला'}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400">
                          {language === 'en' ? 'Try adjusting your search or filters.' : 'अपनी खोज या फ़िल्टर समायोजित करने का प्रयास करें।'}
                      </p>
                      <button 
                        onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
                        className="mt-6 text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                      >
                        {language === 'en' ? 'Clear All Filters' : 'सभी फ़िल्टर साफ़ करें'}
                      </button>
                  </div>
              )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CancerTypes;
