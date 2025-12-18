import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppContext } from '../App';
import { LocalizedString, ContentSection } from '../types';

interface ReaderModeProps {
  title: LocalizedString;
  sections: ContentSection[];
  onClose: () => void;
}

const ReaderMode: React.FC<ReaderModeProps> = ({ title, sections, onClose }) => {
  const { language, playTick } = useAppContext();
  
  const handleClose = () => {
    playTick();
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-lg flex items-center justify-center"
      onClick={handleClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 50, opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-full h-full md:w-[90vw] md:h-[90vh] md:max-w-4xl bg-[#FDFCF7] dark:bg-slate-900 text-slate-800 dark:text-slate-200 md:rounded-2xl shadow-2xl flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-royal-900 dark:text-gold-400 truncate">
              {title[language]}
            </h2>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-100 transition-colors"
            aria-label={language === 'en' ? 'Close Reader Mode' : 'रीडर मोड बंद करें'}
          >
            <X size={24} />
          </button>
        </header>

        {/* Content */}
        <div className="flex-grow overflow-y-auto">
           <article className="prose prose-lg dark:prose-invert max-w-none p-6 md:p-10 font-sans leading-relaxed">
             {sections.map((section, index) => (
               <section key={index} className="mb-8">
                 <h3 className="font-bold uppercase tracking-wider text-base text-royal-800 dark:text-gold-500">
                   {section.title[language]}
                 </h3>
                 <p className="text-lg md:text-xl font-medium leading-loose text-slate-700 dark:text-slate-300">
                   {section.content[language]}
                 </p>
               </section>
             ))}
           </article>
        </div>

      </motion.div>
    </motion.div>
  );
};

export default ReaderMode;
