import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Gamepad2, Trophy, RefreshCw, MessageSquare } from 'lucide-react';
import { useAppContext } from '../App';
import PageHeader from '../components/PageHeader';
import SubNavStepper from '../components/SubNavStepper';
import GoBackButton from '../components/GoBackButton';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
type Move = 'Rock' | 'Paper' | 'Scissors';
type Result = 'Win' | 'Lose' | 'Draw' | null;

interface GameState {
  userMove: Move | null;
  aiMove: Move | null;
  result: Result;
  comment: string;
}

const RPS: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    userMove: null,
    aiMove: null,
    result: null,
    comment: '',
  });
  const [score, setScore] = useState({ user: 0, ai: 0 });

  // --- Logic ---
  const determineWinner = (user: Move, ai: Move): Result => {
    if (user === ai) return 'Draw';
    if (
      (user === 'Rock' && ai === 'Scissors') ||
      (user === 'Paper' && ai === 'Rock') ||
      (user === 'Scissors' && ai === 'Paper')
    ) {
      return 'Win';
    }
    return 'Lose';
  };

  const playRound = async (move: Move) => {
    playTick();
    setLoading(true);
    setGameState({ userMove: move, aiMove: null, result: null, comment: '' });

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `I am playing Rock Paper Scissors against you. I have chosen ${move}. You must pick one of 'Rock', 'Paper', or 'Scissors'. Be competitive but fair. Return a JSON object with your 'move' and a short, witty, trash-talk style 'comment' about the result.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              move: { type: Type.STRING, enum: ['Rock', 'Paper', 'Scissors'] },
              comment: { type: Type.STRING }
            }
          }
        }
      });

      const jsonStr = response.text || "{}";
      const data = JSON.parse(jsonStr);
      const aiMove = data.move as Move;
      const comment = data.comment;
      
      const result = determineWinner(move, aiMove);

      setGameState({
        userMove: move,
        aiMove,
        result,
        comment,
      });

      if (result === 'Win') setScore(prev => ({ ...prev, user: prev.user + 1 }));
      if (result === 'Lose') setScore(prev => ({ ...prev, ai: prev.ai + 1 }));

    } catch (error: any) {
      console.error("Game Error:", error);
      
      const errStr = JSON.stringify(error);
      const errMsg = error?.message || '';
      const isQuota = errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');

      let comment = "I seem to be having trouble thinking clearly. Let's try again!";
      if (isQuota) {
          comment = language === 'en' ? "My brain needs a break (Quota Exceeded). Try again in a minute!" : "मेरे दिमाग को ब्रेक की जरूरत है (कोटा पार हो गया)। एक मिनट में फिर से कोशिश करें!";
      }
      setGameState(prev => ({ ...prev, comment: comment }));
    } finally {
      setLoading(false);
    }
  };

  const resetGame = () => {
    playTick();
    setGameState({ userMove: null, aiMove: null, result: null, comment: '' });
  };

  // --- Visuals ---
  const options: { move: Move; emoji: string; color: string }[] = [
    { move: 'Rock', emoji: '🪨', color: 'from-stone-400 to-stone-600' },
    { move: 'Paper', emoji: '📄', color: 'from-slate-200 to-slate-400' },
    { move: 'Scissors', emoji: '✂️', color: 'from-rose-400 to-rose-600' },
  ];

  const getResultColor = (result: Result) => {
    if (result === 'Win') return 'text-green-500';
    if (result === 'Lose') return 'text-red-500';
    return 'text-amber-500';
  };

  return (
    <div className="min-h-screen pb-16 md:pb-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Accents */}
      <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[30vw] h-[30vw] bg-pink-200/20 dark:bg-pink-900/10 rounded-full blur-[100px]" />
      </div>

      <PageHeader
        icon={Gamepad2}
        title={{ en: "Battle the AI", hi: "AI से मुकाबला करें" }}
        subtitle={{ en: "A classic game powered by Gemini intelligence. Can you outsmart the machine?", hi: "Gemini बुद्धिमत्ता द्वारा संचालित एक क्लासिक खेल। क्या आप मशीन को मात दे सकते हैं?" }}
        bgClassName="bg-gradient-to-br from-purple-900 via-slate-900 to-slate-950"
        iconClassName="text-white/5"
      />
      <SubNavStepper />

      <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
        <GoBackButton />

        <div className="max-w-4xl mx-auto">
          {/* Scoreboard */}
          <Reveal>
            <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-xl border border-slate-200 dark:border-slate-800 mb-12 flex justify-between items-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
               
               <div className="text-center">
                 <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">{language === 'en' ? 'You' : 'आप'}</p>
                 <p className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">{score.user}</p>
               </div>

               <div className="flex flex-col items-center">
                 <Trophy className="w-8 h-8 text-gold-500 mb-1" />
                 <span className="text-xs font-bold text-slate-400">VS</span>
               </div>

               <div className="text-center">
                 <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Gemini</p>
                 <p className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">{score.ai}</p>
               </div>
            </div>
          </Reveal>

          {/* Game Arena */}
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              {!gameState.userMove && !loading ? (
                <motion.div
                  key="selection"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                >
                  {options.map((opt, idx) => (
                    <Reveal key={opt.move} delay={idx * 0.1} width="100%">
                      <button
                        onClick={() => playRound(opt.move)}
                        className="w-full aspect-square rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden flex flex-col items-center justify-center gap-4 hover:-translate-y-2"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${opt.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                        <span className="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">{opt.emoji}</span>
                        <span className="font-bold text-lg text-slate-700 dark:text-slate-300 uppercase tracking-widest group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{opt.move}</span>
                      </button>
                    </Reveal>
                  ))}
                </motion.div>
              ) : loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center"
                >
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
                    <div className="absolute inset-4 rounded-full border-4 border-t-transparent border-r-pink-500 border-b-transparent border-l-transparent animate-spin-slow" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white animate-pulse">
                    {language === 'en' ? 'Gemini is thinking...' : 'Gemini सोच रहा है...'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-2">
                    {language === 'en' ? 'Analyzing strategy...' : 'रणनीति का विश्लेषण...'}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center justify-center text-center pt-8"
                >
                  {/* Results Display */}
                  <div className="flex justify-center items-center gap-8 md:gap-16 mb-12">
                    <div className="flex flex-col items-center gap-4">
                      <span className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">You</span>
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white dark:bg-slate-800 shadow-xl flex items-center justify-center text-5xl md:text-6xl border-4 border-slate-100 dark:border-slate-700">
                        {options.find(o => o.move === gameState.userMove)?.emoji}
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2">
                        <span className={`text-4xl md:text-6xl font-black font-serif uppercase tracking-tight ${getResultColor(gameState.result)} drop-shadow-lg`}>
                            {gameState.result === 'Win' ? (language === 'en' ? 'Victory!' : 'जीत!') : gameState.result === 'Lose' ? (language === 'en' ? 'Defeat' : 'हार') : (language === 'en' ? 'Draw' : 'ड्रा')}
                        </span>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                      <span className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Gemini</span>
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white dark:bg-slate-800 shadow-xl flex items-center justify-center text-5xl md:text-6xl border-4 border-slate-100 dark:border-slate-700">
                        {options.find(o => o.move === gameState.aiMove)?.emoji}
                      </div>
                    </div>
                  </div>

                  {/* AI Commentary */}
                  <div className="bg-slate-100 dark:bg-slate-800/50 p-6 md:p-8 rounded-3xl max-w-2xl mx-auto mb-10 relative">
                    <div className="absolute top-0 left-8 -mt-3 w-6 h-6 bg-slate-100 dark:bg-slate-800/50 transform rotate-45" />
                    <div className="flex gap-4 items-start">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0 flex items-center justify-center text-white">
                            <MessageSquare size={18} />
                        </div>
                        <div className="text-left">
                            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Gemini says:</span>
                            <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 font-medium italic">
                                "{gameState.comment}"
                            </p>
                        </div>
                    </div>
                  </div>

                  <Button onClick={resetGame} variant="primary" className="px-10 py-4 text-lg shadow-xl shadow-purple-900/30">
                    <RefreshCw className="mr-2" />
                    {language === 'en' ? 'Play Again' : 'फिर से खेलें'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RPS;
