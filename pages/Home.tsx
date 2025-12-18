import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { 
  Activity, Heart, Shield, Star, UserCheck, Quote, ChevronRight, 
  Lightbulb, ShieldX, RefreshCw, Dna, Microscope, HeartPulse, Sparkles, ArrowRight,
  Utensils, Sunrise, Gamepad2, BookOpen, MessageCircleQuestion
} from 'lucide-react';

// Context & Data
import { useAppContext, useAiAssistant } from '../App';
import { 
  STATS, TESTIMONIALS, UI_TEXT, NAV_STRUCTURE, CANCER_FACTS, CANCER_MYTHS 
} from '../constants';
import { FactItem } from '../types';

// Components
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import AnimatedCounter from '../components/AnimatedCounter';
import { 
  AnimatedSymptomsIcon,
  AnimatedTypesIcon,
  AnimatedInvestigationsIcon,
  AnimatedTreatmentsIcon,
  AnimatedScreeningIcon,
  AnimatedPreventionIcon
} from '../components/AnimatedSVGIcons';

// --- Types ---

interface InsightData {
  type: 'fact' | 'myth';
  item: FactItem;
}

interface StarProp {
  id: number;
  top: string;
  left: string;
  width: string;
  height: string;
  animationDelay: string;
}

// --- Specialized Luxury Components ---

interface GoldGradientTextProps {
  children: React.ReactNode;
  className?: string;
}

const GoldGradientText: React.FC<GoldGradientTextProps> = ({ children, className = "" }) => (
  <span className={`bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 dark:from-yellow-400 dark:via-yellow-200 dark:to-yellow-400 bg-[length:200%_auto] animate-gradient-slow ${className}`}>
    {children}
  </span>
);

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick }) => (
  <div 
    onClick={onClick}
    className={`relative overflow-hidden rounded-3xl border border-white/40 dark:border-white/20 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl shadow-xl transition-all duration-500 hover:shadow-2xl hover:shadow-gold-500/10 hover:-translate-y-1 ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-white/5 dark:to-transparent pointer-events-none" />
    {children}
  </div>
);

// --- Memoized Components ---

const MotionLink = motion(Link);

// --- Main Component ---

const Home: React.FC = () => {
  const { language, theme } = useAppContext();
  const { openAiAssistant } = useAiAssistant();
  
  const capabilities = [
    {
      icon: BookOpen,
      title: { en: "Simplify Complexity", hi: "जटिलता को सरल बनाएं" },
      desc: { en: "Explains complex medical terms, treatments, and diagrams in simple, easy-to-understand language.", hi: "जटिल चिकित्सा शब्दों, उपचारों और चित्रों को सरल, आसानी से समझ में आने वाली भाषा में समझाती है।" },
    },
    {
      icon: Lightbulb,
      title: { en: "Instant & Hopeful Answers", hi: "तुरंत और आशावादी जवाब" },
      desc: { en: "Get immediate, helpful responses, and even a 'Hopeful Fact of the Day' to brighten your journey.", hi: "तुरंत, सहायक उत्तर प्राप्त करें, और अपनी यात्रा को रोशन करने के लिए 'दिन का आशावादी तथ्य' भी पाएं।" },
    },
    {
      icon: UserCheck,
      title: { en: "Appointment Prep", hi: "अपॉइंटमेंट की तैयारी" },
      desc: { en: "Helps you organize thoughts and questions to make the most of your time with Dr. Rathore.", hi: "डॉ. राठौड़ के साथ आपके समय का अधिकतम लाभ उठाने के लिए विचारों और प्रश्नों को व्यवस्थित करने में मदद करती है।" },
    }
  ];

  // --- Data Preparation ---

  const allInsights = useMemo<InsightData[]>(() => [
    ...CANCER_FACTS.map(item => ({ type: 'fact' as const, item })),
    ...CANCER_MYTHS.map(item => ({ type: 'myth' as const, item })),
  ], []);

  const [quickInsight, setQuickInsight] = useState<InsightData>(() => {
    const randomIndex = Math.floor(Math.random() * allInsights.length);
    return allInsights[randomIndex];
  });
  
  const [isFlipped, setIsFlipped] = useState(false);

  const handleShuffle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFlipped(false);
    
    let newInsight: InsightData;
    do {
      const randomIndex = Math.floor(Math.random() * allInsights.length);
      newInsight = allInsights[randomIndex];
    } while (allInsights.length > 1 && newInsight.item.id === quickInsight.item.id);
    
    setTimeout(() => setQuickInsight(newInsight), 300); // Delay for flip animation
  };
  
  // Starfield background for Dark Mode
  const stars = useMemo<StarProp[]>(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 2 + 1}px`,
      height: `${Math.random() * 2 + 1}px`,
      animationDelay: `${Math.random() * 5}s`,
    }));
  }, []);

  const journeySteps = [
    {
      icon: Activity,
      title: { en: "Diagnosis & Staging", hi: "निदान और स्टेजिंग" },
      desc: { en: "Precise, empathetic diagnosis using state-of-the-art imaging.", hi: "अत्याधुनिक इमेजिंग का उपयोग करके सटीक, सहानुभूतिपूर्ण निदान।" },
    },
    {
      icon: UserCheck,
      title: { en: "Personalized Plan", hi: "व्यक्तिगत योजना" },
      desc: { en: "Co-creating a treatment strategy tailored to your life.", hi: "आपके जीवन के अनुरूप उपचार रणनीति का सह-निर्माण।" },
    },
    {
      icon: Shield,
      title: { en: "Advanced Treatment", hi: "उन्नत उपचार" },
      desc: { en: "Maximizing effectiveness while minimizing side effects.", hi: "दुष्प्रभावों को कम करते हुए प्रभावशीलता को अधिकतम करना।" },
    },
    {
      icon: Heart,
      title: { en: "Recovery & Support", hi: "रिकवरी और समर्थन" },
      desc: { en: "Comprehensive survivorship planning to help you thrive.", hi: "आपको आगे बढ़ने में मदद करने के लिए व्यापक उत्तरजीविता योजना।" },
    }
  ];

  // --- Scroll Animations & Refs ---

  const journeyContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: journeyContainerRef,
    offset: ["start center", "end center"]
  });

  const knowledgeContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: knowledgeScrollYProgress } = useScroll({
    target: knowledgeContainerRef,
    offset: ["start center", "end center"]
  });
  
  const orbY = useTransform(scrollYProgress, [0, 1], ["2rem", "calc(100% - 2rem)"]);
  
  // Dual rows for infinite scroll
  const testimonialRow1 = useMemo(() => [...TESTIMONIALS.slice(0, 6), ...TESTIMONIALS.slice(0, 6)], []);
  const testimonialRow2 = useMemo(() => [...TESTIMONIALS.slice(6), ...TESTIMONIALS.slice(6)], []);

  const knowledgeLinks = useMemo(() => {
    const learnSection = NAV_STRUCTURE.find(item => item.path === '/learn');
    const links = learnSection?.megaMenuColumns?.flatMap(col => col.links) || [];

    // Manually add Facts and Myths as they are not in the mega menu structure
    if (!links.some(link => link.path === '/facts')) {
        links.push({
            path: '/facts',
            label: { en: "Facts", hi: "तथ्य" },
            description: { en: "Discover surprising truths about cancer.", hi: "कैंसर के बारे में आश्चर्यजनक सच जानें।" },
            icon: Lightbulb
        });
    }

    if (!links.some(link => link.path === '/myths')) {
        links.push({
            path: '/myths',
            label: { en: "Myths", hi: "मिथक" },
            description: { en: "Debunk common misconceptions.", hi: "आम गलतफहमियों को दूर करें।" },
            icon: ShieldX
        });
    }

    return links;
  }, []);
  
  const iconMap: Record<string, React.ElementType> = {
    '/symptoms': AnimatedSymptomsIcon,
    '/types': AnimatedTypesIcon,
    '/investigations': AnimatedInvestigationsIcon,
    '/treatments': AnimatedTreatmentsIcon,
    '/screening': AnimatedScreeningIcon,
    '/prevention': AnimatedPreventionIcon,
  };

  const cardThemes: Record<string, { gradient: string; iconBg: string; iconColor: string; shadow: string }> = {
    '/symptoms': {
      gradient: 'from-rose-50 to-white dark:from-rose-950/40 dark:to-slate-900',
      iconBg: 'bg-rose-100 dark:bg-rose-900/50',
      iconColor: 'text-rose-600 dark:text-rose-400',
      shadow: 'hover:shadow-rose-500/20'
    },
    '/types': {
      gradient: 'from-violet-50 to-white dark:from-violet-950/40 dark:to-slate-900',
      iconBg: 'bg-violet-100 dark:bg-violet-900/50',
      iconColor: 'text-violet-600 dark:text-violet-400',
      shadow: 'hover:shadow-violet-500/20'
    },
    '/investigations': {
      gradient: 'from-sky-50 to-white dark:from-sky-950/40 dark:to-slate-900',
      iconBg: 'bg-sky-100 dark:bg-sky-900/50',
      iconColor: 'text-sky-600 dark:text-sky-400',
      shadow: 'hover:shadow-sky-500/20'
    },
    '/treatments': {
      gradient: 'from-teal-50 to-white dark:from-teal-950/40 dark:to-slate-900',
      iconBg: 'bg-teal-100 dark:bg-teal-900/50',
      iconColor: 'text-teal-600 dark:text-teal-400',
      shadow: 'hover:shadow-teal-500/20'
    },
    '/screening': {
      gradient: 'from-cyan-50 to-white dark:from-cyan-950/40 dark:to-slate-900',
      iconBg: 'bg-cyan-100 dark:bg-cyan-900/50',
      iconColor: 'text-cyan-600 dark:text-cyan-400',
      shadow: 'hover:shadow-cyan-500/20'
    },
    '/prevention': {
      gradient: 'from-emerald-50 to-white dark:from-emerald-950/40 dark:to-slate-900',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      shadow: 'hover:shadow-emerald-500/20'
    },
    '/diet': {
      gradient: 'from-lime-50 to-white dark:from-lime-950/40 dark:to-slate-900',
      iconBg: 'bg-lime-100 dark:bg-lime-900/50',
      iconColor: 'text-lime-600 dark:text-lime-400',
      shadow: 'hover:shadow-lime-500/20'
    },
    '/survivorship': {
      gradient: 'from-amber-50 to-white dark:from-amber-950/40 dark:to-slate-900',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      iconColor: 'text-amber-600 dark:text-amber-400',
      shadow: 'hover:shadow-amber-500/20'
    },
    '/rps': {
      gradient: 'from-pink-50 to-white dark:from-pink-950/40 dark:to-slate-900',
      iconBg: 'bg-pink-100 dark:bg-pink-900/50',
      iconColor: 'text-pink-600 dark:text-pink-400',
      shadow: 'hover:shadow-pink-500/20'
    },
    '/facts': {
      gradient: 'from-yellow-50 to-white dark:from-yellow-950/40 dark:to-slate-900',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/50',
      iconColor: 'text-yellow-600 dark:text-yellow-400',
      shadow: 'hover:shadow-yellow-500/20'
    },
    '/myths': {
      gradient: 'from-slate-100 to-white dark:from-slate-800/40 dark:to-slate-900',
      iconBg: 'bg-slate-200 dark:bg-slate-700/50',
      iconColor: 'text-slate-600 dark:text-slate-400',
      shadow: 'hover:shadow-slate-500/20'
    },
  };

  const parseStat = (valueStr: string) => {
    const numericPart = parseFloat(valueStr);
    const suffix = valueStr.replace(String(numericPart), '');
    const decimals = valueStr.includes('.') ? (valueStr.split('.')[1] || '').length : 0;
    return { to: isNaN(numericPart) ? 0 : numericPart, suffix: suffix, decimals: decimals };
  };

  // --- Hero Mouse Tracking for Spotlight ---
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div className="overflow-x-hidden font-sans">
      
      {/* --- HERO SECTION --- */}
      <section 
        ref={heroRef}
        onMouseMove={onMouseMove}
        className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Dynamic Background with Medical Motifs */}
        <div className="absolute inset-0 bg-slate-100 dark:bg-slate-950 transition-colors duration-700">
          <motion.div 
            className="absolute inset-0 opacity-100 dark:opacity-20 pointer-events-none"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  1000px circle at ${mouseX}px ${mouseY}px,
                  rgba(217, 119, 6, 0.15),
                  transparent 80%
                )
              `,
            }}
          />
          
          <AnimatePresence>
            {theme === 'dark' && (
              <motion.div
                key="starfield"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 pointer-events-none"
              >
                {stars.map(star => (
                  <div
                    key={star.id}
                    className="absolute bg-white rounded-full animate-twinkle"
                    style={{
                      top: star.top,
                      left: star.left,
                      width: star.width,
                      height: star.height,
                      animationDelay: star.animationDelay,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          {/* Animated Blobs - Enhanced contrast colors for light mode */}
          <div className="absolute top-[10%] -left-[10%] w-[35vw] h-[35vw] bg-purple-300/40 dark:bg-royal-900/30 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[80px] animate-blob"></div>
          <div className="absolute bottom-[20%] -right-[10%] w-[40vw] h-[40vw] bg-gold-300/40 dark:bg-gold-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 dark:brightness-50 mix-blend-overlay"></div>
          
          {/* Symbolic Floating Elements (Replaces generic shapes) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10 dark:opacity-20">
             <motion.div 
               className="absolute top-20 right-20 text-royal-800 dark:text-royal-200"
               animate={{ rotate: 360, y: [0, -20, 0] }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             >
                <Dna size={300} strokeWidth={0.5} />
             </motion.div>
             <motion.div 
               className="absolute bottom-20 left-20 text-gold-600 dark:text-gold-400"
               animate={{ rotate: -360, scale: [1, 1.1, 1] }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
             >
                <Activity size={250} strokeWidth={0.5} />
             </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="space-y-8 relative text-center lg:text-left">
            
            {/* Badge */}
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-royal-200/50 dark:border-white/10 shadow-lg shadow-royal-900/5 text-royal-900 dark:text-gold-400 text-[11px] font-bold tracking-[0.25em] uppercase">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                {language === 'en' ? 'Senior Oncologist • Udaipur' : 'वरिष्ठ ऑन्कोलॉजिस्ट • उदयपुर'}
              </div>
            </Reveal>
            
            {/* Headline */}
            <Reveal delay={0.1}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                {language === 'en' ? 'Redefining' : 'पुनर्परिभाषित'}
                <br />
                <GoldGradientText>
                  {language === 'en' ? 'Cancer Care.' : 'कैंसर देखभाल।'}
                </GoldGradientText>
              </h1>
            </Reveal>
            
            <Reveal delay={0.2}>
              <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {language === 'en'
                  ? "Where 15+ years of world-class expertise meets compassionate, personalized healing. Your journey to recovery starts here."
                  : "जहां 15+ वर्षों की विश्व स्तरीय विशेषज्ञता दयालु, व्यक्तिगत उपचार से मिलती है। आपकी रिकवरी की यात्रा यहीं से शुरू होती है।"}
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start items-center">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" className="w-full h-14 px-8 text-base shadow-2xl shadow-royal-900/30 hover:shadow-royal-900/50">
                      {UI_TEXT.bookNow[language]}
                  </Button>
                </Link>
                <Link to="/symptoms" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full h-14 px-8 text-base backdrop-blur-md bg-white/50 dark:bg-white/5 border-slate-300 dark:border-white/20">
                      {UI_TEXT.learnMore[language]}
                  </Button>
                </Link>
              </div>
            </Reveal>

            {/* Stats */}
            <Reveal delay={0.4}>
              <div className="pt-8 border-t border-slate-200 dark:border-white/10 mt-8">
                  <div className="flex justify-center lg:justify-between max-w-md mx-auto lg:mx-0 gap-8">
                      {STATS.map((stat, idx) => {
                        const { to, suffix, decimals } = parseStat(stat.value);
                        return (
                          <div key={idx} className="text-center lg:text-left">
                              <p className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-1">
                                <AnimatedCounter to={to} suffix={suffix} decimals={decimals} duration={2} />
                              </p>
                              <p className="text-[10px] text-slate-500 dark:text-gold-500/80 font-bold uppercase tracking-widest">{stat.label[language]}</p>
                          </div>
                        );
                      })}
                  </div>
              </div>
            </Reveal>
          </div>

          {/* Abstract 3D Visual */}
          <div className="relative hidden lg:flex h-[800px] w-full items-center justify-center perspective-[2000px]">
            <motion.div 
                animate={{ rotateY: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                className="relative w-[500px] h-[500px] preserve-3d"
            >
                {/* Orbital Rings */}
                {[1, 2, 3].map((i) => (
                    <motion.div 
                        key={i}
                        className={`absolute inset-0 rounded-full border border-royal-900/10 dark:border-white/10`}
                        style={{ 
                            width: `${100 + i * 20}%`, 
                            height: `${100 + i * 20}%`,
                            top: `${-(i * 10)}%`,
                            left: `${-(i * 10)}%`,
                            transform: `rotateX(${60 + i * 5}deg) rotateY(${i * 10}deg)`
                        }}
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 40 - i * 5, repeat: Infinity, ease: "linear" }}
                    />
                ))}

                {/* Central DNA Core */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                        className="relative w-64 h-64 rounded-full bg-gradient-to-br from-white via-royal-50 to-royal-100 dark:from-slate-800 dark:via-slate-900 dark:to-black shadow-[0_20px_50px_rgba(30,58,138,0.15)] dark:shadow-[0_0_100px_rgba(217,119,6,0.3)] flex items-center justify-center z-10"
                        animate={{ 
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold-500/20 to-transparent blur-xl"></div>
                        <Dna className="w-32 h-32 text-royal-900 dark:text-gold-400 drop-shadow-2xl" strokeWidth={1} />
                        
                        {/* Floating Particles */}
                        {[...Array(5)].map((_, i) => (
                            <motion.div 
                                key={i}
                                className="absolute w-3 h-3 bg-gold-400 rounded-full blur-[1px]"
                                animate={{
                                    x: [0, (Math.random() - 0.5) * 200],
                                    y: [0, (Math.random() - 0.5) * 200],
                                    opacity: [0, 1, 0],
                                    scale: [0, 1.5, 0]
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                            />
                        ))}
                    </motion.div>
                </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- MEET ASHA AI SECTION --- */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900 relative overflow-hidden border-y border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 z-0 opacity-50">
          <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-white to-transparent dark:from-slate-900 dark:to-transparent"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white to-transparent dark:from-slate-900 dark:to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Visual Element - Enhanced */}
            <div className="relative flex items-center justify-center min-h-[350px] order-1 lg:order-2">
              <Reveal>
                <motion.div 
                  animate={{ y: [0, -15, 0] }} 
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-64 h-64 md:w-72 md:h-72 group"
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-royal-300 to-gold-300 dark:from-royal-800 dark:to-gold-800 rounded-full blur-3xl opacity-50 dark:opacity-40 animate-pulse-soft group-hover:opacity-75 transition-opacity duration-500"></div>

                  {/* Outer Orbital Ring */}
                  <motion.div 
                      className="absolute inset-0 border-2 border-royal-300/50 dark:border-gold-500/30 rounded-full"
                      style={{ transform: 'rotateX(70deg) rotateZ(-10deg)' }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Inner Orbital Ring */}
                  <motion.div 
                      className="absolute inset-8 border border-dashed border-royal-200/80 dark:border-gold-400/30 rounded-full"
                      style={{ transform: 'rotateX(-65deg) rotateY(20deg)' }}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Main Orb */}
                  <div className="relative w-full h-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-full shadow-2xl border border-white/50 dark:border-white/10 flex items-center justify-center p-4">
                      
                      {/* Inner Glow */}
                      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-white to-gold-100 dark:from-royal-800 dark:to-gold-900 opacity-80 dark:opacity-50 blur-lg animate-pulse-soft"></div>

                      {/* Central Sparkle Icon */}
                      <Sparkles 
                          size={80} 
                          strokeWidth={0.75} 
                          className="text-royal-700 dark:text-gold-400 relative z-10 group-hover:scale-110 group-hover:rotate-[12deg] transition-transform duration-700 ease-in-out drop-shadow-[0_0_10px_rgba(217,119,6,0.5)]"
                      />

                      {/* Twinkling particles inside the orb */}
                      <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute top-[20%] left-[30%] w-1 h-1 bg-white rounded-full animate-twinkle" style={{animationDelay: '0s'}}></div>
                          <div className="absolute top-[50%] left-[80%] w-1.5 h-1.5 bg-white rounded-full animate-twinkle" style={{animationDelay: '1s'}}></div>
                          <div className="absolute top-[75%] left-[40%] w-1 h-1 bg-white rounded-full animate-twinkle" style={{animationDelay: '2s'}}></div>
                          <div className="absolute top-[80%] left-[15%] w-1.5 h-1.5 bg-white rounded-full animate-twinkle" style={{animationDelay: '3s'}}></div>
                      </div>
                  </div>
                </motion.div>
              </Reveal>
            </div>
            
            {/* Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <Reveal>
                <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-6">
                  Meet <GoldGradientText>Asha</GoldGradientText>,
                  <br />
                  <span className="text-3xl sm:text-4xl">{language === 'en' ? 'Your Compassionate AI Guide' : 'आपकी करुणामय AI गाइड'}</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-10">
                  {language === 'en'
                    ? "Asha, meaning 'Hope', is more than an AI. She's your 24/7 companion, assistant of Dr. Rathore, to simplify complex oncology topics, answer your questions instantly, and offer a moment of clarity whenever you need it."
                    : "आशा, जिसका अर्थ है 'Hope', एक AI से बढ़कर है। वह आपकी 24/7 साथी, डॉ. राठौड़ की सहायक है, ताकि जटिल ऑन्कोलॉजी विषयों को सरल बनाया जा सके, आपके सवालों का तुरंत जवाब दिया जा सके, और जब भी आपको आवश्यकता हो, स्पष्टता का एक क्षण प्रदान किया जा सके।"}
                </p>
              </Reveal>
              
              <div className="space-y-6 mb-12 max-w-md mx-auto lg:mx-0">
                {capabilities.map((cap, index) => (
                  <Reveal key={index} delay={0.1 + index * 0.1} width="100%">
                    <div className="flex items-start gap-4 text-left">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-royal-800 dark:text-gold-500">
                        <cap.icon size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-slate-800 dark:text-white">{cap.title[language]}</h4>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{cap.desc[language]}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              
              <Reveal delay={0.4}>
                <Button variant="primary" onClick={() => openAiAssistant()} className="px-8 py-4 text-lg">
                  <MessageCircleQuestion className="mr-2" />
                  {language === 'en' ? 'Ask Asha Now' : 'आशा से अभी पूछें'}
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- KNOWLEDGE CENTER SECTION (3D GLASS CARDS) --- */}
      <section className="py-20 md:py-32 bg-slate-100 dark:bg-slate-950 relative">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16 md:mb-24">
                <Reveal width="100%">
                    <span className="text-gold-600 dark:text-gold-500 font-bold tracking-[0.25em] uppercase text-xs mb-4 block">Knowledge Center</span>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6 text-slate-900 dark:text-white">
                        {language === 'en' ? "Understanding Cancer" : "कैंसर को समझना"}
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto font-medium">
                        {language === 'en' ? "Navigate through our comprehensive guides on symptoms, types, and treatments." : "लक्षणों, प्रकारों और उपचारों पर हमारे व्यापक गाइड के माध्यम से नेविगेट करें।"}
                    </p>
                </Reveal>
            </div>

            <div ref={knowledgeContainerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {knowledgeLinks.map((link, index) => {
                    const AnimatedIcon = iconMap[link.path] || link.icon;
                    const theme = cardThemes[link.path] || cardThemes['/symptoms'];
                    return (
                        <Reveal key={link.path} delay={index * 0.1}>
                            <MotionLink to={link.path} className="block group h-full">
                                <div className={`relative h-full overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/10 ${theme.shadow}`}>
                                    {/* Gradient Background on Hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                    
                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className="mb-6 flex items-center justify-between">
                                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${theme.iconBg} ${theme.iconColor} shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-6deg]`}>
                                                <AnimatedIcon />
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 group-hover:text-gold-500 transition-colors">
                                                <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                                            </div>
                                        </div>
                                        
                                        <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3 group-hover:text-royal-900 dark:group-hover:text-gold-400 transition-colors">
                                            {link.label[language]}
                                        </h3>
                                        
                                        <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-6 flex-grow">
                                            {link.description[language]}
                                        </p>
                                        
                                        <div className="text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors flex items-center gap-2">
                                            {language === 'en' ? 'Learn More' : 'और जानें'}
                                            <div className="h-px w-8 bg-current opacity-50" />
                                        </div>
                                    </div>
                                </div>
                            </MotionLink>
                        </Reveal>
                    );
                })}
            </div>
        </div>
      </section>
      
      {/* --- QUICK INSIGHT SECTION (ENHANCED FLIP) --- */}
      <section className="py-20 md:py-32 bg-slate-200 dark:bg-slate-900 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05]"></div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
            <div className="text-center mb-12">
                <Reveal width="100%">
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4 text-slate-900 dark:text-white">
                        {language === 'en' ? "Insight of the Moment" : "आज की अंतर्दृष्टि"}
                    </h2>
                </Reveal>
            </div>
            
            <AnimatePresence mode="wait">
              {quickInsight && (
                <motion.div
                  key={quickInsight.item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="perspective-1000"
                >
                  <motion.div
                    className="relative w-full preserve-3d cursor-pointer group"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.8, type: "spring", stiffness: 260, damping: 20 }}
                    onClick={() => setIsFlipped(!isFlipped)}
                  >
                    {/* Front Face */}
                    <div className="bg-white dark:bg-slate-800 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-700 backface-hidden relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-50">
                            <RefreshCw size={24} className="text-slate-400 hover:rotate-180 transition-transform duration-500" onClick={handleShuffle} />
                        </div>
                        <div className="flex flex-col items-center text-center gap-6">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${quickInsight.type === 'fact' ? 'bg-gold-100 text-gold-600 dark:bg-gold-900/30 dark:text-gold-400' : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                                {quickInsight.type === 'fact' ? <Lightbulb size={40} /> : <ShieldX size={40} />}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">
                                    {quickInsight.type === 'fact' ? (language === 'en' ? 'Did You Know?' : 'क्या आप जानते हैं?') : (language === 'en' ? 'Common Myth' : 'आम मिथक')}
                                </h3>
                                <p className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                                    "{quickInsight.item.question[language]}"
                                </p>
                            </div>
                            <span className="mt-4 text-sm font-bold text-royal-600 dark:text-gold-500 animate-pulse">
                                {language === 'en' ? 'Tap to Reveal' : 'जानने के लिए टैप करें'}
                            </span>
                        </div>
                    </div>

                    {/* Back Face */}
                    <div className="absolute inset-0 bg-royal-900 dark:bg-slate-950 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-royal-800 dark:border-slate-800 backface-hidden rotate-y-180 flex flex-col justify-center items-center text-center">
                        <h3 className="text-gold-400 font-bold uppercase tracking-widest mb-6">
                            {quickInsight.type === 'fact' ? (language === 'en' ? 'The Fact' : 'तथ्य') : (language === 'en' ? 'The Reality' : 'वास्तविकता')}
                        </h3>
                        <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8">
                            {quickInsight.item.answer[language]}
                        </p>
                        <Button 
                            variant="secondary" 
                            onClick={(e) => { e.stopPropagation(); }}
                            className="bg-gold-500 hover:bg-gold-400 text-slate-900 border-none"
                        >
                            <Link to={quickInsight.type === 'fact' ? '/facts' : '/myths'}>
                                {language === 'en' ? 'Read More' : 'और पढ़ें'}
                            </Link>
                        </Button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="py-20 md:py-32 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
               <div className="relative pl-8 md:pl-12 border-l-2 border-slate-200 dark:border-slate-800 space-y-16">
                  {journeySteps.map((step, index) => (
                    <Reveal key={index} delay={index * 0.1} width="100%">
                      <div className="relative">
                        <span className="absolute -left-[41px] md:-left-[57px] top-0 flex h-5 w-5 md:h-7 md:w-7 items-center justify-center rounded-full ring-4 ring-white dark:ring-slate-950 bg-royal-100 dark:bg-royal-900">
                           <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-royal-600 dark:bg-gold-500"></div>
                        </span>
                        <div className="flex items-start gap-6">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 shadow-sm border border-slate-100 dark:border-slate-800">
                                <step.icon size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{step.title[language]}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc[language]}</p>
                            </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
               </div>
            </div>
            <div className="order-1 lg:order-2 text-center lg:text-left">
               <Reveal>
                  <span className="text-royal-600 dark:text-gold-500 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Our Process</span>
                  <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-slate-900 dark:text-white">
                    {language === 'en' ? "Your Journey, Guided." : "आपकी यात्रा, निर्देशित।"}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
                    {language === 'en' ? "A structured, compassionate approach ensures you are never alone. From the first consultation to long-term survivorship, we walk with you." : "एक संरचित, दयालु दृष्टिकोण यह सुनिश्चित करता है कि आप कभी अकेले नहीं हैं। पहले परामर्श से लेकर दीर्घकालिक उत्तरजीविता तक, हम आपके साथ चलते हैं।"}
                  </p>
                  <Link to="/about">
                    <Button variant="outline" className="px-8">{UI_TEXT.learnMore[language]}</Button>
                  </Link>
               </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION (DUAL MARQUEE) --- */}
      <section className="py-20 md:py-32 bg-slate-100 dark:bg-slate-900 overflow-hidden relative">
        <div className="container mx-auto px-4 mb-16 text-center relative z-10">
             <Reveal>
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
                     <Star className="w-4 h-4 text-gold-500 fill-current" />
                     <span className="font-bold text-slate-700 dark:text-slate-300 text-xs tracking-wide">TRUSTED BY 5000+ PATIENTS</span>
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-4 text-slate-900 dark:text-white">
                    {language === 'en' ? "Stories of Hope" : "आशा की कहानियाँ"}
                </h2>
             </Reveal>
        </div>

        {/* Gradient Masks - Updated to match slate-100 */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-slate-100 dark:from-slate-900 to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-slate-100 dark:from-slate-900 to-transparent z-20 pointer-events-none"></div>

        {/* Row 1: Left to Right */}
        <div className="mb-8 flex overflow-hidden">
             <div className="flex gap-6 animate-[scroll_60s_linear_infinite] w-max px-4 hover:[animation-play-state:paused]">
                {testimonialRow1.map((t, idx) => (
                    <GlassCard key={`row1-${idx}`} className="w-[350px] p-8 bg-white/80 dark:bg-slate-800/80">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} className={`fill-current ${i < t.rating ? 'text-gold-400' : 'text-slate-300 dark:text-slate-600'}`} />
                            ))}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed text-sm">"{t.text[language]}"</p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                <img src={t.avatar} alt={`Testimonial from ${t.name[language]}, a patient of Dr. Narendra Rathore in Udaipur`} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{t.name[language]}</p>
                                {t.reviewerMeta && <p className="text-[10px] text-slate-500 uppercase font-bold">{t.reviewerMeta[language]}</p>}
                            </div>
                        </div>
                    </GlassCard>
                ))}
             </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex overflow-hidden">
             <div className="flex gap-6 animate-[scroll_60s_linear_infinite_reverse] w-max px-4 hover:[animation-play-state:paused]">
                {testimonialRow2.map((t, idx) => (
                    <GlassCard key={`row2-${idx}`} className="w-[350px] p-8 bg-white/80 dark:bg-slate-800/80">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} className={`fill-current ${i < t.rating ? 'text-gold-400' : 'text-slate-300 dark:text-slate-600'}`} />
                            ))}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 mb-6 italic leading-relaxed text-sm">"{t.text[language]}"</p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                                <img src={t.avatar} alt={`Testimonial from ${t.name[language]}, a patient of Dr. Narendra Rathore in Udaipur`} className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{t.name[language]}</p>
                                {t.reviewerMeta && <p className="text-[10px] text-slate-500 uppercase font-bold">{t.reviewerMeta[language]}</p>}
                            </div>
                        </div>
                    </GlassCard>
                ))}
             </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
