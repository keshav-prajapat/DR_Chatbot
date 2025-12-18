import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Clock, User, ChevronDown, MessageCircle, Mail, Search, UserCheck, Lightbulb, ShieldCheck, ArrowRight, Facebook, Twitter, Linkedin, Youtube, Hash, AlertTriangle, UserPlus, CheckCircle2, Loader2, Navigation, Sparkles, X } from 'lucide-react';
import { useAppContext } from '../App';
import { CONTACT_INFO, FAQS, SYMPTOMS_LIST } from '../constants';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import { LocalizedString } from '../types';
import GoBackButton from '../components/GoBackButton';


const FAQAccordion: React.FC<{ faq: typeof FAQS[0]; isOpen: boolean; onToggle: () => void; }> = ({ faq, isOpen, onToggle }) => {
    const { language, playTick } = useAppContext();
    const handleToggle = () => {
        playTick();
        onToggle();
    };
    return (
        <div className={`border-b border-slate-200 dark:border-slate-800 last:border-b-0`}>
            <button
                onClick={handleToggle}
                className={`w-full flex justify-between items-start text-left py-5 px-4 group transition-all duration-300 rounded-xl ${isOpen ? 'bg-slate-50 dark:bg-slate-800/50' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}`}
                aria-expanded={isOpen}
            >
                <span className={`text-base md:text-lg font-bold transition-colors pr-4 ${isOpen ? 'text-royal-800 dark:text-gold-400' : 'text-slate-800 dark:text-slate-100 group-hover:text-royal-800 dark:group-hover:text-gold-400'}`}>
                    {faq.question[language]}
                </span>
                <div className="flex-shrink-0 mt-1">
                    <ChevronDown
                        className={`transform transition-transform duration-500 ease-in-out text-slate-400 ${isOpen ? 'rotate-180 text-royal-800 dark:text-gold-400' : ''}`}
                        size={20}
                    />
                </div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                >
                    <div className="pb-6 pr-4 pl-8"> 
                        <div className="relative pt-2 pl-6 before:absolute before:left-0 before:top-2 before:w-0.5 before:h-[calc(100%-0.5rem)] before:bg-royal-200 dark:before:bg-gold-500/30">
                            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                {faq.answer[language]}
                            </p>
                        </div>
                    </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
    );
};


const Contact: React.FC = () => {
    const { language, playTick } = useAppContext();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [isClinicOpen, setIsClinicOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    
    // Form state
    const [formData, setFormData] = useState({ name: '', age: '', phone: '', concern: '' });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
    const [isSymptomsOpen, setIsSymptomsOpen] = useState(false);
    const [symptomSearch, setSymptomSearch] = useState('');
    const symptomsDropdownRef = useRef<HTMLDivElement>(null);
    // FIX: Add faqSearch state to fix "Cannot find name 'faqSearch'" error
    const [faqSearch, setFaqSearch] = useState('');
    
    // Enhancement 1: Quick Concern Chips
    const quickConcerns = [
        { en: "New Consultation", hi: "नया परामर्श" },
        { en: "Second Opinion", hi: "दूसरी राय" },
        { en: "Follow-up", hi: "जांच - पड़ताल" },
        { en: "Treatment Inquiry", hi: "उपचार पूछताछ" }
    ];

    const validate = (data: typeof formData) => {
        const newErrors: Record<string, string> = {};
        if (!data.name.trim()) newErrors.name = language === 'en' ? 'Name is required.' : 'नाम आवश्यक है।';
        if (!data.age) {
          newErrors.age = language === 'en' ? 'Age is required.' : 'उम्र आवश्यक है।';
        } else if (isNaN(Number(data.age)) || Number(data.age) < 1 || Number(data.age) > 120) {
          newErrors.age = language === 'en' ? 'Please enter a valid age.' : 'कृपया एक वैध उम्र दर्ज करें।';
        }
        if (!data.phone.trim()) {
            newErrors.phone = language === 'en' ? 'Contact number is required.' : 'संपर्क नंबर आवश्यक है।';
        } else if (!/^\d{10}$/.test(data.phone)) {
            newErrors.phone = language === 'en' ? 'Please enter a valid 10-digit number.' : 'कृपया एक वैध 10-अंकीय नंबर दर्ज करें।';
        }
        if (!data.concern.trim()) {
            newErrors.concern = language === 'en' ? 'Please describe your concern.' : 'कृपया अपनी चिंता का वर्णन करें।';
        } else if (data.concern.trim().length < 5) {
            newErrors.concern = language === 'en' ? 'Please provide more detail.' : 'कृपया अधिक विवरण प्रदान करें।';
        }
        return newErrors;
    };

    useEffect(() => {
        setErrors(validate(formData));
    }, [formData, language]);
    
    // Enhancement 3: Live Clinic Status with Clock
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        const checkClinicStatus = () => {
            const now = new Date();
            const day = now.getDay(); // Sunday - 0, Monday - 1, etc.
            const hour = now.getHours(); // 0-23
            const isOpenToday = day >= 1 && day <= 6;
            const isOpenNow = hour >= 14 && hour < 20; // 2 PM to 8 PM
            setIsClinicOpen(isOpenToday && isOpenNow);
        };
        checkClinicStatus();
        const statusInterval = setInterval(checkClinicStatus, 60000);
        return () => {
            clearInterval(timer);
            clearInterval(statusInterval);
        };
    }, []);

    const handleFaqToggle = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };
    
     useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (symptomsDropdownRef.current && !symptomsDropdownRef.current.contains(event.target as Node)) {
                setIsSymptomsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSymptomToggle = (symptomName: string) => {
        setSelectedSymptoms(prev => prev.includes(symptomName) ? prev.filter(s => s !== symptomName) : [...prev, symptomName]);
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
        // Validate immediately to provide real-time feedback
        setErrors(validate({ ...formData, [id]: value }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id } = e.target;
        setTouched(prev => ({ ...prev, [id]: true }));
        // Re-validate on blur to ensure error state is updated
        setErrors(validate(formData));
    };

    const handleQuickConcern = (text: string) => {
        playTick();
        setFormData(prev => ({ ...prev, concern: text }));
        // Focus the textarea after clicking a chip
        const textarea = document.getElementById('concern');
        if (textarea) textarea.focus();
    };

    const isFormValid = Object.keys(validate(formData)).length === 0;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const allTouched = Object.keys(formData).reduce((acc, key) => ({...acc, [key]: true}), {});
        setTouched(allTouched);
        
        // Re-validate on submit to ensure all errors are displayed
        const newErrors = validate(formData);
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return; // Prevent submission if there are errors

        setIsSubmitting(true);
        // Removed artificial delay for more immediate WhatsApp redirection
        
        const { name, age, phone, concern } = formData;
        const cleanPhoneNumber = CONTACT_INFO.phone.replace(/\D/g, '');
        const symptomsText = selectedSymptoms.length > 0 ? `\n*Selected Symptoms:*\n- ${selectedSymptoms.join('\n- ')}` : '';
        const message = `Hello Dr. Rathore, I would like to book a consultation.\n\n*Patient Name:* ${name}\n*Age:* ${age}\n*Contact:* ${phone}\n*Primary Concern:* ${concern}${symptomsText}\n\nThank you.`;
        const whatsappUrl = `https://wa.me/91${cleanPhoneNumber}?text=${encodeURIComponent(message)}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const handleResetForm = () => {
        setIsSuccess(false);
        setFormData({ name: '', age: '', phone: '', concern: '' });
        setSelectedSymptoms([]);
        setTouched({});
        setErrors({}); // Clear errors on reset
    }

    const filteredSymptoms = SYMPTOMS_LIST.filter(symptom =>
        symptom.name[language].toLowerCase().includes(symptomSearch.toLowerCase())
    );

    // Enhancement 2: Smart FAQ Search Logic
    const filteredFAQs = FAQS.filter(faq => 
        faq.question[language].toLowerCase().includes(faqSearch.toLowerCase()) ||
        faq.answer[language].toLowerCase().includes(faqSearch.toLowerCase())
    );

    const pageTitle: LocalizedString = { en: 'Get in Touch', hi: 'संपर्क में रहें' };
    const pageSubtitle: LocalizedString = { en: 'Your journey to healing starts with a conversation. We are here to provide support and guidance.', hi: 'उपचार की ओर आपकी यात्रा एक बातचीत से शुरू होती है। हम समर्थन और मार्गदर्शन प्रदान करने के लिए यहां हैं।' };
    
    const socialLinks = [
      { name: 'Facebook', href: CONTACT_INFO.social.facebook, icon: Facebook, color: '#1877F2' },
      { name: 'Twitter', href: CONTACT_INFO.social.twitter, icon: Twitter, color: '#1DA1F2' },
      { name: 'LinkedIn', href: CONTACT_INFO.social.linkedin, icon: Linkedin, color: '#0A66C2' },
      { name: 'YouTube', href: CONTACT_INFO.social.youtube, icon: Youtube, color: '#FF0000' },
    ];

    const vCardDataUri = useMemo(() => {
        const vCard = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Rathore;Narendra;;Dr.;', 'FN:Dr. Narendra Rathore', 'ORG:Dr. Narendra Rathore - Oncology Clinic', `TEL;TYPE=WORK,VOICE:${CONTACT_INFO.phone}`, `EMAIL:${CONTACT_INFO.email}`, `ADR;TYPE=WORK:;;${CONTACT_INFO.address.en};Udaipur;Rajasthan;;`, `URL:${window.location.origin}`, `PHOTO;VALUE=URI:https://picsum.photos/seed/dr_rathore_hero/800/1000`].join('\n');
        return `data:text/vcard;charset=utf-8,${encodeURIComponent(vCard)}`;
    }, []);

    const clinicInfo = [
        { icon: MapPin, label: {en: "Address", hi: "पता"}, value: CONTACT_INFO.address[language], href: CONTACT_INFO.mapUrl},
        { icon: Clock, label: {en: "Hours", hi: "समय"}, value: CONTACT_INFO.timings[language], href: '#'},
        { icon: Mail, label: {en: "Email", hi: "ईमेल"}, value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`},
        { icon: UserPlus, label: {en: "Add to Contacts", hi: "संपर्कों में जोड़ें"}, value: language === 'en' ? "Save clinic details to your phone." : "क्लिनिक का विवरण अपने फोन में सहेजें।", href: vCardDataUri, download: "DrNarendraRathore.vcf"}
    ];
    
    const getValidationClass = (field: keyof typeof formData) => {
        if (!touched[field]) return 'border-slate-300 dark:border-slate-700 focus:border-royal-500';
        return errors[field] ? 'border-red-500 dark:border-red-600 focus:border-red-500' : 'border-green-500 dark:border-green-600 focus:border-green-500';
    };

    const renderValidationIcon = (field: keyof typeof formData) => {
        if (!touched[field]) return null;
        if (errors[field]) {
            return <AlertTriangle size={18} className="text-red-500" />;
        }
        return <CheckCircle2 size={18} className="text-green-500" />;
    };


    return (
        <div id="contact" className="bg-slate-100 dark:bg-slate-950">
            <PageHeader
                icon={Phone}
                title={pageTitle}
                subtitle={pageSubtitle}
                bgClassName="bg-gradient-to-br from-royal-900 to-royal-800"
            />
            
            <div className="container mx-auto px-4 -mt-16 md:-mt-20 relative z-20">
                <GoBackButton />
            </div>

            {/* Primary Actions */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <Reveal>
                            <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noreferrer" className="block p-8 h-full bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900/30 dark:to-slate-950 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border border-green-200 dark:border-green-800/50 overflow-hidden relative">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-30 dark:opacity-20 mix-blend-multiply dark:mix-blend-luminosity"></div>
                                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent z-10 pointer-events-none" />
                                <div className="relative z-20 flex flex-col h-full">
                                    <div className="flex-grow">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1">{language === 'en' ? "Message on WhatsApp" : "व्हाट्सएप पर संदेश भेजें"}</h3>
                                                <p className="text-green-700 dark:text-green-400 font-bold text-sm">{language === 'en' ? "Fastest way to get a response" : "प्रतिक्रिया पाने का सबसे तेज़ तरीका"}</p>
                                            </div>
                                            <div className="w-14 h-14 bg-white dark:bg-green-900/50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                                <MessageCircle size={32} className="text-green-500" />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="mt-6 text-green-600 dark:text-green-300 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                                            <span>{language === 'en' ? 'Start Chat' : 'चैट शुरू करें'}</span>
                                            <ArrowRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </Reveal>
                        <Reveal delay={0.1}>
                           <a href={`tel:${CONTACT_INFO.phone}`} className="block p-8 h-full bg-gradient-to-br from-royal-100 to-royal-50 dark:from-royal-900/30 dark:to-slate-950 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border border-royal-200 dark:border-royal-800/50 overflow-hidden relative">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-30 dark:opacity-20 mix-blend-multiply dark:mix-blend-luminosity"></div>
                                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent z-10 pointer-events-none" />
                                <div className="relative z-20 flex flex-col h-full">
                                    <div className="flex-grow">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1">{language === 'en' ? "Call the Clinic" : "क्लिनिक को कॉल करें"}</h3>
                                                {/* Enhancement 3: Live Status Clock */}
                                                <div className="flex items-center gap-3 mt-1">
                                                    <div className={`relative flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${isClinicOpen ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800'}`}>
                                                        <div className={`w-1.5 h-1.5 rounded-full ${isClinicOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                                        {isClinicOpen ? (language === 'en' ? 'Open' : 'खुला') : (language === 'en' ? 'Closed' : 'बंद')}
                                                    </div>
                                                    <span className="text-xs font-mono text-royal-600 dark:text-royal-300 tabular-nums opacity-70">
                                                        {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="w-14 h-14 bg-white dark:bg-royal-900/50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                                <Phone size={32} className="text-royal-500" />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="mt-6 text-royal-600 dark:text-royal-300 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                                            <span>{language === 'en' ? 'Dial Number' : 'नंबर डायल करें'}</span>
                                            <ArrowRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </Reveal>
                    </div>
                </div>
            </section>
            
            {/* Map & Info Section */}
            <section className="py-12 md:py-16">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                        <div className="space-y-6">
                            <Reveal>
                                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white">
                                    {language === 'en' ? 'Visit The Clinic' : 'क्लिनिक पर जाएँ'}
                                </h2>
                            </Reveal>
                             <div className="grid sm:grid-cols-2 gap-4">
                                {clinicInfo.map((info, index) => {
                                    const Tag = info.href !== '#' || info.download ? 'a' : 'div';
                                    return (
                                        <Reveal key={info.label.en} delay={index * 0.1}>
                                            <Tag 
                                                href={info.href} 
                                                {...(info.download ? { download: info.download, target: '_blank', rel: 'noreferrer' } : {})}
                                                className="block p-4 rounded-2xl h-full bg-white dark:bg-slate-800/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 dark:border-slate-800 group"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-royal-50 dark:bg-royal-900/30 text-royal-700 dark:text-gold-400 flex items-center justify-center group-hover:bg-royal-100 dark:group-hover:bg-royal-900/50 transition-colors">
                                                        <info.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-0.5">{info.label[language]}</h4>
                                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{info.value}</p>
                                                    </div>
                                                </div>
                                            </Tag>
                                        </Reveal>
                                    );
                                })}
                            </div>
                        </div>
                         {/* Enhancement 4: Immersive Map Experience with Overlay */}
                         <Reveal delay={0.2}>
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group border-4 border-white dark:border-slate-800 mx-auto max-w-lg lg:max-w-none lg:mx-0 bg-slate-200 dark:bg-slate-800">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.718815147051!2d73.70582237512613!3d24.56450597812501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e98a30557209%3A0x88989269d675b7b!2sDr%20narendra%20rathore!5e0!3m2!1sen!2sin!4v1718890786551!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100"
                                ></iframe>
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                                
                                {/* Overlay Button */}
                                <div className="absolute bottom-6 left-6 right-6 flex justify-center pointer-events-none">
                                    <a 
                                        href={CONTACT_INFO.mapUrl} 
                                        target="_blank" 
                                        rel="noreferrer"
                                        className="pointer-events-auto flex items-center gap-3 bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all active:scale-95"
                                    >
                                        <Navigation size={18} className="text-royal-600" />
                                        <span>{language === 'en' ? 'Get Directions' : 'दिशा - निर्देश प्राप्त करें'}</span>
                                    </a>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
            
            {/* FAQ Section */}
            <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Reveal>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-2 text-center">
                            {language === 'en' ? 'Quick Answers' : 'त्वरित उत्तर'}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-center mb-8">
                            {language === 'en' ? 'Find answers to common questions about appointments and consultations.' : 'अपॉइंटमेंट और परामर्श के बारे में सामान्य प्रश्नों के उत्तर पाएं।'}
                        </p>
                    </Reveal>

                    {/* Enhancement 2: Smart FAQ Search */}
                    <Reveal delay={0.1}>
                        <div className="relative max-w-md mx-auto mb-10">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder={language === 'en' ? "Search questions..." : "प्रश्न खोजें..."}
                                value={faqSearch}
                                onChange={(e) => setFaqSearch(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-royal-500 shadow-sm"
                            />
                        </div>
                    </Reveal>

                    <div className="space-y-3">
                        {filteredFAQs.length > 0 ? (
                            filteredFAQs.map((faq, index) => (
                                <Reveal key={index} delay={index * 0.05} width="100%">
                                    <FAQAccordion 
                                        faq={faq} 
                                        isOpen={openFaq === index} 
                                        onToggle={() => handleFaqToggle(index)}
                                    />
                                </Reveal>
                            ))
                        ) : (
                            <div className="text-center py-8 text-slate-500">
                                <p>{language === 'en' ? 'No matching questions found.' : 'कोई मेल खाता प्रश्न नहीं मिला।'}</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

             {/* Consultation Form Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-0">
                     <Reveal>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-2 text-center">
                            {language === 'en' ? 'Request a Consultation' : 'परामर्श का अनुरोध करें'}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-center max-w-2xl mx-auto mb-12">
                            {language === 'en' ? 'Fill out the form below to send your details directly via WhatsApp. This is the fastest way to get your appointment scheduled.' : 'व्हाट्सएप के माध्यम से सीधे अपना विवरण भेजने के लिए नीचे दिया गया फॉर्म भरें। यह आपकी नियुक्ति निर्धारित करने का सबसे तेज़ तरीका है।'}
                        </p>
                    </Reveal>

                    <Reveal delay={0.2}>
                        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900/50 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                {isSuccess ? (
                                    // Enhancement 5: Cinematic Success State
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white dark:bg-slate-900 p-8 text-center"
                                    >
                                        <motion.div 
                                            initial={{ scale: 0 }} 
                                            animate={{ scale: 1 }} 
                                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                            className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 text-green-500"
                                        >
                                            <CheckCircle2 size={48} />
                                        </motion.div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                                            {language === 'en' ? 'Message Ready!' : 'संदेश तैयार है!'}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
                                            {language === 'en' 
                                            ? 'You are being redirected to WhatsApp to complete sending your message to Dr. Rathore.' 
                                            : 'अपना संदेश डॉ. राठौड़ को भेजने के लिए आपको व्हाट्सएप पर पुनर्निर्देशित किया जा रहा है।'}
                                        </p>
                                        <Button variant="outline" onClick={handleResetForm}>
                                            {language === 'en' ? 'Send Another Request' : 'एक और अनुरोध भेजें'}
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <motion.form 
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit} 
                                        noValidate 
                                        className="p-6 sm:p-10"
                                    >
                                        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                                            {/* Name */}
                                            <div className="relative group">
                                                <label htmlFor="name" className={`block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 transition-colors group-focus-within:text-royal-600 dark:group-focus-within:text-gold-500`}>
                                                    {language === 'en' ? 'Patient Name' : 'रोगी का नाम'}
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute left-0 top-3 text-slate-400" size={20} />
                                                    <input 
                                                        type="text" 
                                                        id="name" 
                                                        value={formData.name} 
                                                        onChange={handleChange} 
                                                        onBlur={handleBlur} 
                                                        className={`w-full pl-8 pb-2 pt-2 bg-transparent border-b-2 transition-colors outline-none text-slate-800 dark:text-slate-200 ${getValidationClass('name')}`} 
                                                        placeholder={language === 'en' ? "Enter full name" : "पूरा नाम दर्ज करें"}
                                                    />
                                                    <div className="absolute right-0 top-3">{renderValidationIcon('name')}</div>
                                                </div>
                                                {touched.name && errors.name && <p className="text-xs text-red-500 mt-1 absolute">{errors.name}</p>}
                                            </div>
                                            
                                            {/* Age */}
                                            <div className="relative group">
                                                <label htmlFor="age" className={`block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 transition-colors group-focus-within:text-royal-600 dark:group-focus-within:text-gold-500`}>
                                                    {language === 'en' ? 'Age' : 'उम्र'}
                                                </label>
                                                <div className="relative">
                                                    <Hash className="absolute left-0 top-3 text-slate-400" size={20} />
                                                    <input 
                                                        type="number" 
                                                        id="age" 
                                                        value={formData.age} 
                                                        onChange={handleChange} 
                                                        onBlur={handleBlur} 
                                                        className={`w-full pl-8 pb-2 pt-2 bg-transparent border-b-2 transition-colors outline-none text-slate-800 dark:text-slate-200 ${getValidationClass('age')}`} 
                                                        placeholder="25"
                                                    />
                                                    <div className="absolute right-0 top-3">{renderValidationIcon('age')}</div>
                                                </div>
                                                {touched.age && errors.age && <p className="text-xs text-red-500 mt-1 absolute">{errors.age}</p>}
                                            </div>
                                            
                                            {/* Phone */}
                                            <div className="relative group sm:col-span-2">
                                                <label htmlFor="phone" className={`block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 transition-colors group-focus-within:text-royal-600 dark:group-focus-within:text-gold-500`}>
                                                    {language === 'en' ? 'Contact Number' : 'संपर्क नंबर'}
                                                </label>
                                                <div className="relative">
                                                    <Phone className="absolute left-0 top-3 text-slate-400" size={20} />
                                                    <input 
                                                        type="tel" 
                                                        id="phone" 
                                                        value={formData.phone} 
                                                        onChange={handleChange} 
                                                        onBlur={handleBlur} 
                                                        className={`w-full pl-8 pb-2 pt-2 bg-transparent border-b-2 transition-colors outline-none text-slate-800 dark:text-slate-200 ${getValidationClass('phone')}`} 
                                                        placeholder="+91"
                                                    />
                                                    <div className="absolute right-0 top-3">{renderValidationIcon('phone')}</div>
                                                </div>
                                                {touched.phone && errors.phone && <p className="text-xs text-red-500 mt-1 absolute">{errors.phone}</p>}
                                            </div>

                                            {/* Enhancement 1: Quick Concern Chips */}
                                            <div className="relative sm:col-span-2">
                                                <label className="block text-xs font-bold uppercase tracking-wider mb-3 text-slate-500">
                                                    {language === 'en' ? 'Quick Select' : 'त्वरित चयन'}
                                                </label>
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    {quickConcerns.map((chip, idx) => (
                                                        <button
                                                            key={idx}
                                                            type="button"
                                                            onClick={() => handleQuickConcern(chip[language])}
                                                            className="text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-royal-100 dark:hover:bg-royal-900/50 hover:text-royal-700 dark:hover:text-gold-400 transition-colors border border-transparent hover:border-royal-200 dark:hover:border-gold-500/30 text-slate-600 dark:text-slate-300"
                                                        >
                                                            {chip[language]}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            {/* Concern */}
                                            <div className="relative group sm:col-span-2">
                                                <label htmlFor="concern" className={`block text-xs font-bold uppercase tracking-wider mb-2 text-slate-500 transition-colors group-focus-within:text-royal-600 dark:group-focus-within:text-gold-500`}>
                                                    {language === 'en' ? 'Describe your concern' : 'अपनी चिंता का वर्णन करें'}
                                                </label>
                                                <div className="relative">
                                                    <textarea 
                                                        id="concern" 
                                                        value={formData.concern} 
                                                        onChange={handleChange} 
                                                        onBlur={handleBlur} 
                                                        rows={3} 
                                                        className={`w-full pl-0 pb-2 pt-2 bg-transparent border-b-2 transition-colors outline-none resize-none text-slate-800 dark:text-slate-200 ${getValidationClass('concern')}`}
                                                        placeholder={language === 'en' ? "Please provide details..." : "कृपया विवरण प्रदान करें..."}
                                                    ></textarea>
                                                    <div className="absolute right-0 top-3">{renderValidationIcon('concern')}</div>
                                                </div>
                                                {touched.concern && errors.concern && <p className="text-xs text-red-500 mt-1 absolute">{errors.concern}</p>}
                                            </div>

                                            {/* Symptoms Selector */}
                                            <div ref={symptomsDropdownRef} className="relative sm:col-span-2 mt-2">
                                                <div className={`relative border-b-2 transition-colors ${isSymptomsOpen ? 'border-royal-500' : 'border-slate-300 dark:border-slate-700'}`}>
                                                    <button type="button" onClick={() => setIsSymptomsOpen(!isSymptomsOpen)} className="w-full text-left py-2 flex justify-between items-center group">
                                                        <span className={`text-sm ${selectedSymptoms.length > 0 ? 'text-slate-800 dark:text-slate-100 font-medium' : 'text-slate-400'}`}>
                                                            {selectedSymptoms.length > 0 ? `${selectedSymptoms.length} ${language === 'en' ? 'symptom(s) selected' : 'लक्षण चुने गए'}` : (language === 'en' ? 'Add Symptoms (Optional)' : 'लक्षण जोड़ें (वैकल्पिक)')}
                                                        </span>
                                                        <ChevronDown size={18} className={`transition-transform duration-300 text-slate-400 group-hover:text-royal-500 ${isSymptomsOpen ? 'rotate-180' : ''}`} />
                                                    </button>
                                                </div>
                                                <AnimatePresence>
                                                    {isSymptomsOpen && (
                                                        <motion.div 
                                                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                                            className="absolute z-10 w-full mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 max-h-60 flex flex-col overflow-hidden"
                                                        >
                                                            <div className="p-3 border-b border-slate-200 dark:border-slate-700">
                                                                <div className="relative">
                                                                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
                                                                    <input type="text" placeholder={language === 'en' ? 'Search symptoms...' : 'लक्षण खोजें...'} value={symptomSearch} onChange={e => setSymptomSearch(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-900 pl-9 pr-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-royal-500 transition-all"/>
                                                                </div>
                                                            </div>
                                                            <div className="flex-grow overflow-y-auto p-2">
                                                                {filteredSymptoms.map(symptom => (
                                                                    <label key={symptom.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors">
                                                                        <input type="checkbox" checked={selectedSymptoms.includes(symptom.name[language])} onChange={() => handleSymptomToggle(symptom.name[language])} className="w-4 h-4 text-royal-600 bg-slate-200 border-slate-300 rounded focus:ring-royal-500"/>
                                                                        <span className="text-sm text-slate-700 dark:text-slate-300">{symptom.name[language]}</span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                                {selectedSymptoms.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mt-3">
                                                        {selectedSymptoms.map(s => (
                                                            <span key={s} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-royal-50 dark:bg-royal-900/30 text-royal-700 dark:text-royal-300 text-xs font-bold border border-royal-100 dark:border-royal-800">
                                                                {s}
                                                                <button type="button" onClick={() => handleSymptomToggle(s)} className="hover:text-red-500"><X size={12}/></button>
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        
                                        <div className="mt-10 flex justify-end">
                                            <Button type="submit" variant="primary" className="px-8 py-3.5 text-base shadow-xl shadow-royal-900/20" disabled={isSubmitting}>
                                                {isSubmitting ? (
                                                    <> <Loader2 size={20} className="animate-spin" /> {language === 'en' ? 'Processing...' : 'प्रक्रिया हो रही है...'} </>
                                                ) : (
                                                    <> {language === 'en' ? 'Start WhatsApp Chat' : 'व्हाट्सएप चैट शुरू करें'} <MessageCircle size={20} /> </>
                                                )}
                                            </Button>
                                        </div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </Reveal>
                </div>
            </section>
            
            {/* Social Follow */}
            <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-4 text-center">
                    <Reveal>
                        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">
                           {language === 'en' ? 'Stay Connected & Informed' : 'जुड़े रहें और सूचित रहें'}
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-8">
                           {language === 'en' ? 'Follow on social media for health tips, updates, and community support.' : 'स्वास्थ्य सुझावों, अपडेट और सामुदायिक समर्थन के लिए सोशल मीडिया पर फॉलो करें।'}
                        </p>
                    </Reveal>
                    <div className="flex justify-center gap-4 md:gap-6">
                        {socialLinks.map((link, index) => (
                          <Reveal key={link.name} delay={0.1 + index * 0.1}>
                              <a 
                                href={link.href} 
                                target="_blank" 
                                rel="noreferrer" 
                                className="group relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:-translate-y-1.5 transition-all duration-300 shadow-lg hover:shadow-xl border border-slate-200 dark:border-slate-700"
                                aria-label={`Follow on ${link.name}`}
                              >
                                <link.icon size={28} className="transition-colors duration-300" style={{ color: 'currentColor' }} />
                                 <div 
                                    className="absolute -top-8 px-3 py-1 bg-slate-800 text-white text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 pointer-events-none whitespace-nowrap"
                                    style={{ '--tooltip-color': link.color } as React.CSSProperties}
                                >
                                    {language === 'en' ? 'Follow on' : ''} {link.name}
                                    <div className="absolute left-1/2 -translate-x-1/2 bottom-[-4px] w-2 h-2 bg-slate-800 rotate-45"></div>
                                </div>
                                <style>{`
                                    a:hover svg { color: var(--tooltip-color) !important; }
                                `}</style>
                              </a>
                          </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;