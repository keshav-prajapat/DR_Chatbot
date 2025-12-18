import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useInView } from 'framer-motion';
import { HeartHandshake, Lightbulb, Users, GraduationCap, Award, Mic, BookOpen, FlaskConical, Quote, Sparkles, ArrowRight, Activity, Stethoscope, Dna, Microscope, ShieldCheck, Heart } from 'lucide-react';
import { useAppContext } from '../App';
import { CONTACT_INFO, UI_TEXT } from '../constants';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import GoBackButton from '../components/GoBackButton';

// --- Local Components ---

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const ySpring = useSpring(y, { stiffness: 300, damping: 30 });

  const transform = useMotionTemplate`perspective(1000px) rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(yPct * -10);
    y.set(xPct * 10); 
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

const AnimatedSignature = () => {
  return (
    <svg width="200" height="60" viewBox="0 0 200 60" className="text-royal-800 dark:text-gold-500 overflow-visible">
      <motion.path
        d="M10,40 Q30,10 50,40 T90,40 T130,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M140,30 Q150,10 160,30 T180,30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeInOut", delay: 1 }}
      />
      <motion.circle 
        cx="190" cy="30" r="2" 
        fill="currentColor"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 2, duration: 0.3 }}
      />
    </svg>
  );
};

const About: React.FC = () => {
  const { language } = useAppContext();

  // --- Data ---

  const philosophy = [
    {
      icon: HeartHandshake,
      title: { en: "Compassionate Care", hi: "करुणामय देखभाल" },
      text: { en: "Every patient is treated as family, with empathy, respect, and unwavering support throughout their entire journey.", hi: "प्रत्येक रोगी के साथ परिवार के सदस्य के रूप में व्यवहार किया जाता है, उनकी पूरी यात्रा के दौरान सहानुभूति, सम्मान और अटूट समर्थन के साथ।" },
      gradient: "from-rose-50 to-white dark:from-rose-950/30 dark:to-slate-900",
      accent: "text-rose-500",
      border: "border-rose-100 dark:border-rose-900",
    },
    {
      icon: Lightbulb,
      title: { en: "Medical Innovation", hi: "चिकित्सा नवाचार" },
      text: { en: "Continuously integrating the latest research, technology, and treatment protocols to ensure the best possible outcomes.", hi: "सर्वोत्तम संभव परिणाम सुनिश्चित करने के लिए नवीनतम अनुसंधान, प्रौद्योगिकी और उपचार प्रोटोकॉल को लगातार एकीकृत करना।" },
      gradient: "from-sky-50 to-white dark:from-sky-950/30 dark:to-slate-900",
      accent: "text-sky-500",
      border: "border-sky-100 dark:border-sky-900",
    },
    {
      icon: Users,
      title: { en: "Collaborative Approach", hi: "सहयोगी दृष्टिकोण" },
      text: { en: "Working closely with patients and their families to co-create transparent, personalized treatment plans that align with their goals.", hi: "रोगियों और उनके परिवारों के साथ मिलकर पारदर्शी, व्यक्तिगत उपचार योजनाएं बनाना जो उनके लक्ष्यों के अनुरूप हों।" },
      gradient: "from-emerald-50 to-white dark:from-emerald-950/30 dark:to-slate-900",
      accent: "text-emerald-500",
      border: "border-emerald-100 dark:border-emerald-900",
    }
  ];

  const expertise = [
    {
      icon: GraduationCap,
      year: "2008",
      title: { en: "MD in Oncology", hi: "एमडी (ऑन्कोलॉजी)" },
      text: { en: "Top-tier medical education with a specialized focus on cancer treatment from its earliest stages.", hi: "प्रारंभिक चरणों से ही कैंसर के उपचार पर विशेष ध्यान देने के साथ शीर्ष स्तरीय चिकित्सा शिक्षा।" }
    },
    {
      icon: Award,
      year: "2012",
      title: { en: "Vice President, AROI Rajasthan", hi: "उपाध्यक्ष, AROI राजस्थान" },
      text: { en: "A leadership role in the Association of Radiation Oncologists of India, shaping the future of oncology in the region.", hi: "एसोसिएशन ऑफ रेडिएशन ऑन्कोलॉजिस्ट ऑफ इंडिया में एक नेतृत्व की भूमिका, क्षेत्र में ऑन्कोलॉजी के भविष्य को आकार देना।" }
    },
    {
      icon: FlaskConical,
      year: "2015",
      title: { en: "Advanced Therapies Specialist", hi: "उन्नत उपचारों में विशेषज्ञ" },
      text: { en: "Expertise in Chemotherapy, Immunotherapy, Hormone Therapy, and Targeted Therapy for comprehensive care.", hi: "व्यापक देखभाल के लिए कीमोथेरेपी, इम्यूनोथेरेपी, हार्मोन थेरेपी और लक्षित थेरेपी में विशेषज्ञता।" }
    },
    {
      icon: Mic,
      year: "Present",
      title: { en: "National Speaker & Educator", hi: "राष्ट्रीय वक्ता और शिक्षक" },
      text: { en: "Frequently invited to share insights and knowledge at national conferences, contributing to the wider medical community.", hi: "व्यापक चिकित्सा समुदाय में योगदान देते हुए, राष्ट्रीय सम्मेलनों में अंतर्दृष्टि और ज्ञान साझा करने के लिए अक्सर आमंत्रित किया जाता है।" }
    },
  ];

  const careMoments = [
    {
      icon: Stethoscope,
      title: { en: "Precise Diagnosis", hi: "सटीक निदान" },
      desc: { en: "Advanced imaging & biopsy", hi: "उन्नत इमेजिंग और बायोप्सी" },
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
    },
    {
      icon: Heart,
      title: { en: "Empathic Support", hi: "सहानुभूतिपूर्ण समर्थन" },
      desc: { en: "Emotional & mental care", hi: "भावनात्मक और मानसिक देखभाल" },
      color: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400"
    },
    {
      icon: Microscope,
      title: { en: "Research Driven", hi: "अनुसंधान संचालित" },
      desc: { en: "Latest treatment protocols", hi: "नवीनतम उपचार प्रोटोकॉल" },
      color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
    },
    {
      icon: ShieldCheck,
      title: { en: "Survivorship", hi: "उत्तरजीविता" },
      desc: { en: "Life beyond cancer", hi: "कैंसर से परे जीवन" },
      color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
    }
  ];

  // --- Scroll & Animation Hooks ---

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  // Adjusted text animations based on scroll
  const textY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);

  const timelineRef = useRef(null);
  const { scrollYProgress: timelineProgress } = useScroll({
      target: timelineRef,
      offset: ["start center", "end center"]
  });
  const lineDraw = useTransform(timelineProgress, [0, 1], [0, 1]);

  const heroTitle = language === 'en' ? "Dr. Narendra Rathore" : "डॉ. नरेंद्र राठौड़";
  
  return (
    <div className="bg-slate-50 dark:bg-slate-950 overflow-x-hidden">
      
      {/* 1. Cinematic Symbol Hero */}
      <section ref={heroRef} className="relative h-[90vh] overflow-hidden bg-slate-900">
        {/* Abstract Symbolic Background */}
        <div className="absolute inset-0 z-0">
            {/* Dark Gradient Base */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-royal-950 to-slate-900"></div>
            
            {/* Large Faint Symbols */}
            <div className="absolute -right-20 -bottom-20 opacity-5 text-gold-500">
                <Dna size={600} strokeWidth={0.5} />
            </div>
            <div className="absolute -left-20 top-20 opacity-5 text-royal-400">
                <Activity size={400} strokeWidth={0.5} />
            </div>

            {/* Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>
        
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center container mx-auto px-4">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="space-y-6">
            <Reveal>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold-300 text-xs font-bold uppercase tracking-[0.2em] mb-4 shadow-lg shadow-black/20">
                    <Sparkles size={12} />
                    <span>{language === 'en' ? 'Senior Oncologist' : 'वरिष्ठ ऑन्कोलॉजिस्ट'}</span>
                </div>
            </Reveal>
            <motion.h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1] tracking-tight text-shadow-xl">
              {heroTitle}
            </motion.h1>
             <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-lg md:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed"
              >
               {language === 'en' ? "A lifelong dedication to the art of healing and the science of hope." : "उपचार की कला और आशा के विज्ञान के लिए एक आजीवन समर्पण।"}
            </motion.p>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
            style={{ opacity: textOpacity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/50"
        >
            <span className="text-[10px] uppercase tracking-widest">Scroll</span>
            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-px h-12 bg-gradient-to-b from-white to-transparent"
            />
        </motion.div>
      </section>

      {/* 2. Magazine-Style Bio with Symbolic Portrait */}
      <div id="about" className="relative z-30 -mt-20">
        <div className="container mx-auto px-4">
          <GoBackButton />
          
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-8 md:p-16 border border-slate-200 dark:border-slate-800 relative overflow-hidden">
             {/* Decorative Background Text */}
             <div className="absolute top-0 right-0 -mt-10 -mr-10 text-[15rem] font-serif font-bold text-slate-50 dark:text-slate-800/50 opacity-50 pointer-events-none select-none">
                NR
             </div>

             <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center relative z-10">
                {/* Symbolic Portrait Card */}
                <div className="lg:col-span-5">
                    <Reveal>
                        <div className="relative group">
                            {/* Abstract Glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500 to-royal-600 rounded-3xl rotate-6 group-hover:rotate-3 transition-transform duration-500 opacity-20 blur-2xl"></div>
                            
                            {/* The Card */}
                            <div className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-2xl border-4 border-white dark:border-slate-800 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex flex-col items-center justify-center text-center p-8 group">
                                <img
                                    src="/assets/doctor-image.jpg"
                                    alt="Dr. Narendra Rathore Senior Cancer Specialist and Oncologist in Udaipur"
                                    className="w-48 h-48 rounded-full object-cover mb-8 shadow-inner border-4 border-white dark:border-slate-700 group-hover:scale-105 transition-transform duration-500"
                                    onError={(e) => {
                                        // Fallback if image fails
                                        e.currentTarget.style.display = 'none';
                                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                    }}
                                />
                                <div className="hidden w-32 h-32 rounded-full bg-white dark:bg-slate-800 shadow-inner flex items-center justify-center mb-8 border border-slate-200 dark:border-slate-700">
                                    <Stethoscope size={64} className="text-royal-800 dark:text-gold-500" />
                                </div>

                                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">Dr. Narendra Rathore</h3>
                                <p className="text-sm font-bold text-gold-600 dark:text-gold-500 uppercase tracking-widest mb-6">Expert Oncologist</p>
                                
                                <div className="w-full h-px bg-slate-300 dark:bg-slate-700 mb-6"></div>
                                
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 justify-center text-slate-600 dark:text-slate-400 text-sm">
                                        <Award size={16} />
                                        <span>15+ Years Experience</span>
                                    </div>
                                    <div className="flex items-center gap-3 justify-center text-slate-600 dark:text-slate-400 text-sm">
                                        <GraduationCap size={16} />
                                        <span>MD Oncology</span>
                                    </div>
                                </div>

                                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-gold-500 to-royal-600"></div>
                            </div>
                        </div>
                    </Reveal>
                </div>
                
                <div className="lg:col-span-7 space-y-8">
                    <Reveal delay={0.2}>
                        <Quote className="w-16 h-16 text-gold-500/20 mb-6" />
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-6">
                            {language === 'en' ? "Redefining Cancer Care in Udaipur" : "उदयपुर में कैंसर देखभाल को पुनर्परिभाषित करना"}
                        </h2>
                        <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                            <p>
                                {language === 'en' 
                                ? "Dr. Narendra Rathore stands as a pillar of strength and expertise in the medical community. With over 15 years of dedicated service in Oncology, he has not just treated a disease but has transformed countless lives through early detection, advanced treatment protocols, and compassionate post-care support."
                                : "डॉ. नरेंद्र राठौड़ चिकित्सा समुदाय में शक्ति और विशेषज्ञता के स्तंभ के रूप में खड़े हैं। ऑन्कोलॉजी में 15 से अधिक वर्षों की समर्पित सेवा के साथ, उन्होंने न केवल एक बीमारी का इलाज किया है, बल्कि शीघ्र पहचान, उन्नत उपचार प्रोटोकॉल और दयालु देखभाल के माध्यम से अनगिनत जीवन बदल दिए हैं।"}
                            </p>
                            <p>
                                {language === 'en'
                                ? "His approach is holistic—combining the precision of modern science with the warmth of traditional care. He believes that healing begins the moment a patient feels heard and understood."
                                : "उनका दृष्टिकोण समग्र है—आधुनिक विज्ञान की सटीकता को पारंपरिक देखभाल की गर्मजोशी के साथ जोड़ना। उनका मानना है कि उपचार उसी क्षण शुरू हो जाता है जब रोगी को लगता है कि उसे सुना और समझा गया है।"}
                            </p>
                        </div>
                        
                        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Signature</p>
                                <AnimatedSignature />
                            </div>
                            <div className="flex gap-4">
                                <a href={CONTACT_INFO.social.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-royal-800 dark:hover:text-gold-400 hover:border-royal-800 dark:hover:border-gold-400 transition-all">
                                    <Users size={20} />
                                </a>
                                <a href="mailto:contact@drnarendrarathore.com" className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-royal-800 dark:hover:text-gold-400 hover:border-royal-800 dark:hover:border-gold-400 transition-all">
                                    <ArrowRight size={20} className="-rotate-45" />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 3. 3D Tilt Cards for Philosophy */}
      <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
              <Reveal>
                  <div className="text-center mb-16 md:mb-24">
                      <span className="text-gold-600 dark:text-gold-500 font-bold tracking-[0.25em] uppercase text-xs mb-4 block">Core Values</span>
                      <h2 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 dark:text-white">
                          {language === 'en' ? "My Guiding Philosophy" : "मेरा मार्गदर्शक दर्शन"}
                      </h2>
                  </div>
              </Reveal>
              
              <div className="grid md:grid-cols-3 gap-8">
                  {philosophy.map((item, index) => (
                      <Reveal key={index} delay={index * 0.1}>
                          <TiltCard className="h-full">
                              <div className={`h-full p-8 rounded-3xl bg-gradient-to-br ${item.gradient} backdrop-blur-sm border ${item.border} shadow-xl hover:shadow-2xl transition-shadow flex flex-col items-center text-center group`}>
                                  <div className={`w-20 h-20 rounded-2xl bg-white dark:bg-slate-900 shadow-md flex items-center justify-center mb-8 ${item.accent} group-hover:scale-110 transition-transform duration-300`}>
                                      <item.icon size={36} />
                                  </div>
                                  <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">
                                      {item.title[language]}
                                  </h3>
                                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                      {item.text[language]}
                                  </p>
                              </div>
                          </TiltCard>
                      </Reveal>
                  ))}
              </div>
          </div>
      </section>
      
      {/* 4. Interactive Scroll-Drawn Timeline */}
      <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
                  <div className="lg:sticky lg:top-32 self-start">
                      <Reveal>
                          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-slate-900 dark:text-white mb-8">
                              {language === 'en' ? "A Foundation of Excellence" : "उत्कृष्टता की नींव"}
                          </h2>
                          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10 max-w-md">
                              {language === 'en' ? "Tracing the milestones of a career dedicated to mastering oncology and serving the community." : "ऑन्कोलॉजी में महारत हासिल करने और समुदाय की सेवा करने के लिए समर्पित करियर के मील के पत्थर को ट्रेस करना।"}
                          </p>
                          <div className="hidden lg:block">
                              <Button variant="outline" onClick={() => window.open(CONTACT_INFO.social.linkedin, '_blank')} className="px-8">
                                  {language === 'en' ? "View Full Profile" : "पूर्ण प्रोफ़ाइल देखें"}
                              </Button>
                          </div>
                      </Reveal>
                  </div>

                  <div ref={timelineRef} className="relative pl-8 md:pl-12">
                      {/* Timeline Line Container */}
                      <div className="absolute left-[7px] md:left-[11px] top-4 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800">
                          <motion.div 
                              className="w-full bg-gold-500 origin-top"
                              style={{ height: "100%", scaleY: lineDraw }}
                          />
                      </div>

                      <div className="space-y-16">
                          {expertise.map((item, index) => (
                              <Reveal key={index} width="100%">
                                  <div className="relative group">
                                      {/* Node */}
                                      <div className="absolute -left-[33px] md:-left-[45px] top-1.5 w-5 h-5 md:w-7 md:h-7 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-200 dark:border-slate-700 group-hover:border-gold-500 transition-colors z-10 shadow-sm">
                                          <div className="absolute inset-0 rounded-full bg-gold-500 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
                                      </div>
                                      
                                      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                                          <span className="text-sm font-bold text-gold-600 dark:text-gold-500 bg-gold-50 dark:bg-gold-900/20 px-3 py-1 rounded-full self-start">
                                              {item.year}
                                          </span>
                                          <div>
                                              <div className="flex items-center gap-3 mb-2">
                                                  <item.icon size={20} className="text-royal-800 dark:text-slate-300" />
                                                  <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white">
                                                      {item.title[language]}
                                                  </h3>
                                              </div>
                                              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                  {item.text[language]}
                                              </p>
                                          </div>
                                      </div>
                                  </div>
                              </Reveal>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* 5. 'Moments of Care' Symbolic Gallery */}
      <section className="py-20 md:py-32 bg-slate-50 dark:bg-slate-950 overflow-hidden">
          <div className="container mx-auto px-4 mb-12 flex justify-between items-end">
              <Reveal>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white">
                      {language === 'en' ? "Moments of Care" : "देखभाल के क्षण"}
                  </h2>
              </Reveal>
              <div className="hidden md:flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-royal-800 dark:bg-gold-500"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
                  <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></div>
              </div>
          </div>
          
          <div className="relative w-full">
              <div className="flex gap-6 overflow-x-auto pb-12 px-4 md:px-8 snap-x scrollbar-hide">
                  {careMoments.map((moment, idx) => (
                      <motion.div 
                          key={idx}
                          initial={{ opacity: 0, x: 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1, duration: 0.5 }}
                          viewport={{ once: true }}
                          className="relative flex-shrink-0 w-[280px] sm:w-[320px] aspect-[4/5] rounded-3xl overflow-hidden snap-center group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl"
                      >
                          <div className={`absolute inset-0 opacity-10 ${moment.color.split(' ')[0]}`}></div>
                          
                          <div className="h-full flex flex-col items-center justify-center p-8 text-center relative z-10">
                              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-md ${moment.color}`}>
                                  <moment.icon size={32} />
                              </div>
                              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-2">
                                  {moment.title[language]}
                              </h3>
                              <p className="text-slate-500 dark:text-slate-400 font-medium">
                                  {moment.desc[language]}
                              </p>
                          </div>

                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </motion.div>
                  ))}
                  {/* End Spacer */}
                  <div className="w-4 md:w-8 flex-shrink-0"></div>
              </div>
          </div>
      </section>
      
      {/* CTA SECTION */}
      <section className="relative py-24 bg-royal-900 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <Reveal>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-md text-gold-400 mb-8 border border-white/10">
                <Activity size={32} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-6">
              {language === 'en' ? "Begin Your Journey to Wellness" : "स्वस्थता की ओर अपनी यात्रा शुरू करें"}
            </h2>
            <p className="text-royal-200 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              {language === 'en' ? "Take the first and most important step. Schedule a personal consultation with Dr. Rathore to discuss your path to recovery." : "पहला और सबसे महत्वपूर्ण कदम उठाएं। अपनी रिकवरी के रास्ते पर चर्चा करने के लिए डॉ. राठौड़ के साथ एक व्यक्तिगत परामर्श निर्धारित करें।"}
            </p>
            <Button 
              variant="secondary" 
              onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
              className="px-10 py-5 text-lg shadow-xl shadow-gold-500/20"
            >
              {UI_TEXT.bookNow[language]}
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;