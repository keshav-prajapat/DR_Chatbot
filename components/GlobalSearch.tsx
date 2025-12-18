import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, Hash } from 'lucide-react';
import { useAppContext } from '../App';
import {
  SYMPTOMS_LIST,
  CANCER_LIST,
  INVESTIGATIONS_LIST,
  TREATMENTS_LIST,
  PREVENTION_LIST,
  CANCER_FACTS,
  CANCER_MYTHS,
  DIET_NUTRITION_LIST,
  SURVIVORSHIP_LIST
} from '../constants';

interface GlobalSearchProps {
  onClose: () => void;
}

interface SearchableItem {
  id: string;
  type: string;
  title: string;
  description: string;
  path: string;
  icon: React.ElementType;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({ onClose }) => {
  const { language, playTick } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
    // Trap focus
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
          e.preventDefault();
          inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const allData = useMemo(() => {
    const data: SearchableItem[] = [
      ...SYMPTOMS_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Symptom' : 'लक्षण',
        title: item.name[language],
        description: item.sections[0].content[language],
        path: '/symptoms',
        icon: item.icon as React.ElementType
      })),
      ...CANCER_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Cancer Type' : 'कैंसर प्रकार',
        title: item.name[language],
        description: item.sections[0].content[language],
        path: '/types',
        icon: item.icon as React.ElementType
      })),
      ...INVESTIGATIONS_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Investigation' : 'जांच',
        title: item.name[language],
        description: item.description.what[language],
        path: '/investigations',
        icon: item.icon as React.ElementType
      })),
       ...TREATMENTS_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Treatment' : 'उपचार',
        title: item.name[language],
        description: item.description.howItWorks[language],
        path: '/treatments',
        icon: item.icon as React.ElementType
      })),
       ...PREVENTION_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Prevention Tip' : 'बचाव टिप',
        title: item.name[language],
        description: item.sections[0].content[language],
        path: '/prevention',
        icon: item.icon as React.ElementType
      })),
      ...DIET_NUTRITION_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Diet Tip' : 'आहार सुझाव',
        title: item.name[language],
        description: item.sections[0].content[language],
        path: '/diet',
        icon: item.icon as React.ElementType
      })),
      ...SURVIVORSHIP_LIST.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Survivorship' : 'उत्तरजीविता',
        title: item.name[language],
        description: item.sections[0].content[language],
        path: '/survivorship',
        icon: item.icon as React.ElementType
      })),
       ...CANCER_FACTS.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Fact' : 'तथ्य',
        title: item.question[language],
        description: item.answer[language],
        path: '/facts',
        icon: item.icon as React.ElementType
      })),
       ...CANCER_MYTHS.map(item => ({
        id: item.id,
        type: language === 'en' ? 'Myth' : 'मिथक',
        title: item.question[language],
        description: item.answer[language],
        path: '/myths',
        icon: item.icon as React.ElementType
      })),
    ];
    return data;
  }, [language]);

  const filteredResults: Record<string, SearchableItem[]> = useMemo(() => {
    if (!searchTerm.trim()) return {};
    
    const lowerCaseSearch = searchTerm.toLowerCase();
    
    const results = allData.filter(item => 
      item.title.toLowerCase().includes(lowerCaseSearch) ||
      item.description.toLowerCase().includes(lowerCaseSearch)
    );

    // Group results by type
    return results.reduce((acc, item) => {
        (acc[item.type] = acc[item.type] || []).push(item);
        return acc;
    }, {} as Record<string, SearchableItem[]>);

  }, [searchTerm, allData]);

  const handleResultClick = (path: string) => {
    playTick();
    navigate(path);
    onClose();
  };


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md flex items-start justify-center p-4 pt-[10vh]"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: -50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -50, opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col max-h-[80vh]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex-shrink-0 p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={language === 'en' ? "Search everything..." : "सब कुछ खोजें..."}
              className="w-full bg-slate-100 dark:bg-slate-800/50 pl-12 pr-12 py-3 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-royal-500"
            />
             <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-xs font-semibold text-slate-400 bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-md">
                <span>{navigator.userAgent.includes("Mac") ? "⌘" : "Ctrl"}</span>
                <span>K</span>
            </div>
          </div>
        </div>
        <div className="flex-grow overflow-y-auto">
          {searchTerm.trim() ? (
            Object.keys(filteredResults).length > 0 ? (
              <div className="p-2">
                {Object.entries(filteredResults).map(([type, items]) => (
                  <div key={type} className="mb-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 py-2">{type}</h3>
                    <ul>
                      {items.map(item => {
                        const Icon = item.icon || Hash;
                        return (
                          <li key={`${item.type}-${item.id}`}>
                            <button
                              onClick={() => handleResultClick(item.path)}
                              className="w-full text-left flex items-start gap-4 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
                            >
                              <div className="flex-shrink-0 w-8 h-8 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
                                <Icon size={18} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-800 dark:text-slate-100">{item.title}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{item.description}</p>
                              </div>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 text-slate-500">
                <p className="font-bold">{language === 'en' ? 'No results found' : 'कोई परिणाम नहीं मिला'}</p>
                <p className="text-sm mt-1">{language === 'en' ? 'Try a different search term.' : 'एक अलग खोज शब्द का प्रयास करें।'}</p>
              </div>
            )
          ) : (
             <div className="text-center p-12 text-slate-400">
                <p>{language === 'en' ? 'Find symptoms, cancer types, diets, facts, and more.' : 'लक्षण, कैंसर के प्रकार, आहार, तथ्य और बहुत कुछ खोजें।'}</p>
              </div>
          )}
        </div>
        <div className="flex-shrink-0 p-3 border-t border-slate-200 dark:border-slate-800 text-center">
            <button onClick={onClose} className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                 {language === 'en' ? 'Press ESC to close' : 'बंद करने के लिए ESC दबाएं'}
            </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default GlobalSearch;