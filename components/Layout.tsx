import React, { useState, useEffect, Fragment, useRef, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { 
  Phone, MessageCircle, 
  MapPin, Clock, Facebook, Twitter, Linkedin, Youtube, ChevronDown, Plus, Search, ChevronRight, ChevronLeft, Sparkles, Mail, UserPlus, ArrowRight, Info, Calendar, X, Globe, Moon, Sun, Home, User
} from 'lucide-react';
import { useAppContext, useAiAssistant } from '../App';
import { CONTACT_INFO, NAV_STRUCTURE, UI_TEXT } from '../constants';
import { LocalizedString } from '../types';
import Button from './Button';
import ScrollToTopButton from './ScrollToTopButton';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import GlobalSearch from './GlobalSearch';
import AiAssistant from './AiAssistant';

// --- Configuration & Helpers ---

const socialLinks = [
  { name: 'Facebook', href: CONTACT_INFO.social.facebook, icon: Facebook, colorClass: 'facebook', glow: 'hover:shadow-lg hover:shadow-[#1877F2]/40' },
  { name: 'Twitter', href: CONTACT_INFO.social.twitter, icon: Twitter, colorClass: 'twitter', glow: 'hover:shadow-lg hover:shadow-[#1DA1F2]/40' },
  { name: 'LinkedIn', href: CONTACT_INFO.social.linkedin, icon: Linkedin, colorClass: 'linkedin', glow: 'hover:shadow-lg hover:shadow-[#0A66C2]/40' },
  { name: 'YouTube', href: CONTACT_INFO.social.youtube, icon: Youtube, colorClass: 'youtube', glow: 'hover:shadow-lg hover:shadow-[#FF0000]/40' },
];

const getSocialHoverClasses = (colorClass: string) => {
    switch (colorClass) {
        case 'facebook': return 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white';
        case 'twitter': return 'hover:bg-[#1DA1F2] hover:border-[#1DA1F2] hover:text-white';
        case 'linkedin': return 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white';
        case 'youtube': return 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white';
        default: return '';
    }
};

// --- Sub-Components ---

const TopBar: React.FC<{ visible: boolean }> = ({ visible }) => {
  const { language } = useAppContext();
  
  return (
    <motion.div
      initial={{ height: 'auto', opacity: 1 }}
      animate={{ 
        height: visible ? 'auto' : 0, 
        opacity: visible ? 1 : 0,
        marginBottom: visible ? 0 : 0
      }}
      transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
      className="bg-royal-950 text-slate-300 hidden lg:block overflow-hidden relative z-[51] border-b border-white/5"
    >
      <div className="container mx-auto px-8 py-2.5 flex justify-between items-center text-[11px] font-medium tracking-wide uppercase">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 hover:text-gold-400 transition-colors cursor-default">
            <Clock size={12} className="text-gold-500" />
            <span>{CONTACT_INFO.timings[language]}</span>
          </div>
          <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 hover:text-gold-400 transition-colors">
            <Mail size={12} className="text-gold-500" />
            <span className="lowercase tracking-normal">{CONTACT_INFO.email}</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
           <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-2 hover:text-gold-400 transition-colors">
            <Phone size={12} className="text-gold-500" />
            <span className="font-mono font-bold tracking-normal">{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <div className="w-px h-3 bg-white/10"></div>
          <div className="flex gap-3">
            {socialLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
                aria-label={link.name}
              >
                <link.icon size={12} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FooterAccordion: React.FC<{ title: string; links: { path: string; label: LocalizedString; }[] }> = ({ title, links }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, playTick } = useAppContext();

  return (
    <div className="border-b border-white/5 last:border-b-0">
      <button
        onClick={() => { playTick(); setIsOpen(!isOpen); }}
        className="w-full flex justify-between items-center py-5 text-left group"
      >
        <h4 className="font-serif font-bold text-base text-slate-200 group-hover:text-gold-400 transition-colors">{title}</h4>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border border-white/10 group-hover:border-gold-500/50 transition-all duration-300 ${isOpen ? 'bg-gold-500 text-slate-900 rotate-180' : 'text-slate-500'}`}>
            <ChevronDown size={14} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <ul className="pb-6 space-y-3 pl-2">
              {links.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="relative group text-slate-400 hover:text-white transition-colors text-sm inline-flex items-center gap-3">
                    <span className="w-1.5 h-px bg-gold-500/50 group-hover:w-3 transition-all duration-300" />
                    {link.label[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer: React.FC = () => {
  const { language, playTick } = useAppContext();
  const [isClinicOpen, setIsClinicOpen] = useState(false);
  
  const mainLinks = [
    NAV_STRUCTURE.find(item => item.path === '/')!,
    NAV_STRUCTURE.find(item => item.path === '/about')!,
    NAV_STRUCTURE.find(item => item.path === '/contact')!,
  ].filter(Boolean);

  const learnColumns = NAV_STRUCTURE.find(item => item.path === '/learn')?.megaMenuColumns || [];

  // Generate vCard Data
  const vCardDataUri = useMemo(() => {
    const vCard = [
        'BEGIN:VCARD', 
        'VERSION:3.0', 
        'N:Rathore;Narendra;;Dr.;', 
        'FN:Dr. Narendra Rathore', 
        'ORG:Dr. Narendra Rathore - Oncology Clinic', 
        `TEL;TYPE=WORK,VOICE:${CONTACT_INFO.phone}`, 
        `EMAIL:${CONTACT_INFO.email}`, 
        `ADR;TYPE=WORK:;;${CONTACT_INFO.address.en};Udaipur;Rajasthan;;`, 
        `URL:${window.location.origin}`, 
        'END:VCARD'
    ].join('\n');
    return `data:text/vcard;charset=utf-8,${encodeURIComponent(vCard)}`;
  }, []);

  // Check Clinic Status
  useEffect(() => {
    const checkClinicStatus = () => {
        const now = new Date();
        const day = now.getDay(); // Sunday - 0, Monday - 1, etc.
        const hour = now.getHours(); // 0-23
        const isOpenToday = day >= 1 && day <= 6;
        const isOpenNow = hour >= 14 && hour < 20;
        setIsClinicOpen(isOpenToday && isOpenNow);
    };
    checkClinicStatus();
    const interval = setInterval(checkClinicStatus, 60000);
    return () => clearInterval(interval);
  }, []);
  
  const servingLocationsTitle: LocalizedString = {
    en: 'Serving Patients from Udaipur and Nearby Districts',
    hi: 'उदयपुर और आस-पास के जिलों के मरीजों की सेवा में'
  };
  
  return (
    <footer className="bg-slate-950 text-slate-300 relative overflow-hidden z-10 border-t border-slate-900">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      {/* Artistic Gradients */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
      <div className="absolute -top-[300px] -left-[100px] w-[600px] h-[600px] bg-royal-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-[300px] -right-[100px] w-[600px] h-[600px] bg-gold-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Local SEO Serving Area */}
      <div className="relative z-20 py-12 md:py-16 border-b border-white/5 bg-black/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-6">
            {servingLocationsTitle[language]}
          </h3>
          <p className="text-slate-400 max-w-4xl mx-auto leading-relaxed text-sm md:text-base">
            Udaipur, Rajsamand, Chittorgarh, Bhilwara, Ajmer, Dungarpur, Banswara, Pratapgarh, kota, Baran, bundi, Sirohi, Pali, Neemuch, Mandsaur, Ratlam, Abu Road, Nathdwara, and Salumbar.
          </p>
        </div>
      </div>
      
      {/* "Next Step" Console */}
      <div className="relative z-20 pt-16 pb-8 md:pt-20 md:pb-12">
        <div className="container mx-auto px-4 md:px-6">
            <div className="bg-gradient-to-r from-royal-900/50 to-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-black/20">
                <div className="text-center md:text-left space-y-2">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">
                        {language === 'en' ? 'Ready to begin your journey?' : 'अपनी यात्रा शुरू करने के लिए तैयार हैं?'}
                    </h3>
                    <p className="text-slate-400 max-w-md mx-auto md:mx-0">
                        {language === 'en' ? 'Schedule a personalized consultation with  today.' : 'आज ही डॉ. राठौड़ के साथ व्यक्तिगत परामर्श निर्धारित करें।'}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                    <Link to="/contact" className="w-full sm:w-auto">
                        <Button variant="secondary" className="w-full sm:w-auto px-8 py-3 text-base shadow-xl shadow-gold-900/20">
                            {UI_TEXT.bookNow[language]}
                        </Button>
                    </Link>
                    <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                        <button className="w-full sm:w-auto px-8 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-white font-bold transition-all duration-300 flex items-center justify-center gap-2 hover:border-white/20">
                            <MessageCircle size={18} />
                            <span>WhatsApp</span>
                        </button>
                    </a>
                </div>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pb-12 pt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 border-b border-white/5 pb-16">
          
          {/* Column 1: Brand & Contact Identity */}
          <div className="md:col-span-4 space-y-8">
            <div className="space-y-4">
                <Link to="/" className="inline-block group" onClick={playTick}>
                <h3 className="text-3xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors tracking-tight">
                    Dr. Narendra Rathore
                </h3>
                <div className="flex items-center gap-3 mt-3">
                    <div className="h-px w-8 bg-gold-500/50"></div>
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-gold-500">Oncology Specialist</p>
                </div>
                </Link>
                <p className="text-slate-400 leading-relaxed text-sm max-w-sm">
                {language === 'en' 
                    ? "Providing world-class, compassionate cancer care in the heart of Udaipur. Your health is our priority."
                    : "उदयपुर के केंद्र में विश्व स्तरीय, दयालु कैंसर देखभाल प्रदान करना। आपका स्वास्थ्य हमारी प्राथमिकता है।"}
                </p>
            </div>

            {/* Live Status & Contact Actions */}
            <div className="space-y-5">
                <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${isClinicOpen ? 'bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`}></div>
                    <span className={`text-xs font-bold uppercase tracking-wider ${isClinicOpen ? 'text-green-400' : 'text-red-400'}`}>
                        {isClinicOpen 
                            ? (language === 'en' ? 'Clinic Open Now' : 'क्लिनिक अभी खुला है') 
                            : (language === 'en' ? 'Clinic Closed' : 'क्लिनिक बंद है')}
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    <a href={CONTACT_INFO.mapUrl} target="_blank" rel="noreferrer" className="flex items-start gap-4 group p-3 -mx-3 rounded-xl hover:bg-white/5 transition-all">
                        <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-gold-400 group-hover:border-gold-500/30 transition-all">
                            <MapPin size={18} />
                        </div>
                        <div className="flex-1">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">Location</span>
                            <span className="text-slate-300 text-sm leading-snug block group-hover:text-white transition-colors">{CONTACT_INFO.address[language]}</span>
                        </div>
                    </a>
                    
                    <div className="flex items-center gap-4">
                         <a href={`tel:${CONTACT_INFO.phone}`} className="flex-1 flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-white/5 transition-all">
                            <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-gold-400 group-hover:border-gold-500/30 transition-all">
                                <Phone size={18} />
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">Call Us</span>
                                <span className="text-white font-mono text-sm tracking-wide block group-hover:text-gold-400 transition-colors">{CONTACT_INFO.phoneDisplay}</span>
                            </div>
                        </a>
                        <a href={vCardDataUri} download="DrNarendraRathore.vcf" className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all" aria-label="Save Contact" title="Save to Contacts">
                            <UserPlus size={20} />
                        </a>
                    </div>
                </div>
            </div>
          </div>

          {/* Desktop Footer Links */}
          <div className="hidden md:col-span-8 md:grid md:grid-cols-4 gap-8">
              <div className="col-span-1">
                 <h4 className="font-serif font-bold text-lg text-white mb-6 flex items-center gap-2">
                   {language === 'en' ? 'Main' : 'मुख्य'}
                   <div className="h-px flex-1 bg-white/10"></div>
                 </h4>
                 <ul className="space-y-4">
                    {mainLinks.map(link => (
                      <li key={link.path}>
                        <Link to={link.path} onClick={playTick} className="group flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-gold-500 transition-colors duration-300" />
                          <span className="group-hover:translate-x-1 transition-transform duration-300">{link.label[language]}</span>
                        </Link>
                      </li>
                    ))}
                 </ul>
              </div>
              
              {/* Combine Learn Columns dynamically but neatly */}
              {learnColumns.slice(0, 3).map((col, idx) => (
                <div key={idx} className="col-span-1">
                  <h4 className="font-serif font-bold text-lg text-white mb-6 flex items-center gap-2">
                    {col.title[language]}
                    <div className="h-px flex-1 bg-white/10"></div>
                  </h4>
                  <ul className="space-y-4">
                    {col.links.map(link => (
                      <li key={link.path}>
                        <Link to={link.path} onClick={playTick} className="group flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-gold-500 transition-colors duration-300" />
                          <span className="group-hover:translate-x-1 transition-transform duration-300">{link.label[language]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>

          {/* Mobile Footer Links (Accordion) */}
          <div className="md:hidden col-span-1 pt-4">
              <FooterAccordion title={language === 'en' ? 'Main Menu' : 'मुख्य मेनू'} links={mainLinks} />
              {learnColumns.map(col => (
                <FooterAccordion key={col.title.en} title={col.title[language]} links={col.links} />
              ))}
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left space-y-1">
              <p className="text-xs text-slate-500 font-medium tracking-wide">
                  {UI_TEXT.copyright[language]}
              </p>
              <p className="text-[10px] text-slate-600">
                  {UI_TEXT.footerDisclaimer[language]}
              </p>
            </div>
            
            <div className="flex gap-3">
                {socialLinks.map(link => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    target="_blank" 
                    rel="noreferrer" 
                    aria-label={`Visit Dr. Rathore's ${link.name}`}
                    className={`w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 transition-all duration-300 ${getSocialHoverClasses(link.colorClass)}`}
                  >
                    <link.icon size={16} />
                  </a>
                ))}
            </div>
        </div>
      </div>
    </footer>
  );
};

// --- Enhanced Floating Contact Stack ---

const FloatingUI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const { playTick, language } = useAppContext();
  
  // Enhancement 2: Luxury Info Popup Content
  const infoCardContent = {
      status: { en: "Clinic Open", hi: "क्लिनिक खुला है" },
      statusClosed: { en: "Clinic Closed", hi: "क्लिनिक बंद है" },
      time: { en: "Mon-Sat: 2PM - 8PM", hi: "सोम-शनि: 2PM - 8PM" },
      action: { en: "Book Now", hi: "अभी बुक करें" }
  };

  // Determine current status
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const isClinicOpen = day >= 1 && day <= 6 && hour >= 14 && hour < 20;

  const toggleStack = () => {
    playTick();
    setIsOpen(!isOpen);
    if (isInfoOpen) setIsInfoOpen(false); // Close info if stack toggles
  };

  const toggleInfo = (e: React.MouseEvent) => {
      e.preventDefault();
      playTick();
      setIsInfoOpen(!isInfoOpen);
  };

  const actions = [
    { label: { en: "Location", hi: "स्थान" }, icon: MapPin, href: CONTACT_INFO.mapUrl, bg: 'bg-[#4285F4]', border: 'border-[#4285F4]', color: 'text-white', glow: 'hover:shadow-lg hover:shadow-[#4285F4]/40' },
    { label: { en: "WhatsApp", hi: "व्हाट्सएप" }, icon: MessageCircle, href: CONTACT_INFO.whatsapp, bg: 'bg-[#25D366]', border: 'border-[#25D366]', color: 'text-white', glow: 'hover:shadow-lg hover:shadow-[#25D366]/40' },
    { label: { en: "Call Now", hi: "कॉल करें" }, icon: Phone, href: `tel:${CONTACT_INFO.phone}`, bg: 'bg-royal-800', border: 'border-royal-800', color: 'text-white', glow: 'hover:shadow-lg hover:shadow-royal-800/40' },
    { label: { en: "Quick Info", hi: "त्वरित जानकारी" }, icon: Info, href: "#", bg: 'bg-white dark:bg-slate-800', border: 'border-gold-500', color: 'text-gold-500', onClick: toggleInfo, glow: 'hover:shadow-lg hover:shadow-gold-500/40' },
  ];

  // Enhancement 1: Cinematic Backdrop Blur
  return (
    <>
      <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55]"
                onClick={toggleStack}
            />
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 right-4 md:bottom-8 md:right-8 z-[60] flex flex-col items-end gap-4 pointer-events-none">
        {/* Enhancement 2: Luxury Info Popup (Positioned alongside the stack) */}
        <AnimatePresence>
            {isInfoOpen && isOpen && (
                <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.9 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="pointer-events-auto absolute bottom-24 right-0 mb-4 w-64 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-gold-500/30 rounded-2xl shadow-2xl p-5"
                >
                    <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200 dark:border-slate-700">
                        <span className={`text-xs font-bold uppercase tracking-wider ${isClinicOpen ? 'text-green-600' : 'text-red-500'}`}>
                            {isClinicOpen ? infoCardContent.status[language] : infoCardContent.statusClosed[language]}
                        </span>
                        <button onClick={() => setIsInfoOpen(false)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                            <X size={14} />
                        </button>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-royal-50 dark:bg-royal-900/30 rounded-lg text-royal-600 dark:text-royal-400">
                                <Clock size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Timings</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{infoCardContent.time[language]}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gold-50 dark:bg-gold-900/20 rounded-lg text-gold-600 dark:text-gold-400">
                                <Calendar size={16} />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold">Appointment</p>
                                <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noreferrer" className="text-sm font-bold text-royal-600 dark:text-gold-400 hover:underline">
                                    {infoCardContent.action[language]}
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>

        {/* Stack Items */}
        <div className="flex flex-col items-end gap-3 mb-2">
            <AnimatePresence>
            {isOpen && actions.map((action, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25, delay: idx * 0.05 }}
                    className="relative group flex items-center gap-3 pointer-events-auto"
                >
                    {/* Tooltip */}
                    <span 
                        className="absolute right-16 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none hidden sm:block" 
                    >
                        {action.label[language]}
                        <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45" />
                    </span>
                    
                    <a
                        href={action.href}
                        target={action.href !== '#' ? "_blank" : undefined}
                        rel={action.href !== '#' ? "noreferrer" : undefined}
                        onClick={action.onClick || playTick}
                        className={`w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 border-2 ${action.bg} ${action.border} ${action.color} ${action.glow}`}
                    >
                        <action.icon size={20} />
                    </a>
                </motion.div>
            ))}
            </AnimatePresence>
        </div>

        {/* Main Toggle Button - Enhancement 4: Magnetic Main Button with Breathing Effect */}
        <button
          onClick={toggleStack}
          className={`w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 pointer-events-auto border-4 border-white dark:border-slate-800 relative z-50 overflow-hidden group ${
              isOpen 
              ? 'bg-slate-900 dark:bg-slate-700' 
              : `bg-gradient-to-br from-gold-400 to-gold-600 hover:scale-105 ${!isOpen ? 'animate-nudge-pulse' : ''}`
          }`}
          aria-label={isOpen ? "Close Contact Menu" : "Open Contact Menu"}
        >
          {/* Removed: {!isOpen && ( <span className="absolute inset-0 rounded-full border-2 border-white/30 animate-[ping_3s_linear_infinite]" /> )} */}
          <motion.div
            animate={{ rotate: isOpen ? 135 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="flex items-center justify-center"
          >
            <Plus size={32} className="text-white" />
          </motion.div>
        </button>
      </div>
    </>
  );
};

const AnimatedHamburgerIcon = React.forwardRef<HTMLButtonElement, { isOpen: boolean; toggle: () => void; 'aria-controls': string; 'aria-expanded': boolean, className?: string }>(
  ({ isOpen, toggle, className = '', ...props }, ref) => {
    return (
      <button 
        ref={ref} 
        onClick={toggle} 
        className={`w-12 h-12 relative z-50 flex items-center justify-center rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700 backdrop-blur-sm transition-colors ${className}`} 
        aria-label={isOpen ? "Close menu" : "Open menu"} 
        {...props}
      >
        <div className="w-6 h-5 relative">
          <motion.span
            className="absolute left-0 top-0 w-full h-0.5 bg-slate-900 dark:bg-white rounded-full origin-center"
            animate={isOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute left-0 top-[8px] w-full h-0.5 bg-slate-900 dark:bg-white rounded-full"
            animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute left-0 bottom-0 w-full h-0.5 bg-slate-900 dark:bg-white rounded-full origin-center"
            animate={isOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
        </div>
      </button>
    );
  }
);


const AshaTooltip: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const { language } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="fixed top-[108px] lg:top-[140px] right-4 md:right-6 z-40 pointer-events-auto"
    >
      <button
        onClick={onOpen}
        className="relative px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-lg shadow-lg border border-slate-200 dark:border-slate-800 text-left group hover:shadow-xl hover:-translate-y-0.5 transition-all"
      >
        {/* The pointer arrow pointing upwards */}
        <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-l border-slate-200 dark:border-slate-800 transform rotate-45" />

        <div className="flex items-center gap-2">
           <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-royal-700 to-royal-900 dark:from-gold-500 dark:to-gold-600 flex items-center justify-center text-white shadow-sm">
             <Sparkles size={10} />
           </div>
           <p className="text-xs font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
             { language === 'en' ? 'Asha Ai assistant' : 'आशा AI सहायक' }
           </p>
        </div>
      </button>
    </motion.div>
  );
};


// --- Main Layout Component ---

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { language, playTick } = useAppContext();
  const { openAiAssistant, isAiAssistantOpen } = useAiAssistant();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const { scrollY } = useScroll();
  const location = useLocation();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  const [isNudged, setIsNudged] = useState(false);
  const nudgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const learnPagesForNudge = useMemo(() => ["/symptoms", "/types", "/investigations", "/treatments", "/screening", "/prevention", "/diet", "/survivorship", "/facts", "/myths"], []);

  const [tooltipDismissed, setTooltipDismissed] = useState(() => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('asha_tooltip_dismissed') === 'true';
    }
    return false;
  });

  const handleOpenAssistant = (prompt?: string) => {
    openAiAssistant(prompt);
    setIsNudged(false);
    if (nudgeTimerRef.current) {
      clearTimeout(nudgeTimerRef.current);
    }
    // Dismiss the tooltip permanently after first interaction
    if (!tooltipDismissed) {
        localStorage.setItem('asha_tooltip_dismissed', 'true');
        setTooltipDismissed(true);
    }
  };

  useEffect(() => {
    const isLearnPage = learnPagesForNudge.some(p => location.pathname.startsWith(p));
    
    if (nudgeTimerRef.current) {
        clearTimeout(nudgeTimerRef.current);
    }
    setIsNudged(false);

    if (isLearnPage) {
        nudgeTimerRef.current = setTimeout(() => {
            setIsNudged(true);
        }, 90000); // 90 seconds
    }

    return () => {
        if (nudgeTimerRef.current) {
            clearTimeout(nudgeTimerRef.current);
        }
    };
  }, [location.pathname, learnPagesForNudge]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    setIsTop(latest < 50);
    setScrolled(latest > 50);

    if (previous !== undefined && latest > previous && latest > 150) {
        setHidden(true);
    } else {
        setHidden(false);
    }
  });

  const activePath = useMemo(() => {
    const currentNavItem = NAV_STRUCTURE.find(item => location.pathname === item.path || (item.childrenPaths && item.childrenPaths.includes(location.pathname)));
    return currentNavItem?.path || null;
  }, [location.pathname]);

  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        if (isSearchOpen) setIsSearchOpen(false);
        if (isMenuOpen) setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, isMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const learnNav = NAV_STRUCTURE.find(item => item.path === '/learn');
  const mainNavItems = NAV_STRUCTURE.filter(item => !item.megaMenuColumns);
  
  const shouldShowTooltip = isTop && !isMenuOpen && !isAiAssistantOpen && location.pathname === '/' && !tooltipDismissed;

  return (
    <>
      <div className={`min-h-screen ${isMenuOpen ? 'fixed inset-0' : ''}`}>
        <AnimatePresence>
          {isSearchOpen && <GlobalSearch onClose={() => setIsSearchOpen(false)} />}
        </AnimatePresence>

        <TopBar visible={isTop && !isMenuOpen} />

        <motion.header
          variants={{ visible: { y: 0 }, hidden: { y: '-100%' } }}
          animate={hidden && !isMenuOpen ? "hidden" : "visible"}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'pt-0' : 'lg:pt-10'}`}
        >
          <div className={`absolute inset-0 transition-opacity duration-300 ${scrolled || isMenuOpen ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800' : ''}`}></div>

          <div className="container mx-auto px-4 md:px-6 relative z-10 flex justify-between items-center h-24">
            <Link to="/" onClick={playTick} className="flex items-center gap-3">
              <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group">
                <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                <div className={`relative z-10 w-12 h-12 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-md border border-slate-100 dark:border-slate-800`}>
                    <span className="text-xl font-serif font-bold text-royal-800 dark:text-gold-400">NR</span>
                </div>
              </motion.div>
              <div className="hidden sm:block">
                <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white leading-tight">Dr. Narendra Rathore</h2>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={scrolled ? 'scrolled' : 'top'}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                       <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">
                         Oncology Clinic
                       </p>
                    </motion.div>
                </AnimatePresence>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-2 bg-white/50 dark:bg-slate-800/50 p-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm relative">
              {NAV_STRUCTURE.map(item => (
                <div key={item.path} className="relative" onMouseEnter={() => setHoveredPath(item.path)} onMouseLeave={() => setHoveredPath(null)}>
                  <Link to={item.childrenPaths?.[0] || item.path} className={`px-5 py-2 rounded-full text-sm font-bold transition-colors relative z-10 ${activePath === item.path ? 'text-white' : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}>
                    {item.label[language]}
                  </Link>
                  {activePath === item.path && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 bg-royal-800 dark:bg-gold-500 rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-2">
                {/* Search Button */}
                <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group">
                    <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                    <button onClick={() => { setIsSearchOpen(true); playTick(); }} className="w-12 h-12 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700 backdrop-blur-sm flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors relative z-10">
                        <Search size={20} className="group-hover:text-royal-600 dark:group-hover:text-gold-400 transition-colors" />
                    </button>
                </motion.div>

                {/* AI Assistant Button */}
                <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group">
                    <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                    <button
                        onClick={() => handleOpenAssistant()}
                        className={`relative w-12 h-12 rounded-full bg-white/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700 backdrop-blur-sm flex items-center justify-center text-slate-600 dark:text-slate-300 transition-all group ${isNudged ? 'animate-nudge-pulse' : ''} relative z-10`}
                        aria-label="Open AI Assistant"
                    >
                        <Sparkles size={20} className="transition-colors duration-300 text-royal-600 dark:text-gold-400 group-hover:scale-110" />
                    </button>
                </motion.div>

                {/* Theme Toggle */}
                <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group hidden lg:block">
                    <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                    <ThemeToggle className="relative z-10" />
                </motion.div>
                {/* Language Toggle */}
                <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group hidden lg:block">
                    <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                    <LanguageToggle className="relative z-10" />
                </motion.div>

                {/* Hamburger Menu */}
                <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="relative group lg:hidden">
                    <span className="absolute inset-0 rounded-full bg-transparent border-2 border-royal-400 dark:border-gold-400 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />
                    <AnimatedHamburgerIcon isOpen={isMenuOpen} toggle={() => setIsMenuOpen(!isMenuOpen)} aria-controls="mobile-menu" aria-expanded={isMenuOpen} className="relative z-10" />
                </motion.div>
            </div>
          </div>
        </motion.header>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              key="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
          )}
          {isMenuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md z-[45] bg-slate-50 dark:bg-slate-950 shadow-2xl lg:hidden flex flex-col"
              aria-label="Mobile Menu"
              id="mobile-menu"
            >
                <div className="flex flex-col h-full pt-20"> {/* Adjusted pt-6 to pt-20 */}
                    {/* Removed search bar card from here */}
                    <div className="flex-grow overflow-y-auto p-6 space-y-4">
                      {mainNavItems.map(item => (
                          <Link to={item.path} onClick={playTick} key={item.path} className="block">
                              <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between group hover:border-royal-300 dark:hover:border-gold-500/50 transition-all">
                              <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                                  {item.path === '/' ? <Home size={20} /> : (item.path === '/about' ? <User size={20} /> : <Mail size={20}/>)}
                                  </div>
                                  <span className="text-lg font-bold text-slate-800 dark:text-slate-200">{item.label[language]}</span>
                              </div>
                              <ChevronRight size={20} className="text-slate-400 group-hover:translate-x-1 transition-transform"/>
                              </div>
                          </Link>
                      ))}
                       {learnNav && (
                          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                              <h3 className="px-1 pb-4 text-sm font-bold uppercase tracking-wider text-slate-400">{learnNav.label[language]}</h3>
                              <div className="space-y-2">
                                  {(learnNav.megaMenuColumns || []).flatMap(col => col.links).map(link => (
                                      <Link to={link.path} key={link.path} className="block group">
                                          <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50">
                                              <link.icon size={16} className="text-slate-500" />
                                              <div>
                                                  <p className="font-bold text-slate-700 dark:text-slate-300">{link.label[language]}</p>
                                                  <p className="text-xs text-slate-500">{link.description[language]}</p>
                                              </div>
                                          </div>
                                      </Link>
                                  ))}
                              </div>
                          </div>
                      )}
                    </div>

                    <div className="flex-shrink-0 p-6 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
                      <ThemeToggle variant="mobile" />
                      <LanguageToggle variant="mobile" />
                    </div>
                </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="relative z-0 pt-24">
          {children}
        </main>
        
        <Footer />
        <AnimatePresence>
          {shouldShowTooltip && (
            <AshaTooltip onOpen={handleOpenAssistant} />
          )}
        </AnimatePresence>
        <ScrollToTopButton />
        <FloatingUI />
        <AiAssistant />
      </div>
    </>
  );
};

export default Layout;