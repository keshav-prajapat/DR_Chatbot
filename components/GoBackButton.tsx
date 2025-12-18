import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useAppContext } from '../App';

const GoBackButton: React.FC = () => {
  const navigate = useNavigate();
  const { playTick, language } = useAppContext();

  const handleGoBack = () => {
    playTick();
    navigate(-1);
  };

  return (
    <button
      onClick={handleGoBack}
      className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-royal-800 dark:hover:text-gold-400 transition-colors group mb-8"
    >
      <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm border border-slate-200 dark:border-slate-700 group-hover:border-royal-300 dark:group-hover:border-gold-500/50 transition-all">
        <ChevronLeft size={20} />
      </div>
      <span>{language === 'en' ? 'Go Back' : 'वापस जाएं'}</span>
    </button>
  );
};

export default GoBackButton;