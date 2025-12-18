

// FIX: Add React import to resolve React.ElementType
import React from 'react';
import { LocalizedString, MedicalItem, Testimonial, StatItem, NavLinkItem, TreatmentItem, FAQItem, FactItem, NavItem, ScreeningGuideline, InvestigationItem, TreatmentDetail } from './types';
import { 
  Stethoscope, 
  Activity, 
  ShieldCheck, 
  User, 
  Phone, 
  Home,
  FlaskConical,
  Zap,
  Crosshair,
  Scissors,
  HeartHandshake,
  ClipboardCheck,
  CigaretteOff, Leaf, GlassWater, Sun, Syringe, Bike, Scale, Wind, Baby, Beef, Droplets, Bed, BrainCircuit, Users, ShieldAlert, AirVent, BookOpen,
  PersonStanding, GitBranch, Circle, Network, PanelRight, GitCommitVertical, Droplet, Filter, MessageSquare, Brain, Shield, Bone,
  Lightbulb, Mic, TestTube2, Radiation, Magnet, Scan, Waves, Camera, Pipette, Footprints, Dna, Paintbrush, ScatterChart, ShieldX,
  Search, 
  // Icons for Symptoms page
  TrendingDown, BedDouble, CircleDot, AlertCircle, Repeat, AlertTriangle, Thermometer, Eye, CircleDashed, Frown, Flame, Layers, Clock,
  Atom, Anchor, // Added Anchor
  // Icons for Diet page
  Utensils, Apple, Carrot, Coffee, Fish, Wheat, Milk, Cookie, Citrus, Nut, Bean, ChefHat, Refrigerator, Check, X,
  // Icons for Survivorship page
  Sunrise, RefreshCcw, Briefcase, Dumbbell, Heart, Wallet, Moon, Smile, Calendar, Megaphone, Hourglass, Flower2, HandHeart, Timer,
  Wine,
  Pill,
  Syringe as Injection,
  Skull,
  Ghost,
  Radio,
  Wifi,
  CloudLightning,
  TreePine,
  Palmtree,
  Factory,
  Cigarette,
  Beer,
  ArrowUpCircle,
  ThermometerSnowflake,
  Tablets,
  Microscope,
  Image, // Added Image for X-Ray
  Snowflake, // Added Snowflake for Cryoablation
  PlusCircle, // Added PlusCircle for Adjuvant
  Cloud, // Added Cloud for Air Quality
  CupSoda, // Added CupSoda for Sugary Drinks
  Palette, // Added Palette for Hair dye
  SprayCan, // Added SprayCan for Deodorants
  Recycle, // Added Recycle for Plastics
  Globe, // Added Globe for Global
  TrendingUp, // Added TrendingUp for Survival
  LockKeyhole, // Added LockKeyhole for Myths
  Gamepad2 // Added Gamepad2 for RPS
} from 'lucide-react';

export const CONTACT_INFO = {
  phone: "7597207640",
  phoneDisplay: "+91 75972 07640",
  email: "contact@drnarendrarathore.com",
  whatsapp: "https://wa.me/+917597207640",
  address: {
    en: "Quarter No. D30, Hospital Campus, Udaipur, Rajasthan",
    hi: "क्वार्टर नंबर D30, हॉस्पिटल कैंपस, उदयपुर, राजस्थान"
  },
  mapUrl: "https://maps.app.goo.gl/EZw9Jay1WP6q2kEs7",
  timings: {
    en: "Mon - Sat: 2:00 PM - 8:00 PM",
    hi: "सोम - शनि: दोपहर 2:00 - शाम 8:00"
  },
  social: {
    facebook: "https://m.facebook.com/people/Dr-Narendra-Rathore/1000637810/",
    twitter: "https://x.com/drn_dr/",
    linkedin: "https://www.linkedin.com/in/dr-narendra-rathore-45439831",
    youtube: "http://www.youtube.com/@drnarendrarathore",
    reviews: "https://g.page/r/CSog_cOCm_oUEBE/review/"
  }
};

export const NAV_STRUCTURE: NavItem[] = [
  { path: "/", label: { en: "Home", hi: "होम" } },
  { path: "/about", label: { en: "Dr. Rathore", hi: "डॉ. राठौड़" } },
  { path: "/contact", label: { en: "Contact", hi: "संपर्क" } },
  {
    path: "/learn", // Conceptual path for parent highlighting
    label: { en: "Learn", hi: "जानें" },
    childrenPaths: ["/symptoms", "/types", "/investigations", "/treatments", "/screening", "/prevention", "/diet", "/survivorship", "/facts", "/myths", "/rps"],
    megaMenuColumns: [
      {
        title: { en: "Understand Cancer", hi: "कैंसर को समझें" },
        links: [
          { path: "/symptoms", label: { en: "Symptoms", hi: "लक्षण" }, description: { en: "Spot the early warning signs.", hi: "प्रारंभिक चेतावनी संकेतों को पहचानें।" }, icon: Search },
          { path: "/types", label: { en: "Cancer Types", hi: "कैंसर के प्रकार" }, description: { en: "Comprehensive guide to types.", hi: "विभिन्न प्रकार के कैंसर का अन्वेषण करें।" }, icon: Dna },
        ]
      },
      {
        title: { en: "Medical Process", hi: "चिकित्सा प्रक्रिया" },
        links: [
          { path: "/investigations", label: { en: "Investigations", hi: "जांच" }, description: { en: "Diagnostic tests explained.", hi: "नैदानिक ​​परीक्षणों के बारे में जानें।" }, icon: TestTube2 },
          { path: "/treatments", label: { en: "Treatments", hi: "उपचार" }, description: { en: "Modern therapies & care.", hi: "उपचार विकल्पों को समझें।" }, icon: Zap },
          { path: "/screening", label: { en: "Screening", hi: "स्क्रीनिंग" }, description: { en: "Early detection saves lives.", hi: "शीघ्र पता लगाने के लिए दिशानिर्देश।" }, icon: ClipboardCheck },
        ]
      },
      {
        title: { en: "Living Well", hi: "स्वस्थ जीवन" },
        links: [
          { path: "/prevention", label: { en: "Prevention", hi: "बचाव" }, description: { en: "Proactive health strategies.", hi: "एक स्वस्थ जीवन शैली के लिए सुझाव।" }, icon: ShieldCheck },
          { path: "/diet", label: { en: "Diet & Nutrition", hi: "आहार और पोषण" }, description: { en: "Fueling recovery & strength.", hi: "भोजन के साथ रिकवरी को बढ़ावा देना।" }, icon: Utensils },
          { path: "/survivorship", label: { en: "Survivorship", hi: "उत्तरजीविता" }, description: { en: "Thriving beyond treatment.", hi: "उपचार के बाद आगे बढ़ना।" }, icon: Sunrise },
          { path: "/facts", label: { en: "Cancer Facts", hi: "कैंसर तथ्य" }, description: { en: "Discover surprising truths.", hi: "आश्चर्यजनक सच जानें।" }, icon: Lightbulb },
          { path: "/myths", label: { en: "Common Myths", hi: "आम मिथक" }, description: { en: "Debunking misconceptions.", hi: "गलतफहमियों को दूर करना।" }, icon: ShieldX },
          { path: "/rps", label: { en: "Stress Relief", hi: "तनाव मुक्ति" }, description: { en: "Quick mental break with AI.", hi: "AI के साथ एक त्वरित गेम खेलें।" }, icon: Gamepad2 },
        ]
      }
    ]
  },
];

export const UI_TEXT = {
  bookNow: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" },
  learnMore: { en: "Learn About Cancer", hi: "कैंसर के बारे में जानें" },
  searchPlaceholder: { en: "Search symptoms, types, or diet...", hi: "लक्षण, प्रकार या आहार खोजें..." },
  footerDisclaimer: { 
    en: "Medical information is for educational purposes only. Always consult Dr. Rathore for diagnosis.", 
    hi: "चिकित्सा जानकारी केवल शैक्षिक उद्देश्यों के लिए है। निदान के लिए हमेशा डॉ. राठौड़ से परामर्श लें।" 
  },
  callNow: { en: "Call Now", hi: "अभी कॉल करें" },
  getDirections: { en: "Get Directions", hi: "रास्ता देखें" },
  copyright: { en: "© 2024 Dr. Narendra Rathore. All Rights Reserved.", hi: "© 2024 डॉ. नरेंद्र राठौड़। सर्वाधिकार सुरक्षित।" },
  preloaderTagline: { en: "Crafting a Path to Wellness...", hi: "स्वस्थता की ओर एक मार्ग..." }
};

export const STATS: StatItem[] = [
  { value: "15+", label: { en: "Years Experience", hi: "वर्षों का अनुभव" } },
  { value: "5k+", label: { en: "Patients/Year", hi: "रोगी प्रति वर्ष" } },
  { value: "4.9", label: { en: "Patient Rating", hi: "रोगी रेटिंग" } },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: { en: "Rahul S.", hi: "राहुल एस." },
    text: { 
      en: "Dr. Rathore gave us hope when we were lost. His calm nature and expertise are unmatched. Best doctor in Udaipur.", 
      hi: "डॉ. राठौड़ ने हमें तब उम्मीद दी जब हम निराश थे। उनका शांत स्वभाव और विशेषज्ञता बेजोड़ है।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=1",
    reviewerMeta: { en: "Local Guide • 22 reviews", hi: "लोकल गाइड • 22 समीक्षाएं" },
    timestamp: { en: "a month ago", hi: "एक महीने पहले" },
  },
  {
    id: 2,
    name: { en: "Meera K.", hi: "मीरा के." },
    text: { 
      en: "The best oncologist in Udaipur. He explains everything so simply and treats patients like family.", 
      hi: "उदयपुर में सबसे अच्छे ऑन्कोलॉजिस्ट। वह सब कुछ बहुत सरलता से समझाते हैं और मरीजों का परिवार की तरह इलाज करते हैं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=2",
    reviewerMeta: { en: "3 reviews", hi: "3 समीक्षाएं" },
    timestamp: { en: "3 weeks ago", hi: "3 सप्ताह पहले" },
  },
  {
    id: 3,
    name: { en: "Vikram Singh", hi: "विक्रम सिंह" },
    text: { 
      en: "Very experienced and humble doctor. My father is recovering well under his treatment.", 
      hi: "बहुत अनुभवी और विनम्र डॉक्टर। मेरे पिताजी उनके इलाज में बहुत अच्छे से ठीक हो रहे हैं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=3",
    reviewerMeta: { en: "1 review", hi: "1 समीक्षा" },
    timestamp: { en: "a year ago", hi: "एक साल पहले" },
  },
  {
    id: 4,
    name: { en: "Anjali Gupta", hi: "अंजलि गुप्ता" },
    text: { 
      en: "I strongly recommend Dr. Rathore for any cancer related consultation. He is very supportive.", 
      hi: "मैं किसी भी कैंसर संबंधी परामर्श के लिए डॉ. राठौड़ की पुरजोर सिफारिश करती हूं। वह बहुत सहयोगी हैं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=4",
    reviewerMeta: { en: "Local Guide • 8 reviews", hi: "लोकल गाइड • 8 समीक्षाएं" },
    timestamp: { en: "5 days ago", hi: "5 दिन पहले" },
  },
  {
    id: 5,
    name: { en: "Rajesh Purohit", hi: "राजेश पुरोहित" },
    text: { 
      en: "Great diagnosis and correct treatment plan. Thank you sir for saving my wife's life.", 
      hi: "महान निदान और सही उपचार योजना। मेरी पत्नी की जान बचाने के लिए सर आपका धन्यवाद।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    reviewerMeta: { en: "5 reviews", hi: "5 समीक्षाएं" },
    timestamp: { en: "2 months ago", hi: "2 महीने पहले" },
  },
  {
    id: 6,
    name: { en: "Suresh Kumar", hi: "सुरेश कुमार" },
    text: { 
      en: "Dr. Narendra listens patiently and answers all questions. Very satisfied with the treatment.", 
      hi: "डॉ. नरेंद्र धैर्यपूर्वक सुनते हैं और सभी सवालों के जवाब देते हैं। इलाज से बहुत संतुष्ट हूं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=6",
    reviewerMeta: { en: "Local Guide • 45 reviews", hi: "लोकल गाइड • 45 समीक्षाएं" },
    timestamp: { en: "a week ago", hi: "एक सप्ताह पहले" },
  },
  {
    id: 7,
    name: { en: "Priya Sharma", hi: "प्रिया शर्मा" },
    text: { 
      en: "Clean clinic and very professional behavior. He is a gem of a person.", 
      hi: "स्वच्छ क्लिनिक और बहुत ही पेशेवर व्यवहार। वह एक बेहतरीन इंसान हैं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=7",
    reviewerMeta: { en: "11 reviews", hi: "11 समीक्षाएं" },
    timestamp: { en: "6 months ago", hi: "6 महीने पहले" },
  },
  {
    id: 8,
    name: { en: "Amit Jain", hi: "अमित जैन" },
    text: { 
      en: "Best Cancer Specialist in Rajasthan. His knowledge is incredible.", 
      hi: "राजस्थान में सर्वश्रेष्ठ कैंसर विशेषज्ञ। उनका ज्ञान अविश्वसनीय है।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=8",
    reviewerMeta: { en: "Local Guide • 3 reviews", hi: "लोकल गाइड • 3 समीक्षाएं" },
    timestamp: { en: "yesterday", hi: "कल" },
  },
  {
    id: 9,
    name: { en: "Dinesh Mehta", hi: "दिनेश मेहता" },
    text: { 
      en: "We came from Chittorgarh for treatment and it was worth it. Highly recommended.", 
      hi: "हम इलाज के लिए चित्तौड़गढ़ से आए थे और यह सार्थक रहा। अत्यधिक अनुशंसित।" 
    },
    rating: 4,
    avatar: "https://i.pravatar.cc/150?img=9",
    reviewerMeta: { en: "7 reviews", hi: "7 समीक्षाएं" },
    timestamp: { en: "a month ago", hi: "एक महीने पहले" },
  },
  {
    id: 10,
    name: { en: "Suman Verma", hi: "सुमन वर्मा" },
    text: { 
      en: "He gives time to patients and doesn't rush. Very compassionate doctor.", 
      hi: "वह मरीजों को समय देते हैं और जल्दबाजी नहीं करते। बहुत दयालु डॉक्टर।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=10",
    reviewerMeta: { en: "2 reviews", hi: "2 समीक्षाएं" },
    timestamp: { en: "4 months ago", hi: "4 महीने पहले" },
  },
  {
    id: 11,
    name: { en: "Kailash Chandra", hi: "कैलाश चंद्रा" },
    text: { 
      en: "Excellent doctor with a positive attitude. He boosts the morale of patients.", 
      hi: "सकारात्मक दृष्टिकोण वाले उत्कृष्ट डॉक्टर। वह मरीजों का मनोबल बढ़ाते हैं।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=11",
    reviewerMeta: { en: "1 review", hi: "1 समीक्षा" },
    timestamp: { en: "2 years ago", hi: "2 साल पहले" },
  },
  {
    id: 12,
    name: { en: "Neha Trivedi", hi: "नेहा त्रिवेदी" },
    text: { 
      en: "Thank you Dr. Rathore for your guidance and support during our tough times.", 
      hi: "हमारे कठिन समय के दौरान आपके मार्गदर्शन और समर्थन के लिए डॉ. राठौड़ को धन्यवाद।" 
    },
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=12",
    reviewerMeta: { en: "Local Guide • 18 reviews", hi: "लोकल गाइड • 18 समीक्षाएं" },
    timestamp: { en: "3 months ago", hi: "3 महीने पहले" },
  }
];

export const FAQS: FAQItem[] = [
  {
    question: { 
      en: "What should I bring to my first appointment?", 
      hi: "मुझे अपनी पहली अपॉइंटमेंट में क्या लाना चाहिए?" 
    },
    answer: { 
      en: "Please bring any previous medical records, biopsy reports, imaging scans (like CT, MRI), a list of current medications, and your government-issued ID. This helps in providing the most accurate diagnosis.", 
      hi: "कृपया कोई भी पिछली मेडिकल रिकॉर्ड, बायोप्सी रिपोर्ट, इमेजिंग स्कैन (जैसे सीटी, एमआरआई), वर्तमान दवाओं की सूची और अपना सरकारी पहचान पत्र लाएं। यह सबसे सटीक निदान प्रदान करने में मदद करता है।" 
    }
  },
  {
    question: { 
      en: "Can family members attend the consultation?", 
      hi: "क्या परिवार के सदस्य परामर्श में शामिल हो सकते हैं?" 
    },
    answer: { 
      en: "Yes, we highly encourage at least one responsible family member to accompany the patient. Their support is crucial, and it helps in better understanding the treatment plan and care instructions.", 
      hi: "हाँ, हम रोगी के साथ कम से कम एक जिम्मेदार परिवार के सदस्य को आने के लिए प्रोत्साहित करते हैं। उनका समर्थन महत्वपूर्ण है, और यह उपचार योजना और देखभाल के निर्देशों को बेहतर ढंग से समझने में मदद करता है।" 
    }
  },
  {
    question: { 
      en: "What are the consultation hours?", 
      hi: "परामर्श के घंटे क्या हैं?" 
    },
    answer: { 
      en: "Dr. Rathore is available for consultation from Monday to Saturday, between 2:00 PM and 8:00 PM. An appointment is mandatory to ensure dedicated time for each patient.", 
      hi: "डॉ. राठौड़ सोमवार से शनिवार, दोपहर 2:00 बजे से रात 8:00 बजे के बीच परामर्श के लिए उपलब्ध हैं। प्रत्येक रोगी के लिए समर्पित समय सुनिश्चित करने के लिए अपॉइंटमेंट अनिवार्य है।" 
    }
  },
  {
    question: { 
      en: "How do I book a confirmed appointment?", 
      hi: "मैं एक पक्की अपॉइंटमेंट कैसे बुक कर सकता हूँ?" 
    },
    answer: { 
      en: "The best way is to call us directly at the provided number or send a message on WhatsApp. Our team will assist you with scheduling a convenient slot.", 
      hi: "सबसे अच्छा तरीका है कि आप दिए गए नंबर पर हमें सीधे कॉल करें या व्हाट्सएप पर एक संदेश भेजें। हमारी टीम आपको एक सुविधाजनक स्लॉट निर्धारित करने में सहायता करेगी।" 
    }
  }
];

// ... rest of the file (medical lists, facts, etc.) remains unchanged
const createCancerType = (
  id: string, 
  enName: string, 
  hiName: string, 
  enOverview: string, 
  hiOverview: string, 
  enSymp: string, 
  hiSymp: string, 
  enTreat: string, 
  hiTreat: string, 
  bodyParts: string[], 
  icon: React.ElementType, 
  reference: string = "American Cancer Society"
): MedicalItem => ({
  id,
  name: { en: enName, hi: hiName },
  sections: [
    { title: { en: "Overview", hi: "अवलोकन" }, content: { en: enOverview, hi: hiOverview } },
    { title: { en: "Key Symptoms", hi: "प्रमुख लक्षण" }, content: { en: enSymp, hi: hiSymp } },
    { title: { en: "Treatment Options", hi: "उपचार के विकल्प" }, content: { en: enTreat, hi: hiTreat } }
  ],
  summary: { en: "Early diagnosis leads to better recovery.", hi: "शीघ्र निदान से बेहतर रिकवरी होती है।" },
  reference,
  bodyParts,
  icon,
});

export const CANCER_LIST: MedicalItem[] = [
  createCancerType(
    "ct1", "Oral Cancer", "मुख का कैंसर", 
    "Malignant growth occurring in the mouth tissues, including lips, gums, tongue, and cheeks. Strongly associated with tobacco and alcohol use.", 
    "मुंह के ऊतकों, जिसमें होंठ, मसूड़े, जीभ और गाल शामिल हैं, में होने वाली घातक वृद्धि। तंबाकू और शराब के सेवन से दृढ़ता से जुड़ा हुआ है।", 
    "Persistent mouth sores, white or red patches, difficulty chewing or swallowing, loose teeth, and ear pain.", 
    "लगातार मुंह के छाले, सफेद या लाल धब्बे, चबाने या निगलने में कठिनाई, ढीले दांत और कान में दर्द।", 
    "Surgery to remove the tumor, often followed by radiation therapy or chemotherapy to eliminate remaining cancer cells.", 
    "ट्यूमर को हटाने के लिए सर्जरी, जिसके बाद अक्सर बचे हुए कैंसर कोशिकाओं को खत्म करने के लिए विकिरण चिकित्सा या कीमोथेरेपी की जाती है।", 
    ['head-neck'], MessageSquare
  ),
  createCancerType(
    "ct2", "Breast Cancer", "स्तन कैंसर", 
    "Cancer originating in the breast tissue, most commonly in the ducts or lobules. It can occur in both women and men.", 
    "स्तन के ऊतकों में उत्पन्न होने वाला कैंसर, जो आमतौर पर नलिकाओं या लोब्यूल्स में होता है। यह महिलाओं और पुरुषों दोनों में हो सकता है।", 
    "A new lump in the breast or underarm, thickening or swelling, irritation, dimpling of skin, or nipple discharge.", 
    "स्तन या बगल में एक नई गांठ, मोटा होना या सूजन, जलन, त्वचा का सिकुड़ना, या निप्पल से डिस्चार्ज।", 
    "Includes surgery (lumpectomy or mastectomy), radiation, chemotherapy, hormone therapy, and targeted biological therapy.", 
    "इसमें सर्जरी (लंपेक्टोमी या मास्टेक्टॉमी), विकिरण, कीमोथेरेपी, हार्मोन थेरेपी और लक्षित जैविक चिकित्सा शामिल हैं।", 
    ['female', 'chest'], User
  ),
  createCancerType(
    "ct3", "Lung Cancer", "फेफड़ों का कैंसर", 
    "Uncontrolled growth of abnormal cells in one or both lungs. The two main types are non-small cell and small cell lung cancer.", 
    "एक या दोनों फेफड़ों में असामान्य कोशिकाओं की अनियंत्रित वृद्धि। दो मुख्य प्रकार नॉन-स्मॉल सेल और स्मॉल सेल लंग कैंसर हैं।", 
    "Persistent cough that worsens, coughing up blood, chest pain, hoarseness, weight loss, and shortness of breath.", 
    "लगातार खांसी जो बिगड़ती है, खून की खांसी, सीने में दर्द, आवाज बैठना, वजन कम होना और सांस लेने में तकलीफ।", 
    "Treatment varies by stage and type but may include surgery, radiation therapy, chemotherapy, and immunotherapy.", 
    "उपचार चरण और प्रकार के अनुसार भिन्न होता है लेकिन इसमें सर्जरी, विकिरण चिकित्सा, कीमोथेरेपी और इम्यूनोथेरेपी शामिल हो सकती है।", 
    ['chest'], Wind
  ),
  createCancerType(
    "ct4", "Colorectal Cancer", "कोलोरेक्टल कैंसर", 
    "Cancer starting in the colon or rectum (parts of the large intestine), often beginning as small polyps.", 
    "कोलन या मलाशय (बड़ी आंत के हिस्से) में शुरू होने वाला कैंसर, जो अक्सर छोटे पॉलीप्स के रूप में शुरू होता है।", 
    "Change in bowel habits (diarrhea/constipation), blood in stool, persistent abdominal discomfort, and weakness.", 
    "मल त्याग की आदतों में बदलाव (दस्त/कब्ज), मल में खून, लगातार पेट में परेशानी और कमजोरी।", 
    "Surgery is common to remove the cancer. Chemotherapy and radiation may be used before or after surgery.", 
    "कैंसर को हटाने के लिए सर्जरी आम है। सर्जरी से पहले या बाद में कीमोथेरेपी और विकिरण का उपयोग किया जा सकता है।", 
    ['digestive'], Activity
  ),
  createCancerType(
    "ct5", "Prostate Cancer", "प्रोस्टेट कैंसर", 
    "Cancer occurring in the prostate, a small walnut-shaped gland in males that produces seminal fluid.", 
    "प्रोस्टेट में होने वाला कैंसर, जो पुरुषों में एक छोटी अखरोट के आकार की ग्रंथि है जो वीर्य द्रव पैदा करती है।", 
    "Trouble urinating, decreased force in urine stream, blood in urine or semen, bone pain, and erectile dysfunction.", 
    "पेशाब करने में परेशानी, पेशाब की धारा में कमी, मूत्र या वीर्य में रक्त, हड्डियों में दर्द और स्तंभन दोष।", 
    "Options include active surveillance, surgery (prostatectomy), radiation therapy, and hormone therapy.", 
    "विकल्पों में सक्रिय निगरानी, सर्जरी (प्रोस्टेटेक्टॉमी), विकिरण चिकित्सा और हार्मोन थेरेपी शामिल हैं।", 
    ['male', 'urinary'], PersonStanding
  ),
  createCancerType(
    "ct6", "Leukemia", "ल्यूकेमिया", 
    "Cancer of the body's blood-forming tissues, including the bone marrow and the lymphatic system.", 
    "शरीर के रक्त बनाने वाले ऊतकों का कैंसर, जिसमें अस्थि मज्जा और लसीका प्रणाली शामिल है।", 
    "Fever or chills, persistent fatigue, frequent infections, losing weight without trying, swollen lymph nodes, and easy bleeding.", 
    "बुखार या ठंड लगना, लगातार थकान, बार-बार संक्रमण, बिना कोशिश किए वजन कम होना, सूजी हुई लिम्फ नोड्स और आसानी से रक्तस्राव।", 
    "Chemotherapy is the major treatment. Others include targeted therapy, radiation therapy, and stem cell transplant.", 
    "कीमोथेरेपी प्रमुख उपचार है। अन्य में लक्षित चिकित्सा, विकिरण चिकित्सा और स्टेम सेल प्रत्यारोपण शामिल हैं।", 
    ['blood'], Droplet
  ),
  createCancerType(
    "ct7", "Lymphoma", "लिम्फोमा", 
    "Cancer of the lymphatic system, part of the body's germ-fighting network. Includes Hodgkin and Non-Hodgkin lymphoma.", 
    "लसीका प्रणाली का कैंसर, जो शरीर के रोगाणु-लड़ने वाले नेटवर्क का हिस्सा है। इसमें हॉजकिन और नॉन-हॉजकिन लिम्फोमा शामिल हैं।", 
    "Painless swelling of lymph nodes in the neck, armpits or groin, persistent fatigue, fever, and night sweats.", 
    "गर्दन, बगल या कमर में लिम्फ नोड्स की दर्द रहित सूजन, लगातार थकान, बुखार और रात को पसीना।", 
    "Treatments include chemotherapy, immunotherapy drugs, radiation therapy, a bone marrow transplant, or a combination.", 
    "उपचारों में कीमोथेरेपी, इम्यूनोथेरेपी दवाएं, विकिरण चिकित्सा, अस्थि मज्जा प्रत्यारोपण, या इनका संयोजन शामिल है।", 
    ['blood', 'general'], Shield
  ),
  createCancerType(
    "ct8", "Melanoma", "मेलेनोमा", 
    "The most serious type of skin cancer that develops in the cells (melanocytes) that produce melanin.", 
    "त्वचा कैंसर का सबसे गंभीर प्रकार जो उन कोशिकाओं (मेलानोसाइट्स) में विकसित होता है जो मेलेनिन का उत्पादन करती हैं।", 
    "A change in an existing mole or the development of a new pigmented or unusual-looking growth on your skin.", 
    "मौजूदा तिल में बदलाव या आपकी त्वचा पर एक नई रंजित या असामान्य दिखने वाली वृद्धि का विकास।", 
    "Surgery to remove the melanoma. Advanced cases may need immunotherapy, targeted therapy, or chemotherapy.", 
    "मेलेनोमा को हटाने के लिए सर्जरी। उन्नत मामलों में इम्यूनोथेरेपी, लक्षित चिकित्सा या कीमोथेरेपी की आवश्यकता हो सकती है।", 
    ['skin'], Sun
  ),
  createCancerType(
    "ct9", "Pancreatic Cancer", "अग्नाशय का कैंसर", 
    "Cancer begins in the tissues of the pancreas, an organ that aids digestion and metabolism regulation.", 
    "कैंसर अग्नाशय के ऊतकों में शुरू होता है, एक अंग जो पाचन और चयापचय विनियमन में सहायता करता है।", 
    "Abdominal pain that radiates to the back, loss of appetite, yellowing of the skin (jaundice), and dark urine.", 
    "पेट में दर्द जो पीठ तक फैलता है, भूख न लगना, त्वचा का पीला होना (पीलिया), और गहरा मूत्र।", 
    "Treatment may involve surgery (Whipple procedure), chemotherapy, radiation therapy, or a combination.", 
    "उपचार में सर्जरी (व्हिपल प्रक्रिया), कीमोथेरेपी, विकिरण चिकित्सा या इनका संयोजन शामिल हो सकती है।", 
    ['digestive'], Activity
  ),
  createCancerType(
    "ct10", "Ovarian Cancer", "डिम्बग्रंथि कैंसर", 
    "A type of cancer that begins in the ovaries. It often goes undetected until it has spread within the pelvis and abdomen.", 
    "एक प्रकार का कैंसर जो अंडाशय में शुरू होता है। यह अक्सर तब तक पता नहीं चलता जब तक कि यह श्रोणि और पेट के भीतर फैल न जाए।", 
    "Abdominal bloating or swelling, quickly feeling full when eating, weight loss, discomfort in the pelvis area.", 
    "पेट में सूजन, खाते समय जल्दी पेट भरा हुआ महसूस होना, वजन कम होना, श्रोणि क्षेत्र में असुविधा।", 
    "Usually involves a combination of surgery to remove ovaries and chemotherapy.", 
    "आमतौर पर अंडाशय को हटाने के लिए सर्जरी और कीमोथेरेपी का संयोजन शामिल होता है।", 
    ['female'], Flower2
  ),
  createCancerType(
    "ct11", "Kidney Cancer", "गुर्दे का कैंसर", 
    "Cancer that begins in the kidneys. Renal cell carcinoma is the most common type in adults.", 
    "कैंसर जो गुर्दे में शुरू होता है। रीनल सेल कार्सिनोमा वयस्कों में सबसे आम प्रकार है।", 
    "Blood in urine (hematuria), pain in the back or side that doesn't go away, loss of appetite, and fatigue.", 
    "मूत्र में रक्त (हेमटुरिया), पीठ या बाजू में दर्द जो दूर नहीं होता, भूख न लगना और थकान।", 
    "Surgery (nephrectomy) is the primary treatment. Ablation, immunotherapy, or targeted therapy are also used.", 
    "सर्जरी (नेफरेक्टॉमी) प्राथमिक उपचार है। एब्लेशन, इम्यूनोथेरेपी, या लक्षित चिकित्सा का भी उपयोग किया जाता है।", 
    ['urinary'], Filter
  ),
  createCancerType(
    "ct12", "Bladder Cancer", "मूत्राशय का कैंसर", 
    "Common cancer beginning in the cells of the bladder. Most are urothelial carcinomas.", 
    "मूत्राशय की कोशिकाओं में शुरू होने वाला सामान्य कैंसर। अधिकांश यूरोटेलियल कार्सिनोमा हैं।", 
    "Blood in urine (often painless), frequent urination, pain during urination, and back pain.", 
    "मूत्र में रक्त (अक्सर दर्द रहित), बार-बार पेशाब आना, पेशाब के दौरान दर्द, और पीठ दर्द।", 
    "Treatments include surgery (TURBT), intravesical therapy, chemotherapy, and cystectomy for advanced cases.", 
    "उपचारों में सर्जरी (TURBT), इंट्रावेसिकल थेरेपी, कीमोथेरेपी और उन्नत मामलों के लिए सिस्टेक्टॉमी शामिल हैं।", 
    ['urinary'], Droplet
  ),
  createCancerType(
    "ct13", "Thyroid Cancer", "थायराइड कैंसर", 
    "Cancer in the butterfly-shaped gland at the base of the neck. Most cases are highly treatable.", 
    "गर्दन के आधार पर तितली के आकार की ग्रंथि में कैंसर। अधिकांश मामले अत्यधिक उपचार योग्य हैं।", 
    "A lump that can be felt through the skin on your neck, changes to your voice (hoarseness), and difficulty swallowing.", 
    "एक गांठ जिसे आपकी गर्दन पर त्वचा के माध्यम से महसूस किया जा सकता है, आपकी आवाज में बदलाव (कर्कशता), और निगलने में कठिनाई।", 
    "Surgery (thyroidectomy) is common, often followed by radioactive iodine treatment and thyroid hormone therapy.", 
    "सर्जरी (थायरॉयडेक्टॉमी) आम है, जिसके बाद अक्सर रेडियोधर्मी आयोडीन उपचार और थायराइड हार्मोन थेरेपी दी जाती है।", 
    ['head-neck'], Radio
  ),
  createCancerType(
    "ct14", "Uterine Cancer", "गर्भाशय का कैंसर", 
    "Cancer beginning in the uterus layer (endometrium). It is often detected early due to abnormal bleeding.", 
    "गर्भाशय की परत (एंडोमेट्रियम) में शुरू होने वाला कैंसर। असामान्य रक्तस्राव के कारण अक्सर इसका पता जल्दी चल जाता है।", 
    "Vaginal bleeding after menopause, bleeding between periods, and pelvic pain.", 
    "रजोनिवृत्ति के बाद योनि से रक्तस्राव, पीरियड्स के बीच रक्तस्राव और पेल्विक दर्द।", 
    "Surgical removal of the uterus (hysterectomy) is the main treatment, often with fallopian tubes and ovaries removal.", 
    "गर्भाशय को शल्य चिकित्सा द्वारा हटाना (हिस्टेरेक्टॉमी) मुख्य उपचार है, अक्सर फैलोपियन ट्यूब और अंडाशय को हटाने के साथ।", 
    ['female'], Baby
  ),
  createCancerType(
    "ct15", "Liver Cancer", "लिवर कैंसर", 
    "Primary liver cancer begins in the cells of the liver. Hepatocellular carcinoma is the most common form.", 
    "प्राथमिक लिवर कैंसर लिवर की कोशिकाओं में शुरू होता है। हेपेटोसेलुलर कार्सिनोमा सबसे आम रूप है।", 
    "Losing weight, upper abdominal pain, nausea, vomiting, general weakness, and yellow discoloration of skin.", 
    "वजन कम होना, ऊपरी पेट में दर्द, मतली, उल्टी, सामान्य कमजोरी और त्वचा का पीला पड़ना।", 
    "Options range from surgery (resection or transplant) to localized treatments like ablation and embolization.", 
    "विकल्पों में सर्जरी (लकीर या प्रत्यारोपण) से लेकर एब्लेशन और एम्बोलिज़ेशन जैसे स्थानीय उपचार शामिल हैं।", 
    ['digestive'], Filter
  ),
  createCancerType(
    "ct16", "Stomach Cancer", "पेट का कैंसर", 
    "Also known as gastric cancer, it develops in the lining of the stomach. Risk factors include GERD and smoking.", 
    "इसे गैस्ट्रिक कैंसर भी कहा जाता है, यह पेट की परत में विकसित होता है। जोखिम कारकों में जीईआरडी और धूम्रपान शामिल हैं।", 
    "Difficulty swallowing, feeling bloated after eating, severe heartburn, indigestion, and stomach pain.", 
    "निगलने में कठिनाई, खाने के बाद फूला हुआ महसूस होना, गंभीर नाराज़गी, अपच और पेट दर्द।", 
    "Treatment usually involves surgery (gastrectomy) combined with chemotherapy and sometimes radiation.", 
    "उपचार में आमतौर पर कीमोथेरेपी और कभी-कभी विकिरण के साथ संयुक्त सर्जरी (गैस्ट्रेक्टॉमी) शामिल होती है।", 
    ['digestive'], Utensils
  ),
  createCancerType(
    "ct17", "Brain Tumor", "ब्रेन ट्यूमर", 
    "A mass of abnormal cells in the brain. Can be primary (starts in brain) or metastatic (spread from elsewhere).", 
    "मस्तिष्क में असामान्य कोशिकाओं का एक द्रव्यमान। प्राथमिक (मस्तिष्क में शुरू होता है) या मेटास्टेटिक (कहीं और से फैला हुआ) हो सकता है।", 
    "New onset or change in pattern of headaches, unexplained nausea, vision problems, and gradual loss of sensation.", 
    "सिरदर्द के पैटर्न में नई शुरुआत या बदलाव, अस्पष्टीकृत मतली, दृष्टि समस्याएं और संवेदना का क्रमिक नुकसान।", 
    "Surgery is the first line if accessible, followed by radiation therapy and chemotherapy.", 
    "यदि सुलभ हो तो सर्जरी पहली पंक्ति है, इसके बाद विकिरण चिकित्सा और कीमोथेरेपी होती है।", 
    ['general', 'head-neck'], Brain
  ),
  createCancerType(
    "ct18", "Multiple Myeloma", "मल्टीपल मायलोमा", 
    "A cancer that forms in a type of white blood cell called a plasma cell, crowding out healthy blood cells.", 
    "एक कैंसर जो प्लाज्मा सेल नामक एक प्रकार की श्वेत रक्त कोशिका में बनता है, जो स्वस्थ रक्त कोशिकाओं को बाहर निकाल देता है।", 
    "Bone pain (especially spine or chest), nausea, constipation, loss of appetite, mental fogginess, and fatigue.", 
    "हड्डियों में दर्द (विशेषकर रीढ़ या छाती), मतली, कब्ज, भूख न लगना, मानसिक धुंधलापन और थकान।", 
    "Treatment focuses on controlling the disease via targeted therapy, biological therapy, corticosteroids, and stem cell transplant.", 
    "उपचार लक्षित चिकित्सा, जैविक चिकित्सा, कॉर्टिकोस्टेरॉइड्स और स्टेम सेल प्रत्यारोपण के माध्यम से बीमारी को नियंत्रित करने पर केंद्रित है।", 
    ['blood'], Bone
  ),
  createCancerType(
    "ct19", "Esophageal Cancer", "ग्रासनली का कैंसर", 
    "Cancer occurring in the esophagus, the long hollow tube that runs from your throat to your stomach.", 
    "ग्रासनली में होने वाला कैंसर, वह लंबी खोखली नली जो आपके गले से आपके पेट तक जाती है।", 
    "Difficulty swallowing (dysphagia), weight loss without trying, chest pain/burning, and worsening indigestion.", 
    "निगलने में कठिनाई (डिस्पैगिया), बिना कोशिश किए वजन कम होना, सीने में दर्द/जलन और बिगड़ती अपच।", 
    "Surgery to remove part of the esophagus is common, often with chemotherapy and radiation therapy.", 
    "ग्रासनली के हिस्से को हटाने के लिए सर्जरी आम है, अक्सर कीमोथेरेपी और विकिरण चिकित्सा के साथ।", 
    ['digestive', 'chest'], ArrowUpCircle
  ),
  createCancerType(
    "ct20", "Testicular Cancer", "वृषण कैंसर", 
    "Cancer in the testicles. It is rare compared with other cancers but is the most common cancer in young men.", 
    "अंडकोष में कैंसर। अन्य कैंसर की तुलना में यह दुर्लभ है लेकिन युवा पुरुषों में यह सबसे आम कैंसर है।", 
    "A lump or enlargement in either testicle, a feeling of heaviness in the scrotum, or a dull ache in the groin.", 
    "किसी भी अंडकोष में एक गांठ या वृद्धि, अंडकोश में भारीपन की भावना, या कमर में हल्का दर्द।", 
    "Highly treatable, usually with surgery to remove the testicle (orchiectomy) and potentially radiation/chemotherapy.", 
    "अत्यधिक उपचार योग्य, आमतौर पर अंडकोष (आर्किएक्टॉमी) और संभावित रूप से विकिरण/कीमोथेरेपी को हटाने के लिए सर्जरी के साथ।", 
    ['male'], Activity
  ),
];

const createSymptom = (id: string, enName: string, hiName: string, enDesc: string, hiDesc: string, bodyParts: string[], icon: React.ElementType): MedicalItem => ({
  id,
  name: { en: enName, hi: hiName },
  sections: [
    { title: { en: "What it means", hi: "इसका क्या मतलब है" }, content: { en: enDesc, hi: hiDesc } },
    { title: { en: "When to worry", hi: "कब चिंता करें" }, content: { en: "If persistent for 2+ weeks or worsening over time.", hi: "यदि 2+ सप्ताह तक बना रहे या समय के साथ बिगड़ जाए।" } },
    { title: { en: "Checkup", hi: "जांच" }, content: { en: "Physical exam, blood tests, or imaging (CT/MRI/PET) as recommended.", hi: "शारीरिक परीक्षा, रक्त परीक्षण, या इमेजिंग (सीटी/एमआरआई/पीईटी) जैसा कि अनुशंसित है।" } },
    { title: { en: "Advice", hi: "सलाह" }, content: { en: "Do not ignore persistent changes. Consult Dr. Rathore immediately.", hi: "लगातार होने वाले बदलावों को नजरअंदाज न करें। तुरंत डॉ. राठौड़ से परामर्श करें।" } }
  ],
  summary: { en: "Early checkup is key.", hi: "जल्दी जांच महत्वपूर्ण है।" },
  reference: "American Cancer Society / National Cancer Institute",
  bodyParts,
  icon,
});

export const SYMPTOMS_LIST: MedicalItem[] = [
  createSymptom(
    "s1", 
    "Unexplained Weight Loss", 
    "अचानक वजन कम होना", 
    "Significant weight loss (10 lbs/5 kg or more) without changes in diet or exercise. This can be a sign of cancers like pancreatic, stomach, esophageal, or lung cancer, as cancer cells use up the body's energy supply.", 
    "आहार या व्यायाम में बदलाव के बिना महत्वपूर्ण वजन कम होना (10 पाउंड/5 किलो या अधिक)। यह अग्नाशय, पेट, ग्रासनली या फेफड़ों के कैंसर का संकेत हो सकता है, क्योंकि कैंसर कोशिकाएं शरीर की ऊर्जा आपूर्ति का उपयोग करती हैं।", 
    ['general'], 
    TrendingDown
  ),
  createSymptom(
    "s2", 
    "Chronic Fatigue", 
    "दीर्घकालिक थकान", 
    "Extreme tiredness that doesn't improve with rest. It feels different from normal exhaustion and can affect your ability to perform daily tasks. It may indicate leukemia, colon, or stomach cancer.", 
    "अत्यधिक थकान जो आराम से ठीक नहीं होती। यह सामान्य थकावट से अलग महसूस होता है और दैनिक कार्यों को करने की आपकी क्षमता को प्रभावित कर सकता है। यह ल्यूकेमिया, कोलन या पेट के कैंसर का संकेत दे सकता है।", 
    ['general'], 
    BedDouble
  ),
  createSymptom(
    "s3", 
    "Lumps or Thickening", 
    "गांठ या मोटा होना", 
    "Any new lump or thickening under the skin, especially in the breast, testicles, lymph nodes (neck, underarm, groin), or soft tissues. While many are benign, a hard, painless lump should always be checked.", 
    "त्वचा के नीचे कोई भी नई गांठ या मोटा होना, विशेष रूप से स्तन, अंडकोष, लिम्फ नोड्स (गर्दन, अंडरआर्म, कमर) या कोमल ऊतकों में। जबकि कई सौम्य हैं, एक कठोर, दर्द रहित गांठ की हमेशा जांच की जानी चाहिए।", 
    ['skin', 'breast'], 
    CircleDot
  ),
  createSymptom(
    "s4", 
    "Persistent Cough", 
    "लगातार खांसी", 
    "A cough that lasts more than 3-4 weeks, changes in character, or produces blood (hemoptysis). This is a primary warning sign for lung cancer, especially in smokers or those exposed to secondhand smoke.", 
    "ऐसी खांसी जो 3-4 सप्ताह से अधिक समय तक रहे, चरित्र में बदलाव आए, या खून (हेमोप्टाइसिस) पैदा करे। यह फेफड़ों के कैंसर के लिए एक प्राथमिक चेतावनी संकेत है, विशेष रूप से धूम्रपान करने वालों या सेकेंड हैंड धुएं के संपर्क में आने वालों में।", 
    ['chest'], 
    Wind
  ),
  createSymptom(
    "s5", 
    "Skin Changes", 
    "त्वचा में बदलाव", 
    "Changes in the size, shape, or color of a mole or a new spot. Look for asymmetry, irregular borders, varied colors, or diameter larger than a pencil eraser (ABCDE rule). Also, sores that don't heal.", 
    "तिल या नए धब्बे के आकार, रूप या रंग में परिवर्तन। विषमता, अनियमित बॉर्डर, विभिन्न रंग, या पेंसिल इरेज़र (ABCDE नियम) से बड़े व्यास की तलाश करें। साथ ही, ऐसे घाव जो ठीक नहीं होते।", 
    ['skin'], 
    Sun
  ),
  createSymptom(
    "s6", 
    "Bowel Habits Changes", 
    "मल त्याग में बदलाव", 
    "Long-term constipation, diarrhea, or a change in the size of the stool (narrowing) that lasts for more than a few days. Blood in the stool (dark or bright red) is also a critical sign of colorectal cancer.", 
    "लंबे समय तक कब्ज, दस्त, या मल के आकार में बदलाव (संकुचन) जो कुछ दिनों से अधिक समय तक रहता है। मल में खून (गहरा या चमकीला लाल) भी कोलोरेक्टल कैंसर का एक महत्वपूर्ण संकेत है।", 
    ['digestive'], 
    Repeat
  ),
  createSymptom(
    "s7", 
    "Swallowing Difficulty", 
    "निगलने में कठिनाई", 
    "A sensation of food getting stuck in the throat or chest (dysphagia). It may be painless initially but can progress to pain or inability to swallow liquids. Often linked to esophageal or throat cancer.", 
    "गले या छाती में भोजन फंसने की अनुभूति (डिस्पैगिया)। यह शुरू में दर्द रहित हो सकता है लेकिन दर्द या तरल पदार्थ निगलने में असमर्थता में प्रगति कर सकता है। अक्सर ग्रासनली या गले के कैंसर से जुड़ा होता है।", 
    ['throat'], 
    Frown
  ),
  createSymptom(
    "s8", 
    "Persistent Pain", 
    "लगातार दर्द", 
    "Unexplained, ongoing pain that doesn't go away. Bone pain, constant headaches, or back pain can be early symptoms of bone, brain, or ovarian cancers respectively.", 
    "अस्पष्टीकृत, लगातार दर्द जो दूर नहीं होता है। हड्डियों में दर्द, लगातार सिरदर्द या पीठ दर्द क्रमशः हड्डी, मस्तिष्क या डिम्बग्रंथि के कैंसर के शुरुआती लक्षण हो सकते हैं।", 
    ['general'], 
    AlertCircle
  ),
  createSymptom(
    "s9", 
    "Abnormal Bleeding", 
    "असामान्य रक्तस्राव", 
    "Unusual bleeding can happen in early or advanced cancer. Coughing up blood (lung), blood in stool (colon), abnormal vaginal bleeding (cervical/endometrial), or blood in urine (bladder/kidney).", 
    "शुरुआती या उन्नत कैंसर में असामान्य रक्तस्राव हो सकता है। खून की खांसी (फेफड़े), मल में खून (कोलन), असामान्य योनि से रक्तस्राव (ग्रीवा/एंडोमेट्रियल), या मूत्र में खून (मूत्राशय/गुर्दे)।", 
    ['general'], 
    Droplet
  ),
  createSymptom(
    "s10", 
    "Mouth Patches", 
    "मुंह में धब्बे", 
    "White (leukoplakia) or red (erythroplakia) patches on the tongue, gums, or inside the cheeks. These can be precancerous lesions, especially common in tobacco users (smoking or chewing).", 
    "जीभ, मसूड़ों या गालों के अंदर सफेद (ल्यूकोप्लाकिया) या लाल (एरिथ्रोप्लाकिया) धब्बे। ये कैंसर पूर्व घाव हो सकते हैं, विशेष रूप से तंबाकू उपयोगकर्ताओं (धूम्रपान या चबाने) में आम हैं।", 
    ['head-neck'], 
    MessageSquare
  ),
  createSymptom(
    "s11", 
    "Hoarseness", 
    "आवाज़ बैठना", 
    "A change in voice quality, such as becoming raspy or weak, that persists for more than 3 weeks without a cold or allergy. This could indicate laryngeal or thyroid cancer affecting the vocal cords.", 
    "आवाज़ की गुणवत्ता में बदलाव, जैसे कि कर्कश या कमज़ोर होना, जो सर्दी या एलर्जी के बिना 3 सप्ताह से अधिक समय तक बना रहता है। यह वोकल कॉर्ड को प्रभावित करने वाले लैरिंजियल या थायरॉयड कैंसर का संकेत दे सकता है।", 
    ['throat'], 
    Mic
  ),
  createSymptom(
    "s12", 
    "Persistent Indigestion", 
    "लगातार अपच", 
    "Chronic indigestion, heartburn, or a feeling of fullness/discomfort after eating a small meal. While usually benign, prolonged symptoms can point to stomach, esophageal, or pharyngeal cancer.", 
    "दीर्घकालिक अपच, नाराज़गी, या थोड़ा भोजन खाने के बाद परिपूर्णता/बेचैनी की भावना। जबकि आमतौर पर सौम्य, लंबे समय तक लक्षण पेट, ग्रासनली या ग्रसनी कैंसर की ओर इशारा कर सकते हैं।", 
    ['digestive'], 
    Flame
  ),
  createSymptom(
    "s13", 
    "Night Sweats", 
    "रात को पसीना", 
    "Drenching sweats during sleep that soak your clothes or sheets, unrelated to room temperature. This is a systemic symptom often associated with lymphoma or leukemia.", 
    "नींद के दौरान पसीने से तर होना जो आपके कपड़ों या चादरों को भिगो देता है, कमरे के तापमान से असंबंधित। यह एक प्रणालीगत लक्षण है जो अक्सर लिम्फोमा या ल्यूकेमिया से जुड़ा होता है।", 
    ['general'], 
    Thermometer
  ),
  createSymptom(
    "s14", 
    "Unexplained Fever", 
    "अस्पष्ट बुखार", 
    "A fever that comes and goes or persists without a clear infection or illness. Fever is common with cancers that affect the blood, like leukemia or lymphoma, but can appear in other types too.", 
    "बुखार जो आता है और जाता है या स्पष्ट संक्रमण या बीमारी के बिना बना रहता है। बुखार उन कैंसर के साथ आम है जो रक्त को प्रभावित करते हैं, जैसे ल्यूकेमिया या लिम्फोमा, लेकिन अन्य प्रकारों में भी दिखाई दे सकता है।", 
    ['general'], 
    ThermometerSnowflake
  ),
  createSymptom(
    "s15", 
    "Vision Changes", 
    "दृष्टि परिवर्तन", 
    "New onset of blurry vision, double vision, loss of peripheral vision, or seeing flashes of light. These neurological symptoms could be signs of a brain tumor pressing on the optic nerves.", 
    "धुंधली दृष्टि, दोहरी दृष्टि, परिधीय दृष्टि की हानि, या प्रकाश की चमक दिखाई देने की नई शुरुआत। ये तंत्रिका संबंधी लक्षण ऑप्टिक नसों पर दबाव डालने वाले ब्रेन ट्यूमर के संकेत हो सकते हैं।", 
    ['head-neck'], 
    Eye
  ),
  createSymptom(
    "s16", 
    "Severe Headaches", 
    "गंभीर सिरदर्द", 
    "Headaches that are different from your usual pattern, severe, persistent, or worsen in the morning/when bending over. This may indicate increased pressure inside the skull from a brain tumor.", 
    "सिरदर्द जो आपके सामान्य पैटर्न से अलग है, गंभीर, लगातार, या सुबह/झुकने पर बिगड़ जाता है। यह ब्रेन ट्यूमर से खोपड़ी के अंदर बढ़ते दबाव का संकेत दे सकता है।", 
    ['head-neck'], 
    Brain
  ),
  createSymptom(
    "s17", 
    "Excessive Bruising", 
    "अत्यधिक चोट", 
    "Bruising easily without significant injury, or spotting small red dots under the skin (petechiae). This suggests a low platelet count or clotting issue, often linked to leukemia.", 
    "महत्वपूर्ण चोट के बिना आसानी से खरोंच आना, या त्वचा के नीचे छोटे लाल बिंदु (पेटेकिया) देखना। यह कम प्लेटलेट काउंट या क्लॉटिंग समस्या का सुझाव देता है, जो अक्सर ल्यूकेमिया से जुड़ा होता है।", 
    ['skin', 'blood'], 
    CircleDashed
  ),
  createSymptom(
    "s18", 
    "Constant Bloating", 
    "लगातार सूजन", 
    "Feeling full, bloated, or swollen in the abdomen constantly for more than 2 weeks, often accompanied by pelvic pain. This is a hallmark but often overlooked symptom of ovarian cancer.", 
    "2 सप्ताह से अधिक समय तक लगातार पेट में भरा हुआ, फूला हुआ या सूजा हुआ महसूस करना, अक्सर पेल्विक दर्द के साथ। यह डिम्बग्रंथि के कैंसर का एक पहचान लेकिन अक्सर अनदेखा किया जाने वाला लक्षण है।", 
    ['digestive'], 
    Layers
  ),
  createSymptom(
    "s19", 
    "Pelvic Pain", 
    "पेल्विक दर्द", 
    "Pain or pressure in the lower abdomen or pelvis that doesn't go away. It can differ from menstrual cramps and may be linked to ovarian, uterine, or other gynecological cancers.", 
    "पेट के निचले हिस्से या श्रोणि में दर्द या दबाव जो दूर नहीं होता। यह मासिक धर्म की ऐंठन से अलग हो सकता है और डिम्बग्रंथि, गर्भाशय या अन्य स्त्री रोग संबंधी कैंसर से जुड़ा हो सकता है।", 
    ['general'], 
    Anchor
  ),
  createSymptom(
    "s20", 
    "Urination Changes", 
    "पेशाब में बदलाव", 
    "Frequent need to urinate (especially at night), pain/burning during urination, weak stream, or blood in urine. These can signal prostate or bladder cancer in men and women respectively.", 
    "पेशाब करने की बार-बार आवश्यकता (विशेष रूप से रात में), पेशाब के दौरान दर्द/जलन, कमजोर धारा, या मूत्र में रक्त। ये क्रमशः पुरुषों और महिलाओं में प्रोस्टेट या मूत्राशय के कैंसर का संकेत दे सकते हैं।", 
    ['urinary'], 
    Hourglass
  ),
];

// ... (other lists DIET_NUTRITION_LIST, CANCER_FACTS, CANCER_MYTHS, INVESTIGATIONS_LIST, TREATMENTS_LIST, PREVENTION_LIST, SCREENING_GUIDELINES_LIST, CANCER_CATEGORIES, SURVIVORSHIP_LIST remain unchanged)
export const DIET_NUTRITION_LIST: MedicalItem[] = [
  { id: "d1", name: { en: "Hydration", hi: "हाइड्रेशन" }, sections: [{ title: { en: "Why", hi: "क्यों" }, content: { en: "Flushes toxins.", hi: "विषाक्त पदार्थों को बाहर निकालता है।" } }], summary: { en: "Drink water.", hi: "पानी पिएं।" }, reference: 'ACS', icon: GlassWater, impact: "high", startToday: { en: "Carry a bottle.", hi: "बोतल साथ रखें।" } },
  { id: "d2", name: { en: "Protein", hi: "प्रोटीन" }, sections: [{ title: { en: "Healing", hi: "उपचार" }, content: { en: "Repairs tissues.", hi: "ऊतकों की मरम्मत करता है।" } }], summary: { en: "Beans/Lean meat.", hi: "बीन्स/लीन मीट।" }, reference: 'NCI', icon: Fish, impact: "high", startToday: { en: "Eat lentils.", hi: "दाल खाएं।" } },
  { id: "d3", name: { en: "Fiber", hi: "फाइबर" }, sections: [{ title: { en: "Digestion", hi: "पाचन" }, content: { en: "Aids bowels.", hi: "आंतों की सहायता करता है।" } }], summary: { en: "Whole grains.", hi: "साबुत अनाज।" }, reference: 'AICR', icon: Wheat, impact: "significant", startToday: { en: "Brown rice.", hi: "ब्राउन राइस।" } },
  { id: "d4", name: { en: "Antioxidants", hi: "एंटीऑक्सीडेंट" }, sections: [{ title: { en: "Protection", hi: "सुरक्षा" }, content: { en: "Protects cells.", hi: "कोशिकाओं की रक्षा करता है।" } }], summary: { en: "Colorful fruit.", hi: "रंगीन फल।" }, reference: 'Healthline', icon: Apple, impact: "significant", startToday: { en: "Eat berries.", hi: "जामुन खाएं।" } },
  { id: "d5", name: { en: "Small Meals", hi: "छोटा भोजन" }, sections: [{ title: { en: "Energy", hi: "ऊर्जा" }, content: { en: "Fights nausea.", hi: "मतली से लड़ता है।" } }], summary: { en: "Eat often.", hi: "अक्सर खाएं।" }, reference: 'Mayo', icon: Clock, impact: "supporting", startToday: { en: "Snack often.", hi: "अक्सर नाश्ता करें।" } },
  { id: "d6", name: { en: "Ginger", hi: "अदरक" }, sections: [{ title: { en: "Nausea", hi: "मतली" }, content: { en: "Soothes stomach.", hi: "पेट को शांत करता है।" } }], summary: { en: "Ginger tea.", hi: "अदरक की चाय।" }, reference: 'Cancer.net', icon: Leaf, impact: "supporting", startToday: { en: "Buy ginger.", hi: "अदरक खरीदें।" } },
  { id: "d7", name: { en: "Limit Sugar", hi: "चीनी कम करें" }, sections: [{ title: { en: "Weight", hi: "वजन" }, content: { en: "Reduces inflammation.", hi: "सूजन कम करता है।" } }], summary: { en: "Avoid soda.", hi: "सोडा से बचें।" }, reference: 'WHO', icon: Cookie, impact: "significant", startToday: { en: "Water vs Soda.", hi: "सोडा की जगह पानी।" } },
  { id: "d8", name: { en: "Cruciferous", hi: "क्रुसिफेरस" }, sections: [{ title: { en: "Compounds", hi: "यौगिक" }, content: { en: "Cancer fighters.", hi: "कैंसर सेनानी।" } }], summary: { en: "Broccoli.", hi: "ब्रोकोली।" }, reference: 'NCI', icon: Carrot, impact: "high", startToday: { en: "Buy broccoli.", hi: "ब्रोकोली खरीदें।" } },
  { id: "d9", name: { en: "Healthy Fats", hi: "स्वस्थ वसा" }, sections: [{ title: { en: "Brain", hi: "मस्तिष्क" }, content: { en: "Cell function.", hi: "कोशिका कार्य।" } }], summary: { en: "Olive oil.", hi: "जैतून का तेल।" }, reference: 'AHA', icon: Nut, impact: "significant", startToday: { en: "Eat nuts.", hi: "नट्स खाएं।" } },
  { id: "d10", name: { en: "Food Safety", hi: "खाद्य सुरक्षा" }, sections: [{ title: { en: "Hygiene", hi: "स्वच्छता" }, content: { en: "Avoid infection.", hi: "संक्रमण से बचें।" } }], summary: { en: "Wash well.", hi: "अच्छी तरह धोएं।" }, reference: 'FDA', icon: ShieldCheck, impact: "high", startToday: { en: "Wash hands.", hi: "हाथ धोएं।" } },
  { id: "d11", name: { en: "Turmeric", hi: "हल्दी" }, sections: [{ title: { en: "Spice", hi: "मसाला" }, content: { en: "Anti-inflammatory.", hi: "सूजनरोधी।" } }], summary: { en: "Add to curry.", hi: "करी में डालें।" }, reference: 'PubMed', icon: Flame, impact: "significant", startToday: { en: "Use turmeric.", hi: "हल्दी का प्रयोग करें।" } },
  { id: "d12", name: { en: "Green Tea", hi: "ग्रीन टी" }, sections: [{ title: { en: "Drink", hi: "पेय" }, content: { en: "Polyphenols.", hi: "पॉलीफेनोल्स।" } }], summary: { en: "Sip tea.", hi: "चाय की चुस्की लें।" }, reference: 'NCI', icon: Coffee, impact: "significant", startToday: { en: "Brew tea.", hi: "चाय बनाएं।" } },
  { id: "d13", name: { en: "Tomatoes", hi: "टमाटर" }, sections: [{ title: { en: "Lycopene", hi: "लाइकोपीन" }, content: { en: "Prostate health.", hi: "प्रोस्टेट स्वास्थ्य।" } }], summary: { en: "Cooked tomatoes.", hi: "पके हुए टमाटर।" }, reference: 'AICR', icon: Apple, impact: "significant", startToday: { en: "Make sauce.", hi: "सॉस बनाएं।" } },
  { id: "d14", name: { en: "Garlic", hi: "लहसुन" }, sections: [{ title: { en: "Immunity", hi: "प्रतिरक्षा" }, content: { en: "Boosts immune system.", hi: "प्रतिरक्षा प्रणाली को बढ़ाता है।" } }], summary: { en: "Crushed garlic.", hi: "कुचला हुआ लहसुन।" }, reference: 'NCI', icon: Leaf, impact: "significant", startToday: { en: "Add to food.", hi: "भोजन में डालें।" } },
  { id: "d15", name: { en: "Berries", hi: "जामुन" }, sections: [{ title: { en: "Vitamins", hi: "विटामिन" }, content: { en: "Cell protection.", hi: "कोशिका सुरक्षा।" } }], summary: { en: "Snack on berries.", hi: "जामुन का नाश्ता।" }, reference: 'Healthline', icon: Apple, impact: "high", startToday: { en: "Buy berries.", hi: "जामुन खरीदें।" } },
  { id: "d16", name: { en: "Flaxseeds", hi: "अलसी" }, sections: [{ title: { en: "Omega-3", hi: "ओमेगा-3" }, content: { en: "Healthy oils.", hi: "स्वस्थ तेल।" } }], summary: { en: "Ground seeds.", hi: "पिसे हुए बीज।" }, reference: 'Mayo', icon: Nut, impact: "significant", startToday: { en: "Add to yogurt.", hi: "दही में डालें।" } },
  { id: "d17", name: { en: "Leafy Greens", hi: "हरी पत्तेदार सब्जियां" }, sections: [{ title: { en: "Nutrients", hi: "पोषक तत्व" }, content: { en: "Detox support.", hi: "विषहरण सहायता।" } }], summary: { en: "Spinach/Kale.", hi: "पालक/केल।" }, reference: 'AICR', icon: Leaf, impact: "high", startToday: { en: "Make salad.", hi: "सलाद बनाएं।" } },
  { id: "d18", name: { en: "Walnuts", hi: "अखरोट" }, sections: [{ title: { en: "Brain", hi: "मस्तिष्क" }, content: { en: "Anti-cancer properties.", hi: "कैंसर विरोधी गुण।" } }], summary: { en: "Handful daily.", hi: "मुट्ठी भर रोजाना।" }, reference: 'PubMed', icon: Nut, impact: "significant", startToday: { en: "Eat walnuts.", hi: "अखरोट खाएं।" } },
  { id: "d19", name: { en: "Citrus", hi: "खट्टे फल" }, sections: [{ title: { en: "Vitamin C", hi: "विटामिन सी" }, content: { en: "Immune boost.", hi: "प्रतिरक्षा बढ़ावा।" } }], summary: { en: "Lemons/Oranges.", hi: "नींबू/संतरे।" }, reference: 'Healthline', icon: Citrus, impact: "significant", startToday: { en: "Squeeze lemon.", hi: "नींबू निचोड़ें।" } },
  { id: "d20", name: { en: "Whole Grains", hi: "साबुत अनाज" }, sections: [{ title: { en: "Fiber", hi: "फाइबर" }, content: { en: "Digestive health.", hi: "पाचन स्वास्थ्य।" } }], summary: { en: "Oats/Quinoa.", hi: "ओट्स/क्विनोआ।" }, reference: 'AICR', icon: Wheat, impact: "high", startToday: { en: "Oatmeal breakfast.", hi: "ओट्स का नाश्ता।" } },
];

export const CANCER_FACTS: FactItem[] = [
  { id: 'f1', question: { en: "The Elephant Paradox", hi: "हाथी का विरोधाभास" }, answer: { en: "Despite having 100x more cells than humans, elephants rarely get cancer. They have 20 copies of the p53 'guardian' gene that repairs DNA; humans have only one.", hi: "इंसानों की तुलना में 100 गुना अधिक कोशिकाएं होने के बावजूद, हाथियों को शायद ही कभी कैंसर होता है। उनके पास p53 'संरक्षक' जीन की 20 प्रतियां होती हैं जो डीएनए की मरम्मत करती हैं; इंसानों के पास केवल एक ही है।" }, reference: 'Nature / JAMA', icon: Lightbulb, impact: 'discovery' },
  { id: 'f2', question: { en: "Inheritance Myth", hi: "विरासत का मिथक" }, answer: { en: "Only 5–10% of all cancers are strongly hereditary. The vast majority are caused by genetic mutations that occur during a person's lifetime due to aging and environmental factors.", hi: "सभी कैंसरों में से केवल 5-10% ही दृढ़ता से वंशानुगत होते हैं। अधिकांश आनुवंशिक उत्परिवर्तन के कारण होते हैं जो उम्र बढ़ने और पर्यावरणीय कारकों के कारण किसी व्यक्ति के जीवनकाल के दौरान होते हैं।" }, reference: 'NCI', icon: Dna, impact: 'discovery' },
  { id: 'f3', question: { en: "Plants Don't Spread", hi: "पौधे नहीं फैलाते" }, answer: { en: "Plants can develop tumors (galls), but their rigid cell walls lock cells in place. This prevents the cancer from metastasizing (spreading) to other parts of the plant.", hi: "पौधे ट्यूमर (गॉल) विकसित कर सकते हैं, लेकिन उनकी कठोर कोशिका दीवारें कोशिकाओं को जगह पर लॉक कर देती हैं। यह कैंसर को पौधे के अन्य भागों में मेटास्टेसाइज (फैलने) से रोकता है।" }, reference: 'SciAm', icon: Leaf, impact: 'discovery' },
  { id: 'f4', question: { en: "The Power of Support", hi: "समर्थन की शक्ति" }, answer: { en: "While a 'positive attitude' alone isn't a cure, studies show that strong social support and reduced stress can improve treatment adherence and overall quality of life.", hi: "जबकि केवल 'सकारात्मक दृष्टिकोण' इलाज नहीं है, अध्ययन बताते हैं कि मजबूत सामाजिक समर्थन और कम तनाव उपचार के पालन और जीवन की समग्र गुणवत्ता में सुधार कर सकते हैं।" }, reference: 'APA', icon: Smile, impact: 'hope' },
  { id: 'f5', question: { en: "Lifestyle Legacy", hi: "जीवनशैली की विरासत" }, answer: { en: "More than 40% of diagnosed cancers are linked to modifiable lifestyle factors, including smoking, alcohol consumption, diet, and physical inactivity.", hi: "निदान किए गए 40% से अधिक कैंसर संशोधित जीवन शैली कारकों से जुड़े हैं, जिनमें धूम्रपान, शराब का सेवन, आहार और शारीरिक निष्क्रियता शामिल हैं।" }, reference: 'WHO', icon: Zap, impact: 'prevention' },
  { id: 'f6', question: { en: "Prevention Potential", hi: "रोकथाम क्षमता" }, answer: { en: "Research indicates that up to 50% of cancer deaths could be prevented by applying existing knowledge about prevention, screening, and early detection.", hi: "शोध से संकेत मिलता है कि रोकथाम, स्क्रीनिंग और शीघ्र पता लगाने के बारे में मौजूदा ज्ञान को लागू करके कैंसर से होने वाली 50% मौतों को रोका जा सकता है।" }, reference: 'WHO', icon: ShieldCheck, impact: 'prevention' },
  { id: 'f7', question: { en: "Survival Surge", hi: "उत्तरजीविता में वृद्धि" }, answer: { en: "Survival rates are climbing. For many common cancers, the 5-year survival rate has increased from ~50% in the 1970s to nearly 70% today due to better treatments.", hi: "जीवित रहने की दर बढ़ रही है। कई सामान्य कैंसर के लिए, बेहतर उपचार के कारण 5 साल की जीवित रहने की दर 1970 के दशक में ~50% से बढ़कर आज लगभग 70% हो गई है।" }, reference: 'ACS', icon: TrendingUp, impact: 'hope' },
  { id: 'f8', question: { en: "Childhood Success", hi: "बचपन की सफलता" }, answer: { en: "Although childhood cancer is tragic, it is rare (<1% of cases). Remarkable progress has raised survival rates from 58% in the 1970s to over 84% today.", hi: "यद्यपि बचपन का कैंसर दुखद है, यह दुर्लभ है (<1% मामले)। उल्लेखनीय प्रगति ने जीवित रहने की दर को 1970 के दशक में 58% से बढ़ाकर आज 84% से अधिक कर दिया है।" }, reference: 'StJude', icon: Baby, impact: 'discovery' },
  { id: 'f9', question: { en: "Men Get It Too", hi: "पुरुषों को भी होता है" }, answer: { en: "Breast cancer isn't just for women. Men have breast tissue and can develop it, though it accounts for less than 1% of all breast cancers.", hi: "स्तन कैंसर सिर्फ महिलाओं के लिए नहीं है। पुरुषों में स्तन ऊतक होते हैं और यह विकसित हो सकता है, हालांकि यह सभी स्तन कैंसर का 1% से भी कम है।" }, reference: 'ACS', icon: User, impact: 'discovery' },
  { id: 'f10', question: { en: "Passive Risk", hi: "निष्क्रिय जोखिम" }, answer: { en: "Non-smokers exposed to secondhand smoke at home or work have a 20–30% higher risk of developing lung cancer. Ventilation doesn't fully eliminate this risk.", hi: "घर या काम पर सेकंड हैंड धुएं के संपर्क में आने वाले धूम्रपान न करने वालों को फेफड़ों का कैंसर होने का खतरा 20-30% अधिक होता है। वेंटिलेशन इस जोखिम को पूरी तरह से समाप्त नहीं करता है।" }, reference: 'CDC', icon: Wind, impact: 'prevention' },
  { id: 'f11', question: { en: "Viral Origins", hi: "वायरल मूल" }, answer: { en: "Certain viruses can cause cancer. Specifically, Human Papillomavirus (HPV) is responsible for almost all cervical cancers, making the HPV vaccine a cancer-preventing shot.", hi: "कुछ वायरस कैंसर का कारण बन सकते हैं। विशेष रूप से, ह्यूमन पेपिलोमावायरस (HPV) लगभग सभी सर्वाइकल कैंसर के लिए जिम्मेदार है, जिससे HPV का टीका कैंसर रोकने वाला इंजेक्शन बन जाता है।" }, reference: 'WHO', icon: Shield, impact: 'prevention' },
  { id: 'f12', question: { en: "Weight Matters", hi: "वजन मायने रखता है" }, answer: { en: "Adipose (fat) tissue is active; it produces excess estrogen and inflammation proteins. Obesity is now linked to an increased risk of 13 different types of cancer.", hi: "वसा (फैट) ऊतक सक्रिय होता है; यह अतिरिक्त एस्ट्रोजन और सूजन प्रोटीन पैदा करता है। मोटापा अब 13 विभिन्न प्रकार के कैंसर के बढ़ते जोखिम से जुड़ा है।" }, reference: 'NCI', icon: Scale, impact: 'prevention' },
  { id: 'f13', question: { en: "The Age Factor", hi: "उम्र का कारक" }, answer: { en: "Age is the single biggest risk factor. As we age, there is more time for genetic mutations to accumulate in our cells, increasing the likelihood of cancer.", hi: "उम्र सबसे बड़ा जोखिम कारक है। जैसे-जैसे हमारी उम्र बढ़ती है, हमारी कोशिकाओं में आनुवंशिक उत्परिवर्तन जमा होने के लिए अधिक समय होता है, जिससे कैंसर की संभावना बढ़ जाती है।" }, reference: 'NCI', icon: Clock, impact: 'discovery' },
  { id: 'f14', question: { en: "Screening Saves", hi: "स्क्रीनिंग बचाती है" }, answer: { en: "Screening doesn't just find cancer early; it can prevent it. Removing polyps during a colonoscopy or treating pre-cancerous cervical cells stops cancer before it starts.", hi: "स्क्रीनिंग न केवल कैंसर का जल्दी पता लगाती है; यह इसे रोक भी सकती है। कोलोनोस्कोपी के दौरान पॉलीप्स को हटाना या कैंसर पूर्व सर्वाइकल कोशिकाओं का इलाज करना कैंसर को शुरू होने से पहले ही रोक देता है।" }, reference: 'ACS', icon: Scan, impact: 'hope' },
  { id: 'f15', question: { en: "Evolving Resistance", hi: "विकसित प्रतिरोध" }, answer: { en: "Cancer cells are 'smart'—they evolve. They can develop resistance to drugs over time, which is why doctors often use combination therapies to attack from multiple angles.", hi: "कैंसर कोशिकाएं 'स्मार्ट' होती हैं - वे विकसित होती हैं। वे समय के साथ दवाओं के प्रति प्रतिरोध विकसित कर सकती हैं, यही कारण है कि डॉक्टर अक्सर कई कोणों से हमला करने के लिए संयोजन उपचार का उपयोग करते हैं।" }, reference: 'ASCO', icon: FlaskConical, impact: 'hope' },
  { id: 'f16', question: { en: "Palliative Is Life", hi: "उपशामक जीवन है" }, answer: { en: "Palliative care is not just for end-of-life. It focuses on providing relief from symptoms and stress at *any* stage of diagnosis, often improving survival outcomes.", hi: "उपशामक देखभाल केवल जीवन के अंत के लिए नहीं है। यह निदान के *किसी भी* चरण में लक्षणों और तनाव से राहत प्रदान करने पर केंद्रित है, जिससे अक्सर जीवित रहने के परिणामों में सुधार होता है।" }, reference: 'WHO', icon: Heart, impact: 'hope' },
  { id: 'f17', question: { en: "Hair Retention", hi: "बालों का बचना" }, answer: { en: "Not all chemotherapy causes hair loss. Many modern targeted therapies and immunotherapies work differently, often sparing hair follicles completely.", hi: "सभी कीमोथेरेपी से बाल नहीं झड़ते। कई आधुनिक लक्षित उपचार और इम्यूनोथेरेपी अलग तरह से काम करते हैं, जो अक्सर बालों के रोम को पूरी तरह से छोड़ देते हैं।" }, reference: 'Mayo', icon: Scissors, impact: 'discovery' },
  { id: 'f18', question: { en: "Ancient Evidence", hi: "प्राचीन प्रमाण" }, answer: { en: "Cancer is not a modern plague. Evidence of bone cancer has been found in human ancestors dating back 1.7 million years and in ancient Egyptian mummies.", hi: "कैंसर कोई आधुनिक प्लेग नहीं है। हड्डी के कैंसर के प्रमाण 1.7 मिलियन वर्ष पूर्व के मानव पूर्वजों और प्राचीन मिस्र की ममियों में पाए गए हैं।" }, reference: 'History', icon: Hourglass, impact: 'discovery' },
  { id: 'f19', question: { en: "Sleep & Immunity", hi: "नींद और प्रतिरक्षा" }, answer: { en: "Chronic poor sleep disrupts the body's circadian rhythm and immune system. Night shift work has even been classified by the WHO as a probable carcinogen.", hi: "पुरानी खराब नींद शरीर की सर्कैडियन लय और प्रतिरक्षा प्रणाली को बाधित करती है। नाइट शिफ्ट के काम को WHO द्वारा संभावित कार्सिनोजेन के रूप में भी वर्गीकृत किया गया है।" }, reference: 'SleepFdn', icon: Moon, impact: 'prevention' },
  { id: 'f20', question: { en: "Global Challenge", hi: "वैश्विक चुनौती" }, answer: { en: "Cancer is a leading cause of death worldwide, accounting for nearly 10 million deaths annually. However, global initiatives are improving access to care and prevention.", hi: "कैंसर दुनिया भर में मौत का एक प्रमुख कारण है, जिससे सालाना लगभग 10 मिलियन मौतें होती हैं। हालांकि, वैश्विक पहल देखभाल और रोकथाम तक पहुंच में सुधार कर रही हैं।" }, reference: 'WHO', icon: Globe, impact: 'discovery' },
];

const createMyth = (
  id: string,
  mythEn: string,
  mythHi: string,
  truthEn: string,
  truthHi: string,
  harmfulness: 'low' | 'medium' | 'high',
  icon: React.ElementType,
  reference: string = "National Cancer Institute"
): FactItem => ({
  id,
  question: { en: mythEn, hi: mythHi },
  answer: { en: truthEn, hi: truthHi },
  harmfulness,
  icon,
  reference
});

export const CANCER_MYTHS: FactItem[] = [
  createMyth('m1', 
    "Cancer is a death sentence.", "कैंसर मौत की सजा है।",
    "Many cancers are treatable and curable, especially if found early. Survival rates have improved dramatically due to advances in screening and treatment.", "कई कैंसर उपचार योग्य और ठीक होने योग्य हैं, खासकर अगर जल्दी पता चल जाए। स्क्रीनिंग और उपचार में प्रगति के कारण जीवित रहने की दर में नाटकीय रूप से सुधार हुआ है।",
    'high', Skull
  ),
  createMyth('m2', 
    "Sugar causes cancer to grow faster.", "चीनी कैंसर को तेजी से बढ़ाती है।",
    "All cells, including cancer cells, use glucose for energy. However, eating sugar doesn't directly speed up cancer growth, though obesity from excess sugar is a risk factor.", "कैंसर कोशिकाओं सहित सभी कोशिकाएं ऊर्जा के लिए ग्लूकोज का उपयोग करती हैं। हालांकि, चीनी खाने से कैंसर का विकास सीधे तौर पर नहीं बढ़ता है, हालांकि अतिरिक्त चीनी से मोटापा एक जोखिम कारक है।",
    'medium', Cookie
  ),
  createMyth('m3', 
    "Artificial sweeteners cause cancer.", "कृत्रिम मिठास कैंसर का कारण बनती है।",
    "Studies on approved sweeteners (like aspartame, saccharin) show no clear evidence of causing cancer in humans when consumed in safe amounts.", "स्वीकृत मिठास (जैसे एспаर्टेम, सैकरिन) पर किए गए अध्ययनों से सुरक्षित मात्रा में सेवन करने पर मनुष्यों में कैंसर होने का कोई स्पष्ट प्रमाण नहीं मिलता है।",
    'medium', FlaskConical
  ),
  createMyth('m4', 
    "Cancer is contagious.", "कैंसर संक्रामक है।",
    "Cancer itself is not contagious. You cannot catch it like a cold. However, certain cancer-causing viruses (like HPV or Hepatitis) can be spread.", "कैंसर अपने आप में संक्रामक नहीं है। आप इसे सर्दी की तरह नहीं पकड़ सकते। हालांकि, कुछ कैंसर पैदा करने वाले वायरस (जैसे एचपीवी या हेपेटाइटिस) फैल सकते हैं।",
    'medium', ShieldX
  ),
  createMyth('m5', 
    "Cell phones cause cancer.", "सेल फोन से कैंसर होता है।",
    "Cell phones emit low-frequency energy that does not damage DNA. Current research has found no consistent link between phone use and cancer.", "सेल फोन कम आवृत्ति वाली ऊर्जा उत्सर्जित करते हैं जो डीएनए को नुकसान नहीं पहुंचाती है। वर्तमान शोध में फोन के उपयोग और कैंसर के बीच कोई सुसंगत लिंक नहीं मिला है।",
    'low', Phone
  ),
  createMyth('m6', 
    "Power lines cause cancer.", "बिजली लाइनों से कैंसर होता है।",
    "High-voltage power lines emit extremely low-frequency electromagnetic energy. Decades of research have shown no proven connection to cancer risk.", "हाई-वोल्टेज पावर लाइनें बेहद कम आवृत्ति वाली विद्युत चुम्बकीय ऊर्जा का उत्सर्जन करती हैं। दशकों के शोध ने कैंसर के जोखिम से कोई साबित संबंध नहीं दिखाया है।",
    'low', Zap
  ),
  createMyth('m7', 
    "Antiperspirants cause breast cancer.", "एंटिपर्सपिरेंट्स से स्तन कैंसर होता है।",
    "There is no strong scientific evidence linking antiperspirants or deodorants to breast cancer. The chemicals used do not penetrate the skin deep enough to cause cancer.", "एंटिपर्सपिरेंट्स या डिओडोरेंट्स को स्तन कैंसर से जोड़ने वाला कोई मजबूत वैज्ञानिक प्रमाण नहीं है। उपयोग किए जाने वाले रसायन कैंसर पैदा करने के लिए त्वचा में पर्याप्त गहराई तक प्रवेश नहीं करते हैं।",
    'low', SprayCan
  ),
  createMyth('m8', 
    "Hair dye causes cancer.", "हेयर डाई से कैंसर होता है।",
    "Most modern hair dyes are safe. While some older studies raised concerns, current evidence does not strongly link personal hair dye use to a significant cancer risk.", "अधिकांश आधुनिक हेयर डाई सुरक्षित हैं। जबकि कुछ पुराने अध्ययनों ने चिंता जताई थी, वर्तमान प्रमाण व्यक्तिगत हेयर डाई के उपयोग को महत्वपूर्ण कैंसर जोखिम से दृढ़ता से नहीं जोड़ते हैं।",
    'low', Palette
  ),
  createMyth('m9', 
    "Herbal medicines can cure cancer.", "हर्बल दवाएं कैंसर को ठीक कर सकती हैं।",
    "While some herbs may help manage side effects, there is no herbal medicine proved to cure cancer. Relying solely on them can delay life-saving medical treatment.", "जबकि कुछ जड़ी-बूटियाँ दुष्प्रभावों को प्रबंधित करने में मदद कर सकती हैं, कोई भी हर्बल दवा कैंसर को ठीक करने के लिए साबित नहीं हुई है। पूरी तरह से उन पर निर्भर रहने से जीवन रक्षक चिकित्सा उपचार में देरी हो सकती है।",
    'high', Leaf
  ),
  createMyth('m10', 
    "If you have a family history, you will get cancer.", "यदि आपका पारिवारिक इतिहास है, तो आपको कैंसर होगा।",
    "Only 5-10% of cancers are inherited. Having a family history increases risk, but it does not guarantee you will get the disease.", "केवल 5-10% कैंसर विरासत में मिलते हैं। पारिवारिक इतिहास होने से जोखिम बढ़ता है, लेकिन यह गारंटी नहीं देता है कि आपको बीमारी होगी।",
    'medium', Users
  ),
  createMyth('m11', 
    "If no one in my family has cancer, I'm safe.", "अगर मेरे परिवार में किसी को कैंसर नहीं है, तो मैं सुरक्षित हूं।",
    "Most cancers are caused by gene mutations that happen during a person's lifetime due to aging, environment, and lifestyle, not inheritance.", "अधिकांश कैंसर जीन उत्परिवर्तन के कारण होते हैं जो किसी व्यक्ति के जीवनकाल के दौरान उम्र बढ़ने, पर्यावरण और जीवन शैली के कारण होते हैं, न कि विरासत के कारण।",
    'high', Shield
  ),
  createMyth('m12', 
    "Surgery causes cancer to spread.", "सर्जरी से कैंसर फैलता है।",
    "Surgeons use strict protocols to prevent spreading. While extremely rare, modern techniques minimize this risk significantly.", "सर्जन फैलने से रोकने के लिए सख्त प्रोटोकॉल का उपयोग करते हैं। हालांकि अत्यंत दुर्लभ, आधुनिक तकनीकें इस जोखिम को काफी कम करती हैं।",
    'high', Scissors
  ),
  createMyth('m13', 
    "Sharks don't get cancer.", "शार्क को कैंसर नहीं होता है।",
    "Sharks do get cancer. This myth led to the unnecessary killing of sharks for cartilage supplements, which do not cure cancer.", "शार्क को कैंसर होता है। इस मिथक के कारण कार्टिलेज सप्लीमेंट्स के लिए शार्क की अनावश्यक हत्या हुई, जो कैंसर का इलाज नहीं करते हैं।",
    'low', Fish
  ),
  createMyth('m14', 
    "Cancer treatment kills more than the disease.", "कैंसर का इलाज बीमारी से ज्यादा मारता है।",
    "Treatments like chemo and radiation are tough but effective. They target cancer cells to save lives, and supportive care manages side effects better than ever.", "कीमो और विकिरण जैसे उपचार कठिन लेकिन प्रभावी हैं। वे जीवन बचाने के लिए कैंसर कोशिकाओं को लक्षित करते हैं, और सहायक देखभाल पहले से कहीं बेहतर दुष्प्रभावों का प्रबंधन करती है।",
    'high', Pill
  ),
  createMyth('m15', 
    "Superfoods prevent cancer.", "सुपरफूड्स कैंसर को रोकते हैं।",
    "No single food can prevent cancer. A balanced diet rich in vegetables, fruits, and whole grains is the best strategy for risk reduction.", "कोई भी एक भोजन कैंसर को नहीं रोक सकता है। सब्जियों, फलों और साबुत अनाज से भरपूर संतुलित आहार जोखिम कम करने के लिए सबसे अच्छी रणनीति है।",
    'medium', Apple
  ),
  createMyth('m16', 
    "Microwave ovens cause cancer.", "माइक्रोवेव ओवन से कैंसर होता है।",
    "Microwaves use radiation to heat food, but it does not make food radioactive or damage DNA. They are safe when used according to instructions.", "माइक्रोवेव भोजन को गर्म करने के लिए विकिरण का उपयोग करते हैं, लेकिन यह भोजन को रेडियोधर्मी नहीं बनाता है या डीएनए को नुकसान नहीं पहुंचाता है। निर्देशों के अनुसार उपयोग किए जाने पर वे सुरक्षित हैं।",
    'low', Radio
  ),
  createMyth('m17', 
    "Cancer is a modern, man-made disease.", "कैंसर एक आधुनिक, मानव निर्मित बीमारी है।",
    "Cancer has existed throughout history. It was found in ancient Egyptian mummies and described by ancient Greek physicians.", "कैंसर पूरे इतिहास में अस्तित्व में रहा है। यह प्राचीन मिस्र की ममियों में पाया गया था और प्राचीन यूनानी चिकित्सकों द्वारा वर्णित किया गया था।",
    'low', Hourglass
  ),
  createMyth('m18', 
    "A biopsy causes cancer to spread.", "बायोप्सी से कैंसर फैलता है।",
    "The chance of a needle biopsy spreading cancer is extremely low. The benefits of an accurate diagnosis far outweigh the minimal risks.", "सुई बायोप्सी से कैंसर फैलने की संभावना बहुत कम है। सटीक निदान के लाभ न्यूनतम जोखिमों से कहीं अधिक हैं।",
    'medium', TestTube2
  ),
  createMyth('m19', 
    "A positive attitude cures cancer.", "सकारात्मक दृष्टिकोण कैंसर को ठीक करता है।",
    "While a positive attitude improves quality of life, there is no scientific proof that it cures cancer or shrinks tumors on its own.", "जबकि एक सकारात्मक दृष्टिकोण जीवन की गुणवत्ता में सुधार करता है, इसका कोई वैज्ञानिक प्रमाण नहीं है कि यह अपने आप कैंसर को ठीक करता है या ट्यूमर को छोटा करता है।",
    'medium', Smile
  ),
  createMyth('m20', 
    "Pharmaceutical companies are hiding a cure.", "फार्मास्युटिकल कंपनियां इलाज छुपा रही हैं।",
    "Cancer is not one disease but hundreds. Finding a single 'cure' is unlikely. Researchers are making steady progress with many new effective treatments.", "कैंसर एक बीमारी नहीं बल्कि सैकड़ों है। एक एकल 'इलाज' खोजना असंभव है। शोधकर्ता कई नए प्रभावी उपचारों के साथ लगातार प्रगति कर रहे हैं।",
    'high', LockKeyhole
  ),
];

// ... rest of the file (Investigations, Treatments, Prevention, Screening, SurvivorShip) remains unchanged
const createInvestigation = (
  id: string, 
  nameEn: string, 
  nameHi: string, 
  whatEn: string, 
  whatHi: string, 
  whyEn: string, 
  whyHi: string, 
  howEn: string, 
  howHi: string, 
  reassuranceEn: string, 
  reassuranceHi: string, 
  icon: React.ElementType
): InvestigationItem => ({
    id, 
    name: { en: nameEn, hi: nameHi }, 
    description: { 
      what: { en: whatEn, hi: whatHi }, 
      why: { en: whyEn, hi: whyHi }, 
      how: { en: howEn, hi: howHi }, 
      reassurance: { en: reassuranceEn, hi: reassuranceHi } 
    }, 
    icon
});

export const INVESTIGATIONS_LIST: InvestigationItem[] = [
  createInvestigation("inv1", "Biopsy", "बायोप्सी", 
    "A procedure to remove a small piece of tissue or a sample of cells from your body for laboratory analysis.", "प्रयोगशाला विश्लेषण के लिए आपके शरीर से ऊतक का एक छोटा टुकड़ा या कोशिकाओं का नमूना निकालने की एक प्रक्रिया।", 
    "It is the only definitive way to confirm cancer. It helps doctors determine the type, stage, and genetics of the disease.", "कैंसर की पुष्टि करने का यह एकमात्र निश्चित तरीका है। यह डॉक्टरों को बीमारी के प्रकार, चरण और आनुवंशिकी निर्धारित करने में मदद करता है।", 
    "You'll receive local anesthesia, so you should only feel pressure or a pinch, not pain.", "आपको स्थानीय एनेस्थीसिया दिया जाएगा, इसलिए आपको केवल दबाव या चुभन महसूस होनी चाहिए, दर्द नहीं।", 
    "Biopsy is a routine, safe procedure that provides the crucial roadmap for your personalized treatment.", "बायोप्सी एक नियमित, सुरक्षित प्रक्रिया है जो आपके व्यक्तिगत उपचार के लिए महत्वपूर्ण रोडमैप प्रदान करती है।", 
    TestTube2),
  createInvestigation("inv2", "PET Scan", "पीईटी स्कैन", 
    "An imaging test that uses a safe, radioactive drug (tracer) to show how your tissues and organs are functioning.", "एक इमेजिंग परीक्षण जो यह दिखाने के लिए एक सुरक्षित, रेडियोधर्मी दवा (ट्रेसर) का उपयोग करता है कि आपके ऊतक और अंग कैसे काम कर रहे हैं।", 
    "To detect cancer spread (metastasis), check if treatment is working, or find a recurrence.", "कैंसर के प्रसार (मेटास्टेसिस) का पता लगाने, यह जांचने के लिए कि उपचार काम कर रहा है या नहीं, या पुनरावृत्ति खोजने के लिए।", 
    "You lie still on a table that slides into a tunnel. It's painless, quiet, and typically takes about 30 minutes.", "आप एक मेज पर स्थिर लेटते हैं जो एक सुरंग में स्लाइड करती है। यह दर्द रहित, शांत है, और आमतौर पर लगभग 30 मिनट लगते हैं।", 
    "PET scans are incredibly precise, helping us catch active cells early and adjust your plan for the best outcome.", "पीईटी स्कैन अविश्वसनीय रूप से सटीक होते हैं, जो हमें सक्रिय कोशिकाओं को जल्दी पकड़ने और सर्वोत्तम परिणाम के लिए आपकी योजना को समायोजित करने में मदद करते हैं।", 
    Scan),
  createInvestigation("inv3", "MRI", "एमआरआई", 
    "Magnetic Resonance Imaging uses powerful magnets and radio waves to create detailed images of soft tissues.", "मैग्नेटिक रेजोनेंस इमेजिंग नरम ऊतकों की विस्तृत छवियां बनाने के लिए शक्तिशाली मैग्नेट और रेडियो तरंगों का उपयोग करती है।", 
    "It helps visualize tumors in the brain, spinal cord, breast, and other soft tissues with high clarity.", "यह मस्तिष्क, रीढ़ की हड्डी, स्तन और अन्य नरम ऊतकों में ट्यूमर को उच्च स्पष्टता के साथ देखने में मदद करता है।", 
    "The machine can be loud (thumping sounds), but you'll get earplugs. It is completely painless and radiation-free.", "मशीन तेज़ (थपथपाने वाली आवाज़) हो सकती है, लेकिन आपको इयरप्लग मिलेंगे। यह पूरी तरह से दर्द रहित और विकिरण मुक्त है।", 
    "MRI provides the clearest picture of soft tissues without using any radiation, ensuring safety alongside accuracy.", "एमआरआई किसी भी विकिरण का उपयोग किए बिना नरम ऊतकों की सबसे स्पष्ट तस्वीर प्रदान करता है, सटीकता के साथ सुरक्षा सुनिश्चित करता है।", 
    Magnet),
  createInvestigation("inv4", "CT Scan", "सीटी स्कैन", 
    "Computed Tomography uses X-rays from different angles to create cross-sectional images (slices) of bones and soft tissues.", "क Computed Tomography हड्डियों और नरम ऊतकों की क्रॉस-अनुभागीय छवियां (स्लाइस) बनाने के लिए विभिन्न कोणों से एक्स-रे का उपयोग करता है।", 
    "To pinpoint the location, size, and shape of a tumor, and to guide procedures like biopsies or radiation therapy.", "ट्यूमर के स्थान, आकार और रूप को इंगित करने और बायोप्सी या विकिरण चिकित्सा जैसी प्रक्रियाओं का मार्गदर्शन करने के लिए।", 
    "It's a quick, non-invasive scan. You just lie on a table for a few minutes while the scanner rotates around you.", "यह एक त्वरित, गैर-आक्रामक स्कैन है। आप बस कुछ मिनटों के लिए मेज पर लेटते हैं जबकि स्कैनर आपके चारों ओर घूमता है।", 
    "CT scans are fast and effective, giving us immediate, detailed insights to make informed decisions quickly.", "सीटी स्कैन तेज़ और प्रभावी होते हैं, जो हमें जल्दी से सूचित निर्णय लेने के लिए तत्काल, विस्तृत जानकारी देते हैं।", 
    Layers),
  createInvestigation("inv5", "Blood Tests", "रक्त परीक्षण", 
    "Analysis of blood samples to check cell counts, organ function, and tumor markers.", "कोशिका गणना, अंग समारोह और ट्यूमर मार्करों की जांच के लिए रक्त के नमूनों का विश्लेषण।", 
    "To detect signs of leukemia, assess overall health, and monitor how well organs are coping with treatment.", "ल्यूकेमिया के संकेतों का पता लगाने, समग्र स्वास्थ्य का आकलन करने और निगरानी करने के लिए कि अंग उपचार के साथ कितनी अच्छी तरह मुकाबला कर रहे हैं।", 
    "A quick needle prick. Brief discomfort, similar to an ant bite, lasting only a second.", "एक त्वरित सुई चुभन। संक्षिप्त असुविधा, चींटी के काटने के समान, केवल एक सेकंड तक रहती है।", 
    "Routine blood tests are our daily compass, ensuring your body is strong and ready for the next step of healing.", "नियमित रक्त परीक्षण हमारा दैनिक कम्पास है, यह सुनिश्चित करता है कि आपका शरीर मजबूत है और उपचार के अगले चरण के लिए तैयार है।", 
    Droplet),
  createInvestigation("inv6", "Mammogram", "मैमोग्राम", 
    "A specialized low-dose X-ray of the breast used for screening and diagnosis.", "स्क्रीनिंग और निदान के लिए उपयोग किया जाने वाला स्तन का एक विशेष कम खुराक वाला एक्स-रे।", 
    "To detect breast cancer early, often before lumps can be felt. It shows micro-calcifications or masses.", "स्तन कैंसर का जल्दी पता लगाने के लिए, अक्सर गांठ महसूस होने से पहले। यह माइक्रो-कैल्सीफिकेशन या द्रव्यमान दिखाता है।", 
    "The breast is compressed firmly between two plates for a few seconds. It may be uncomfortable but is very brief.", "स्तन को कुछ सेकंड के लिए दो प्लेटों के बीच मजबूती से संकुचित किया जाता है। यह असहज हो सकता है लेकिन बहुत संक्षिप्त है।", 
    "This brief moment of discomfort is a powerful tool that saves thousands of lives by catching issues early.", "असुविधा का यह संक्षिप्त क्षण एक शक्तिशाली उपकरण है जो समस्याओं को जल्दी पकड़कर हजारों लोगों की जान बचाता है।", 
    User),
  createInvestigation("inv7", "Pap Smear", "पैप स्मीयर", 
    "A screening procedure for cervical cancer where cells are gently collected from the cervix.", "सर्वाइकल कैंसर के लिए एक स्क्रीनिंग प्रक्रिया जहां गर्भाशय ग्रीवा से कोशिकाओं को धीरे से एकत्र किया जाता है।", 
    "To find precancerous changes in cervical cells so they can be treated before they become cancer.", "ग्रीवा कोशिकाओं में कैंसर पूर्व परिवर्तनों को खोजने के लिए ताकि कैंसर बनने से पहले उनका इलाज किया जा सके।", 
    "Similar to a pelvic exam. You may feel slight pressure or mild cramping, but it's quick.", "पेल्विक परीक्षा के समान। आप हल्का दबाव या हल्की ऐंठन महसूस कर सकते हैं, लेकिन यह जल्दी होता है।", 
    "Regular Pap smears have drastically reduced cervical cancer rates. It's a quick check for lifelong peace of mind.", "नियमित पैप स्मीयरों ने सर्वाइकल कैंसर की दरों को काफी कम कर दिया है। यह आजीवन मानसिक शांति के लिए एक त्वरित जांच है।", 
    Microscope),
  createInvestigation("inv8", "Colonoscopy", "कोलोनोस्कोपी", 
    "An exam of the colon using a flexible tube with a camera (colonoscope) inserted through the rectum.", "मलाशय के माध्यम से डाली गई कैमरा (कोलोनोस्कोप) के साथ एक लचीली ट्यूब का उपयोग करके कोलन की एक परीक्षा।", 
    "To find and remove polyps (small growths) before they turn into colorectal cancer.", "कोलोरेक्टल कैंसर में बदलने से पहले पॉलीप्स (छोटी वृद्धि) को खोजने और हटाने के लिए।", 
    "You are usually sedated and asleep. You won't feel pain, just some bloating or gas afterwards.", "आप आमतौर पर बेहोश और सोए हुए होते हैं। आप दर्द महसूस नहीं करेंगे, बस बाद में कुछ सूजन या गैस महसूस करेंगे।", 
    "You sleep through the procedure, and it can actually prevent cancer by removing suspicious growths on the spot.", "आप प्रक्रिया के दौरान सोते हैं, और यह वास्तव में मौके पर ही संदिग्ध वृद्धि को हटाकर कैंसर को रोक सकता है।", 
    Activity),
  createInvestigation("inv9", "Endoscopy", "एंडोस्कोपी", 
    "A procedure using a thin, lighted tube (endoscope) to look inside the digestive tract or other hollow organs.", "पाचन तंत्र या अन्य खोखले अंगों के अंदर देखने के लिए एक पतली, रोशनी वाली ट्यूब (एंडोस्कोप) का उपयोग करने वाली एक प्रक्रिया।", 
    "To investigate swallowing difficulties, stomach pain, or ulcers, and to biopsy suspicious areas.", "निगलने में कठिनाई, पेट दर्द या अल्सर की जांच करने और संदिग्ध क्षेत्रों की बायोप्सी करने के लिए।", 
    "Your throat is numbed with spray, and you may be sedated. It feels like swallowing a large pill.", "आपका गला स्प्रे से सुन्न हो जाता है, और आपको बेहोश किया जा सकता है। यह एक बड़ी गोली निगलने जैसा लगता है।", 
    "It gives us a direct look inside without surgery, allowing for accurate diagnosis and immediate tissue sampling.", "यह हमें बिना किसी बाहरी चीरे के अंदर देखने की अनुमति देता है, जिससे सटीक निदान और तत्काल ऊतक नमूनाकरण की अनुमति मिलती है।", 
    Camera),
  createInvestigation("inv10", "Ultrasound", "अल्ट्रासाउंड", 
    "Imaging that uses high-frequency sound waves to produce pictures of the inside of the body.", "इमेजिंग जो शरीर के अंदर की तस्वीरें बनाने के लिए उच्च आवृत्ति वाली ध्वनि तरंगों का उपयोग करती है।", 
    "To differentiate between cysts (fluid-filled) and solid tumors, often used for abdomen, pelvis, and neck.", "सिस्ट (द्रव से भरे) और ठोस ट्यूमर के बीच अंतर करने के लिए, अक्सर पेट, श्रोणि और गर्दन के लिए उपयोग किया जाता है।", 
    "Cool gel is applied to the skin, and a wand is moved over it. It is completely painless and safe.", "त्वचा पर ठंडा जेल लगाया जाता है, और उस पर एक छड़ी घुमाई जाती है। यह पूरी तरह से दर्द रहित और सुरक्षित है।", 
    "Ultrasound is safe, simple, and uses no radiation, making it perfect for initial checks and monitoring.", "अल्ट्रासाउंड सुरक्षित, सरल है और इसमें किसी विकिरण का उपयोग नहीं किया जाता है, जो इसे प्रारंभिक जांच और निगरानी के लिए एकदम सही बनाता है।", 
    Wifi),
  createInvestigation("inv11", "Bone Scan", "हड्डी स्कैन", 
    "A nuclear imaging test that helps detect areas of increased or decreased bone metabolism (turnover).", "एक परमाणु इमेजिंग परीक्षण जो बढ़ी हुई या घटी हुई हड्डी चयापचय (टर्नओवर) के क्षेत्रों का पता लगाने में मदद करता है।", 
    "To check if cancer has spread to the bones (metastasis) or to diagnose bone cancer.", "यह जांचने के लिए कि क्या कैंसर हड्डियों (मेटास्टेसिस) में फैल गया है या हड्डी के कैंसर का निदान करने के लिए।", 
    "After an injection, you wait a few hours, then lie still for the scan. It is painless.", "इंजेक्शन के बाद, आप कुछ घंटे इंतजार करते हैं, फिर स्कैन के लिए स्थिर लेटते हैं। यह दर्द रहित है।", 
    "This sensitive test can detect bone issues weeks or months before they show up on regular X-rays.", "यह संवेदनशील परीक्षण नियमित एक्स-रे पर दिखाई देने से हफ्तों या महीनों पहले हड्डी की समस्याओं का पता लगा सकता है।", 
    Bone),
  createInvestigation("inv12", "PSA Test", "पीएसए टेस्ट", 
    "A blood test measuring Prostate-Specific Antigen, a protein produced by the prostate gland.", "प्रोस्टेट-विशिष्ट एंटीजन को मापने वाला एक रक्त परीक्षण, प्रोस्टेट ग्रंथि द्वारा उत्पादित एक प्रोटीन।", 
    "Elevated levels can indicate prostate cancer, inflammation, or enlargement (BPH).", "बढ़ा हुआ स्तर प्रोस्टेट कैंसर, सूजन या वृद्धि (बीपीएच) का संकेत दे सकता है।", 
    "It is a simple, standard blood draw from your arm.", "यह आपकी बांह से एक सरल, मानक रक्त निकालना है।", 
    "It's a simple tool that helps men stay ahead of prostate health issues with minimal effort.", "यह एक सरल उपकरण है जो पुरुषों को न्यूनतम प्रयास के साथ प्रोस्टेट स्वास्थ्य के मुद्दों से आगे रहने में मदद करता है।", 
    Droplet),
  createInvestigation("inv13", "CA-125", "सीए-125", 
    "A blood test measuring the amount of the protein CA-125 (Cancer Antigen 125) in your blood.", "आपके रक्त में प्रोटीन CA-125 (कैंसर एंटीजन 125) की मात्रा को मापने वाला एक रक्त परीक्षण।", 
    "Primarily used to monitor ovarian cancer treatment or check for recurrence.", "मुख्य रूप से डिम्बग्रंथि के कैंसर के उपचार की निगरानी या पुनरावृत्ति की जांच के लिए उपयोग किया जाता है।", 
    "A quick, standard blood draw.", "एक त्वरित, मानक रक्त निकालना।", 
    "While not a perfect screening tool alone, it is invaluable for tracking treatment success.", "हालांकि अकेले एक आदर्श स्क्रीनिंग उपकरण नहीं है, यह उपचार की सफलता पर नज़र रखने के लिए अमूल्य है।", 
    FlaskConical),
  createInvestigation("inv14", "Bronchoscopy", "ब्रोंकोस्कोपी", 
    "A procedure to look directly at the airways in the lungs using a thin, lighted tube.", "एक पतली, रोशनी वाली ट्यूब का उपयोग करके फेफड़ों में वायुमार्ग को सीधे देखने की प्रक्रिया।", 
    "To view lung tumors, blockages, or bleeding, and to take tissue samples.", "फेफड़ों के ट्यूमर, रुकावटों या रक्तस्राव को देखने और ऊतक के नमूने लेने के लिए।", 
    "Throat is numbed. You might feel a cough reflex, but you won't feel pain. Sedation is often used.", "गला सुन्न हो जाता है। आपको खांसी की प्रतिक्रिया महसूस हो सकती है, लेकिन दर्द नहीं होगा। अक्सर बेहोश करने की क्रिया का उपयोग किया जाता है।", 
    "It allows us to inspect the lungs from the inside without any external incisions, aiding quick recovery.", "यह हमें बिना किसी बाहरी चीरे के अंदर से फेफड़ों का निरीक्षण करने की अनुमति देता है, जिससे त्वरित रिकवरी में मदद मिलती है।", 
    Wind),
  createInvestigation("inv15", "Lumbar Puncture", "काठ का पंचर", 
    "Also known as a spinal tap, it involves collecting cerebrospinal fluid (CSF) from the lower back.", "इसे स्पाइनल टैप भी कहा जाता है, इसमें पीठ के निचले हिस्से से मस्तिष्कमेरु द्रव (CSF) एकत्र करना शामिल है।", 
    "To detect leukemia or lymphoma cells in the fluid surrounding the brain and spinal cord.", "मस्तिष्क और रीढ़ की हड्डी के आसपास के द्रव में ल्यूकेमिया या लिम्फोमा कोशिकाओं का पता लगाने के लिए।", 
    "Area is numbed. You feel pressure as the needle enters, but not sharp pain.", "क्षेत्र सुन्न है। सुई के प्रवेश करने पर आपको दबाव महसूस होता है, लेकिन तेज दर्द नहीं।", 
    "While it sounds daunting, the procedure is quick and essential for protecting your central nervous system.", "हालांकि यह कठिन लगता है, प्रक्रिया त्वरित है और आपके केंद्रीय तंत्रिका तंत्र की सुरक्षा के लिए आवश्यक है।", 
    Syringe),
  createInvestigation("inv16", "Genetic Test", "आनुवंशिक परीक्षण", 
    "Lab tests analyzing DNA to look for inherited gene mutations associated with cancer risk.", "कैंसर के जोखिम से जुड़े विरासत में मिले जीन उत्परिवर्तन की तलाश के लिए डीएनए का विश्लेषण करने वाले लैब परीक्षण।", 
    "To determine if you have a higher risk for certain cancers (like BRCA for breast/ovarian).", "यह निर्धारित करने के लिए कि क्या आपको कुछ कैंसर (जैसे स्तन/डिम्बग्रंथि के लिए BRCA) का उच्च जोखिम है।", 
    "Usually a blood sample or a saliva swab. Completely painless.", "आमतौर पर रक्त का नमूना या लार का स्वाब। पूरी तरह से दर्द रहित।", 
    "Knowledge is power. Understanding your genes empowers you to take proactive steps for prevention.", "ज्ञान शक्ति है। अपने जीन को समझना आपको रोकथाम के लिए सक्रिय कदम उठाने का अधिकार देता है।", 
    Dna),
  createInvestigation("inv17", "X-Ray", "एक्स-रे", 
    "Basic imaging that uses a small amount of radiation to create pictures of structures inside the body.", "बुनियादी इमेजिंग जो शरीर के अंदर की संरचनाओं की तस्वीरें बनाने के लिए थोड़ी मात्रा में विकिरण का उपयोग करती है।", 
    "Often the first step to look for lung masses, bone tumors, or blockages.", "अक्सर फेफड़ों के द्रव्यमान, हड्डियों के ट्यूमर या रुकावटों की तलाश के लिए पहला कदम।", 
    "Completely painless. You just hold your breath for a second while the picture is taken.", "पूरी तरह से दर्द रहित। तस्वीर लेते समय आप बस एक सेकंड के लिए अपनी सांस रोकते हैं।", 
    "It's a quick, easy, and readily available first step in ruling out or identifying issues.", "यह समस्याओं को खारिज करने या पहचानने में एक त्वरित, आसान और आसानी से उपलब्ध पहला कदम है।", 
    Image),
  createInvestigation("inv18", "Dermoscopy", "डर्मोस्कोपी", 
    "Examination of skin lesions using a special magnifying lens (dermatoscope).", "एक विशेष आवर्धक लेंस (डर्मेटोस्कोप) का उपयोग करके त्वचा के घावों की जांच।", 
    "To distinguish between benign moles and melanoma or other skin cancers.", "सौम्य तिल और मेलेनोमा या अन्य त्वचा कैंसर के बीच अंतर करने के लिए।", 
    "Non-invasive and painless. The doctor simply looks at your skin through a lens.", "गैर-आक्रामक और दर्द रहित। डॉक्टर बस एक लेंस के माध्यम से आपकी त्वचा को देखता है।", 
    "It greatly increases accuracy in spotting skin cancer early without needing an immediate biopsy.", "यह तत्काल बायोप्सी की आवश्यकता के बिना त्वचा कैंसर को जल्दी पहचानने में सटीकता बढ़ाता है।", 
    Sun),
  createInvestigation("inv19", "Urine Test", "मूत्र परीक्षण", 
    "Analysis of urine (urinalysis or cytology) to look for blood, infection, or cancer cells.", "रक्त, संक्रमण या कैंसर कोशिकाओं की तलाश के लिए मूत्र का विश्लेषण (मूत्र विश्लेषण या कोशिका विज्ञान)।", 
    "To screen for bladder or kidney cancer, especially if blood is visible in urine.", "मूत्राशय या गुर्दे के कैंसर की जांच के लिए, खासकर अगर मूत्र में रक्त दिखाई देता है।", 
    "You simply provide a sample in a cup. No needles or invasive tools.", "आप बस एक कप में नमूना प्रदान करते हैं। कोई सुई या आक्रामक उपकरण नहीं।", 
    "A non-invasive way to gather important clues about your urinary tract health.", "आपके मूत्र पथ के स्वास्थ्य के बारे में महत्वपूर्ण सुराग इकट्ठा करने का एक गैर-आक्रामक तरीका।", 
    FlaskConical),
  createInvestigation("inv20", "Liver Function", "लिवर फंक्शन", 
    "Blood tests that measure enzymes and proteins produced by the liver.", "रक्त परीक्षण जो लिवर द्वारा उत्पादित एंजाइम और प्रोटीन को मापते हैं।", 
    "To check if the liver is working correctly or if cancer has affected its function.", "यह जांचने के लिए कि क्या लिवर सही ढंग से काम कर रहा है या कैंसर ने इसके कार्य को प्रभावित किया है।", 
    "Standard blood draw. Quick and routine.", "मानक रक्त निकालना। त्वरित और नियमित।", 
    "Helps us monitor your body's ability to process medication and maintain overall health.", "हमें दवा को संसाधित करने और समग्र स्वास्थ्य बनाए रखने की आपके शरीर की क्षमता की निगरानी करने में मदद करता है।", 
    Activity),
];

const createTreatment = (id: string, nameEn: string, nameHi: string, worksEn: string, worksHi: string, bestForEn: string, bestForHi: string, expEn: string, expHi: string, icon: React.ElementType): TreatmentItem => ({
    id, 
    name: { en: nameEn, hi: nameHi }, 
    description: { 
      howItWorks: { en: worksEn, hi: worksHi }, 
      bestFor: { en: bestForEn, hi: bestForHi }, 
      experience: { en: expEn, hi: expHi } 
    }, 
    icon
});

export const TREATMENTS_LIST: TreatmentItem[] = [
  createTreatment("t1", "Chemotherapy", "कीमोथेरेपी", 
    "Uses powerful drugs to destroy fast-growing cancer cells throughout the body.", "शरीर भर में तेजी से बढ़ने वाली कैंसर कोशिकाओं को नष्ट करने के लिए शक्तिशाली दवाओं का उपयोग करता है।",
    "Systemic cancers, metastasis, and shrinking tumors before surgery.", "प्रणालीगत कैंसर, मेटास्टेसिस, और सर्जरी से पहले ट्यूमर को छोटा करने के लिए।",
    "Given in cycles (oral or IV). Fatigue and nausea are managed with supportive care.", "चक्रों में दिया जाता है (मौखिक या IV)। थकान और मतली का प्रबंधन सहायक देखभाल के साथ किया जाता है।",
    FlaskConical
  ),
  createTreatment("t2", "Radiation Therapy", "विकिरण चिकित्सा", 
    "Uses high-energy waves (X-rays, gamma rays) to damage cancer cell DNA and stop them from growing.", "कैंसर कोशिका डीएनए को नुकसान पहुंचाने और उन्हें बढ़ने से रोकने के लिए उच्च ऊर्जा तरंगों (एक्स-रे, गामा किरणें) का उपयोग करता है।",
    "Localized tumors, shrinking tumors, or eliminating remaining cells post-surgery.", "स्थानीयकृत ट्यूमर, ट्यूमर को छोटा करने, या सर्जरी के बाद बची हुई कोशिकाओं को खत्म करने के लिए।",
    "Painless procedure similar to an X-ray but longer. Usually requires daily sessions for several weeks.", "एक्स-रे के समान दर्द रहित प्रक्रिया लेकिन लंबी। आमतौर पर कई हफ्तों तक दैनिक सत्रों की आवश्यकता होती है।",
    Radiation
  ),
  createTreatment("t3", "Immunotherapy", "इम्यूनोथेरेपी", 
    "Empowers your own immune system to recognize, target, and attack cancer cells more effectively.", "आपकी अपनी प्रतिरक्षा प्रणाली को कैंसर कोशिकाओं को पहचानने, लक्षित करने और अधिक प्रभावी ढंग से हमला करने के लिए सशक्त बनाता है।",
    "Lung, kidney, melanoma, and certain types of lymphoma.", "फेफड़े, गुर्दे, मेलेनोमा, और कुछ प्रकार के लिम्फोमा।",
    "Administered via IV infusion. Fewer traditional side effects, but can cause immune-related reactions.", "IV जलसेक के माध्यम से प्रशासित। कम पारंपरिक दुष्प्रभाव, लेकिन प्रतिरक्षा-संबंधित प्रतिक्रियाओं का कारण बन सकता है।",
    Shield
  ),
  createTreatment("t4", "Targeted Therapy", "लक्षित चिकित्सा", 
    "Drugs designed to target specific genetic changes (mutations) that help cancer cells grow and survive.", "विशिष्ट आनुवंशिक परिवर्तनों (उत्परिवर्तन) को लक्षित करने के लिए डिज़ाइन की गई दवाएं जो कैंसर कोशिकाओं को बढ़ने और जीवित रहने में मदद करती हैं।",
    "Cancers with specific biomarkers (e.g., HER2+ breast cancer, EGFR+ lung cancer).", "विशिष्ट बायोमार्कर वाले कैंसर (जैसे, HER2+ स्तन कैंसर, EGFR+ फेफड़ों का कैंसर)।",
    "Often pills or IV. More precise than chemotherapy, sparing healthy cells from damage.", "अक्सर गोलियां या IV। कीमोथेरेपी की तुलना में अधिक सटीक, स्वस्थ कोशिकाओं को नुकसान से बचाता है।",
    Crosshair
  ),
  createTreatment("t5", "Surgery", "शल्य चिकित्सा", 
    "Physical removal of the tumor and surrounding tissue during an operation.", "एक ऑपरेशन के दौरान ट्यूमर और आसपास के ऊतकों को शारीरिक रूप से हटाना।",
    "Solid tumors that are contained in one area and haven't spread.", "ठोस ट्यूमर जो एक क्षेत्र में निहित हैं और नहीं फैले हैं।",
    "Requires anesthesia and recovery time. Often the first line of defense for solid cancers.", "एनेस्थीसिया और रिकवरी समय की आवश्यकता होती है। अक्सर ठोस कैंसर के लिए रक्षा की पहली पंक्ति।",
    Scissors
  ),
  createTreatment("t6", "Hormone Therapy", "हार्मोन थेरेपी", 
    "Blocks or lowers the amount of hormones in the body to stop or slow down cancer growth.", "कैंसर के विकास को रोकने या धीमा करने के लिए शरीर में हार्मोन की मात्रा को रोकता है या कम करता है।",
    "Hormone-sensitive cancers like Breast (ER+) and Prostate cancer.", "हार्मोन-संवेदनशील कैंसर जैसे स्तन (ER+) और प्रोस्टेट कैंसर।",
    "Long-term daily pills or periodic injections. Can cause menopausal-like symptoms.", "लंबे समय तक दैनिक गोलियां या आवधिक इंजेक्शन। रजोनिवृत्ति जैसे लक्षणों का कारण बन सकता है।",
    Pill
  ),
  createTreatment("t7", "Stem Cell Transplant", "स्टेम सेल प्रत्यारोपण", 
    "Restores blood-forming stem cells destroyed by high-dose chemotherapy or radiation therapy.", "उच्च खुराक वाली कीमोथेरेपी या विकिरण चिकित्सा द्वारा नष्ट की गई रक्त बनाने वाली स्टेम कोशिकाओं को पुनर्स्थापित करता है।",
    "Leukemia, Lymphoma, Multiple Myeloma, and other blood disorders.", "ल्यूकेमिया, लिम्फोमा, मल्टीपल मायलोमा, और अन्य रक्त विकार।",
    "Intense procedure requiring hospitalization and isolation to prevent infection during recovery.", "रिकवरी के दौरान संक्रमण को रोकने के लिए अस्पताल में भर्ती होने और अलगाव की आवश्यकता वाली गहन प्रक्रिया।",
    Bone
  ),
  createTreatment("t8", "CAR T-Cell Therapy", "कार टी-सेल थेरेपी", 
    "Genetic modification of a patient's own T-cells in a lab to specifically hunt and kill cancer.", "विशेष रूप से कैंसर का शिकार करने और मारने के लिए प्रयोगशाला में रोगी की अपनी टी-कोशिकाओं का आनुवंशिक संशोधन।",
    "Certain aggressive blood cancers like B-cell lymphomas and leukemia.", "कुछ आक्रामक रक्त कैंसर जैसे बी-सेल लिम्फोमा और ल्यूकेमिया।",
    "A complex process: cell collection, modification, and re-infusion. Can have potent effects.", "एक जटिल प्रक्रिया: कोशिका संग्रह, संशोधन, और पुन: जलसेक। शक्तिशाली प्रभाव हो सकते हैं।",
    Dna
  ),
  createTreatment("t9", "Cryoablation", "क्रायोएबलेशन", 
    "Uses extreme cold (liquid nitrogen or argon gas) to freeze and destroy abnormal tissue.", "असामान्य ऊतक को फ्रीज करने और नष्ट करने के लिए अत्यधिक ठंड (तरल नाइट्रोजन या आर्गन गैस) का उपयोग करता है।",
    "Early-stage kidney, liver, lung tumors, or precancerous skin conditions.", "प्रारंभिक चरण के गुर्दे, जिगर, फेफड़ों के ट्यूमर, या कैंसर पूर्व त्वचा की स्थिति।",
    "Minimally invasive. A needle is inserted through the skin. Recovery is usually quick.", "न्यूनतम आक्रामक। त्वचा के माध्यम से एक सुई डाली जाती है। रिकवरी आमतौर पर जल्दी होती है।",
    Snowflake
  ),
  createTreatment("t10", "Radiofrequency Ablation", "रेडियोफ्रीक्वेंसी एब्लेशन", 
    "Uses electrical energy to heat and destroy cancer cells through a needle probe.", "एक सुई जांच के माध्यम से कैंसर कोशिकाओं को गर्म करने और नष्ट करने के लिए विद्युत ऊर्जा का उपयोग करता है।",
    "Small tumors in the liver, kidney, lung, or bone that can't be surgically removed.", "लिवर, गुर्दे, फेफड़े या हड्डी में छोटे ट्यूमर जिन्हें शल्य चिकित्सा द्वारा नहीं हटाया जा सकता है।",
    "Probe insertion under sedation. Generally has a low complication rate and short recovery.", "बेहोश करने की क्रिया के तहत जांच प्रविष्टि। आमतौर पर जटिलता दर कम होती है और रिकवरी कम होती है।",
    Radio
  ),
  createTreatment("t11", "Photodynamic Therapy", "फोटोडायनामिक थेरेपी", 
    "Uses a light-sensitive drug activated by a specific laser light to kill cancer cells.", "कैंसर कोशिकाओं को मारने के लिए एक विशिष्ट लेजर प्रकाश द्वारा सक्रिय प्रकाश-संवेदनशील दवा का उपयोग करता है।",
    "Skin cancers, esophageal lining issues, or non-small cell lung cancer.", "त्वचा कैंसर, ग्रासनली अस्तर के मुद्दे, या गैर-लघु कोशिका फेफड़ों का कैंसर।",
    "Two-step process: drug injection followed by light application days later. Causes light sensitivity.", "दो-चरण प्रक्रिया: दवा इंजेक्शन के बाद दिनों बाद प्रकाश आवेदन। प्रकाश संवेदनशीलता का कारण बनता है।",
    Sun
  ),
  createTreatment("t12", "Laser Therapy", "लेजर थेरेपी", 
    "Uses high-intensity light beams to shrink or destroy tumors or relieve blockage symptoms.", "ट्यूमर को छोटा करने या नष्ट करने या रुकावट के लक्षणों को दूर करने के लिए उच्च तीव्रता वाले प्रकाश बीम का उपयोग करता है।",
    "Precise cutting in vocal cords, skin, or shrinking blockage in esophagus/colon.", "वोकल्स कॉर्ड, त्वचा में सटीक कटिंग, या ग्रासनली/कोलन में रुकावट को कम करना।",
    "Very precise, less bleeding, and often faster healing compared to standard surgery.", "मानक सर्जरी की तुलना में बहुत सटीक, कम रक्तस्राव, और अक्सर तेजी से उपचार।",
    Zap
  ),
  createTreatment("t13", "Hyperthermia", "हाइपरथर्मिया", 
    "Heating body tissue to high temperatures (up to 113°F) to damage cancer cells or make them sensitive.", "कैंसर कोशिकाओं को नुकसान पहुंचाने या उन्हें संवेदनशील बनाने के लिए शरीर के ऊतकों को उच्च तापमान (113°F तक) तक गर्म करना।",
    "Used in combination with radiation/chemo for sarcoma, melanoma, and other cancers.", "सारकोमा, मेलेनोमा और अन्य कैंसर के लिए विकिरण/कीमो के साथ संयोजन में उपयोग किया जाता है।",
    "External or internal heating probes. Enhances the effectiveness of other treatments.", "बाहरी या आंतरिक हीटिंग जांच। अन्य उपचारों की प्रभावशीलता को बढ़ाता है।",
    Thermometer
  ),
  createTreatment("t14", "Palliative Care", "उपशामक देखभाल", 
    "Specialized medical care focused on relief from symptoms and stress of the illness.", "बीमारी के लक्षणों और तनाव से राहत पर केंद्रित विशेष चिकित्सा देखभाल।",
    "Any stage of cancer to improve quality of life and manage pain/side effects.", "जीवन की गुणवत्ता में सुधार और दर्द/दुष्प्रभावों का प्रबंधन करने के लिए कैंसर का कोई भी चरण।",
    "Supportive, holistic, and patient-centered. Can be given alongside curative treatment.", "सहायक, समग्र और रोगी-केंद्रित। उपचारात्मक उपचार के साथ दिया जा सकता है।",
    HeartHandshake
  ),
  createTreatment("t15", "Precision Medicine", "सटीक चिकित्सा", 
    "Tailoring treatment based on individual genes, environment, and lifestyle factors.", "व्यक्तिगत जीन, पर्यावरण और जीवन शैली कारकों के आधार पर उपचार को तैयार करना।",
    "Determining the most effective drug based on the tumor's unique genetic profile.", "ट्यूमर की अनूठी आनुवंशिक प्रोफ़ाइल के आधार पर सबसे प्रभावी दवा का निर्धारण करना।",
    "Requires genetic testing (biopsy/blood). Leads to highly personalized and effective care.", "आनुवंशिक परीक्षण (बायोप्सी/रक्त) की आवश्यकता होती है। अत्यधिक व्यक्तिगत और प्रभावी देखभाल की ओर ले जाता है।",
    Dna
  ),
  createTreatment("t16", "Clinical Trials", "नैदानिक परीक्षण", 
    "Research studies testing new treatments to see if they are safe and better than standard care.", "यह देखने के लिए नए उपचारों का परीक्षण करने वाले शोध अध्ययन कि क्या वे सुरक्षित हैं और मानक देखभाल से बेहतर हैं।",
    "Accessing cutting-edge therapies not yet widely available to the public.", "आम जनता के लिए अभी तक व्यापक रूप से उपलब्ध नहीं अत्याधुनिक उपचारों तक पहुंच।",
    "Strict protocols and close monitoring. Contributes to the advancement of medical science.", "सख्त प्रोटोकॉल और करीबी निगरानी। चिकित्सा विज्ञान की उन्नति में योगदान देता है।",
    FlaskConical
  ),
  createTreatment("t17", "Bone Marrow Transplant", "अस्थि मज्जा प्रत्यारोपण", 
    "Replacing unhealthy marrow with healthy marrow (either from a donor or your own).", "अस्वास्थ्यकर मज्जा को स्वस्थ मज्जा (या तो दाता से या अपने स्वयं के) के साथ बदलना।",
    "Blood cancers like leukemia, lymphoma, and sickle cell anemia.", "रक्त कैंसर जैसे ल्यूकेमिया, लिम्फोमा, और सिकल सेल एनीमिया।",
    "High-risk but potentially curative. Requires finding a match or harvesting own cells.", "उच्च जोखिम लेकिन संभावित रूप से उपचारात्मक। मैच खोजने या अपनी कोशिकाओं की कटाई की आवश्यकता होती है।",
    Bone
  ),
  createTreatment("t18", "Brachytherapy", "ब्रैकीथेरेपी", 
    "Internal radiation therapy where a radioactive source is placed inside or near the tumor.", "आंतरिक विकिरण चिकित्सा जहां एक रेडियोधर्मी स्रोत ट्यूमर के अंदर या उसके पास रखा जाता है।",
    "Prostate, cervical, endometrial, and breast cancers.", "प्रोस्टेट, सर्वाइकल, एंडोमेट्रियल, और स्तन कैंसर।",
    "Delivers a higher dose in shorter time while minimizing radiation to healthy tissue.", "स्वस्थ ऊतक को विकिरण को कम करते हुए कम समय में उच्च खुराक प्रदान करता है।",
    Radiation
  ),
  createTreatment("t19", "Proton Therapy", "प्रोटॉन थेरेपी", 
    "Uses protons (positively charged particles) instead of X-rays to destroy cancer cells.", "कैंसर कोशिकाओं को नष्ट करने के लिए एक्स-रे के बजाय प्रोटॉन (सकारात्मक रूप से आवेशित कण) का उपयोग करता है।",
    "Tumors near critical organs (brain, eye, spine) and pediatric cancers.", "महत्वपूर्ण अंगों (मस्तिष्क, आंख, रीढ़) और बाल चिकित्सा कैंसर के पास ट्यूमर।",
    "Extremely precise radiation with minimal exit dose, protecting surrounding healthy tissue.", "न्यूनतम निकास खुराक के साथ अत्यंत सटीक विकिरण, आसपास के स्वस्थ ऊतकों की रक्षा करता है।",
    Atom
  ),
  createTreatment("t20", "Adjuvant Therapy", "सहायक चिकित्सा", 
    "Additional treatment given after the primary treatment (usually surgery) to lower recurrence risk.", "पुनरावृत्ति जोखिम को कम करने के लिए प्राथमिक उपचार (आमतौर पर सर्जरी) के बाद दिया जाने वाला अतिरिक्त उपचार।",
    "Reducing the risk of cancer coming back by eliminating microscopic cells.", "सूक्ष्म कोशिकाओं को समाप्त करके कैंसर के वापस आने के जोखिम को कम करना।",
    "Can include chemo, radiation, or hormone therapy. Acts as a 'cleanup' mechanism.", "इसमें कीमो, विकिरण, या हार्मोन थेरेपी शामिल हो सकती है। एक 'सफाई' तंत्र के रूप में कार्य करता है।",
    PlusCircle
  ),
];

export const PREVENTION_LIST: MedicalItem[] = [
  {
    id: "p1",
    name: { en: "Avoid Tobacco", hi: "तंबाकू से बचें" },
    sections: [
      {
        title: { en: "The Risk", hi: "जोखिम" },
        content: {
          en: "Tobacco use is the single largest preventable cause of cancer globally. This includes cigarettes, cigars, pipes, and chewing tobacco. It damages DNA and inhibits the body's ability to repair cells.",
          hi: "तंबाकू का सेवन विश्व स्तर पर कैंसर का सबसे बड़ा रोकथाम योग्य कारण है। इसमें सिगरेट, सिगार, पाइप और चबाने वाला तंबाकू शामिल है। यह डीएनए को नुकसान पहुंचाता है और शरीर की कोशिकाओं की मरम्मत करने की क्षमता को रोकता है।"
        }
      }
    ],
    summary: { en: "Quitting at any age lowers your risk significantly.", hi: "किसी भी उम्र में तंबाकू छोड़ना आपके जोखिम को काफी कम कर देता है।" },
    reference: "WHO / ACS",
    icon: CigaretteOff,
    impact: "high",
    startToday: { en: "Discard all tobacco products from your home.", hi: "अपने घर से सभी तंबाकू उत्पादों को फेंक दें।" },
    reducesRiskFor: [{ en: "Lung Cancer", hi: "फेफड़ों का कैंसर" }, { en: "Oral Cancer", hi: "मुख का कैंसर" }, { en: "Throat Cancer", hi: "गले का कैंसर" }]
  },
  {
    id: "p2",
    name: { en: "Plant-Based Diet", hi: "पौधों पर आधारित आहार" },
    sections: [
      {
        title: { en: "Nutrition", hi: "पोषण" },
        content: {
          en: "Focus on fruits, vegetables, whole grains, and beans. These foods contain phytonutrients that help protect cells from damage. Limit processed meats and red meats.",
          hi: "फलों, सब्जियों, साबुत अनाज और फलियों पर ध्यान दें। इन खाद्य पदार्थों में फाइटोन्यूट्रिएंट्स होते हैं जो कोशिकाओं को नुकसान से बचाने में मदद करते हैं। प्रसंस्कृत मांस और लाल मांस को सीमित करें।"
        }
      }
    ],
    summary: { en: "Eat a rainbow of colors daily.", hi: "रोजाना इंद्रधनुष के रंग खाएं।" },
    reference: "AICR",
    icon: Apple,
    impact: "high",
    startToday: { en: "Fill 2/3 of your plate with plant foods.", hi: "अपनी थाली का 2/3 भाग पौधों के खाद्य पदार्थों से भरें।" },
    reducesRiskFor: [{ en: "Colorectal Cancer", hi: "कोलोरेक्टल कैंसर" }, { en: "Stomach Cancer", hi: "पेट का कैंसर" }]
  },
  {
    id: "p3",
    name: { en: "Sun Protection", hi: "धूप से सुरक्षा" },
    sections: [
      {
        title: { en: "UV Safety", hi: "यूवी सुरक्षा" },
        content: {
          en: "Ultraviolet (UV) radiation from the sun causes DNA damage in skin cells. Seek shade, especially between 10 AM and 4 PM, and use broad-spectrum sunscreen (SPF 30+).",
          hi: "सूर्य से पराबैंगनी (यूवी) विकिरण त्वचा कोशिकाओं में डीएनए को नुकसान पहुंचाता है। छाया की तलाश करें, खासकर सुबह 10 बजे से शाम 4 बजे के बीच, और ब्रॉड-स्पेक्ट्रम सनस्क्रीन (SPF 30+) का उपयोग करें।"
        }
      }
    ],
    summary: { en: "Protect your skin from UV rays year-round.", hi: "साल भर अपनी त्वचा को यूवी किरणों से बचाएं।" },
    reference: "Skin Cancer Foundation",
    icon: Sun,
    impact: "high",
    startToday: { en: "Apply sunscreen before going outside.", hi: "बाहर जाने से पहले सनस्क्रीन लगाएं।" },
    reducesRiskFor: [{ en: "Melanoma", hi: "मेलेनोमा" }, { en: "Skin Cancer", hi: "त्वचा कैंसर" }]
  },
  {
    id: "p4",
    name: { en: "Physical Activity", hi: "शारीरिक गतिविधि" },
    sections: [
      {
        title: { en: "Stay Active", hi: "सक्रिय रहें" },
        content: {
          en: "Aim for at least 150 minutes of moderate activity or 75 minutes of vigorous activity a week. Exercise regulates hormones and boosts the immune system.",
          hi: "सप्ताह में कम से कम 150 मिनट की मध्यम गतिविधि या 75 मिनट की जोरदार गतिविधि का लक्ष्य रखें। व्यायाम हार्मोन को नियंत्रित करता है और प्रतिरक्षा प्रणाली को बढ़ाता है।"
        }
      }
    ],
    summary: { en: "Keep moving to keep cancer at bay.", hi: "कैंसर को दूर रखने के लिए चलते रहें।" },
    reference: "NCI",
    icon: Bike,
    impact: "high",
    startToday: { en: "Take the stairs instead of the elevator.", hi: "लिफ्ट के बजाय सीढ़ियों का प्रयोग करें।" },
    reducesRiskFor: [{ en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Colon Cancer", hi: "कोलन कैंसर" }]
  },
  {
    id: "p5",
    name: { en: "Vaccination", hi: "टीकाकरण" },
    sections: [
      {
        title: { en: "Prevention", hi: "रोकथाम" },
        content: {
          en: "Certain viral infections can lead to cancer. The Hepatitis B vaccine prevents liver cancer, and the HPV vaccine prevents cervical and other cancers.",
          hi: "कुछ वायरल संक्रमण कैंसर का कारण बन सकते हैं। हेपेटाइटिस बी का टीका लीवर कैंसर को रोकता है, और एचपीवी का टीका सर्वाइकल और अन्य कैंसर को रोकता है।"
        }
      }
    ],
    summary: { en: "Vaccines are a powerful cancer prevention tool.", hi: "टीके कैंसर की रोकथाम का एक शक्तिशाली उपकरण हैं।" },
    reference: "CDC",
    icon: Syringe,
    impact: "high",
    startToday: { en: "Check your vaccination status with a doctor.", hi: "डॉक्टर से अपनी टीकाकरण स्थिति की जाँच करें।" },
    reducesRiskFor: [{ en: "Liver Cancer", hi: "लिवर कैंसर" }, { en: "Cervical Cancer", hi: "सर्वाइकल कैंसर" }]
  },
  {
    id: "p6",
    name: { en: "Limit Alcohol", hi: "शराब सीमित करें" },
    sections: [
      {
        title: { en: "Moderation", hi: "संयम" },
        content: {
          en: "Alcohol breaks down into acetaldehyde, which damages DNA. The risk increases with the amount consumed. It is best to avoid alcohol completely or limit intake.",
          hi: "शराब एसिटाल्डिहाइड में टूट जाती है, जो डीएनए को नुकसान पहुंचाती है। सेवन की मात्रा के साथ जोखिम बढ़ता है। शराब से पूरी तरह बचना या सेवन सीमित करना सबसे अच्छा है।"
        }
      }
    ],
    summary: { en: "Less alcohol means lower cancer risk.", hi: "कम शराब का मतलब है कैंसर का कम खतरा।" },
    reference: "AICR",
    icon: Wine,
    impact: "significant",
    startToday: { en: "Choose a non-alcoholic beverage.", hi: "गैर-मादक पेय चुनें।" },
    reducesRiskFor: [{ en: "Liver Cancer", hi: "लिवर कैंसर" }, { en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Esophageal Cancer", hi: "ग्रासनली का कैंसर" }]
  },
  {
    id: "p7",
    name: { en: "Safe Sex", hi: "सुरक्षित यौन संबंध" },
    sections: [
      {
        title: { en: "Protection", hi: "सुरक्षा" },
        content: {
          en: "Use protection and limit sexual partners to reduce exposure to viruses like HPV and HIV, which are linked to an increased risk of several cancers.",
          hi: "एचपीवी और एचआईवी जैसे वायरस के संपर्क को कम करने के लिए सुरक्षा का उपयोग करें और यौन साझेदारों को सीमित करें, जो कई कैंसर के बढ़ते जोखिम से जुड़े हैं।"
        }
      }
    ],
    summary: { en: "Protect yourself from cancer-causing viruses.", hi: "कैंसर पैदा करने वाले वायरस से खुद को बचाएं।" },
    reference: "WHO",
    icon: Heart,
    impact: "significant",
    startToday: { en: "Have an open health talk with your partner.", hi: "अपने साथी के साथ स्वास्थ्य पर खुली बातचीत करें।" },
    reducesRiskFor: [{ en: "Cervical Cancer", hi: "सर्वाइकल कैंसर" }, { en: "Anal Cancer", hi: "गुदा कैंसर" }]
  },
  {
    id: "p8",
    name: { en: "Breastfeeding", hi: "स्तनपान" },
    sections: [
      {
        title: { en: "Maternal Health", hi: "मातृ स्वास्थ्य" },
        content: {
          en: "For mothers, breastfeeding for at least 6 months can lower the risk of breast cancer. It regulates hormones and may help remove cells with DNA damage.",
          hi: "माताओं के लिए, कम से कम 6 महीने तक स्तनपान कराने से स्तन कैंसर का खतरा कम हो सकता है। यह हार्मोन को नियंत्रित करता है और डीएनए क्षति वाली कोशिकाओं को हटाने में मदद कर सकता है।"
        }
      }
    ],
    summary: { en: "Benefits for both mother and child.", hi: "मां और बच्चे दोनों के लिए फायदेमंद।" },
    reference: "AICR",
    icon: Baby,
    impact: "significant",
    reducesRiskFor: [{ en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Ovarian Cancer", hi: "डिम्बग्रंथि कैंसर" }]
  },
  {
    id: "p9",
    name: { en: "Healthy Weight", hi: "स्वस्थ वजन" },
    sections: [
      {
        title: { en: "Body Mass", hi: "शारीरिक द्रव्यमान" },
        content: {
          en: "Excess body fat produces estrogen and inflammation, driving cancer growth. Maintaining a healthy weight is one of the most important things you can do.",
          hi: "शरीर की अतिरिक्त वसा एस्ट्रोजन और सूजन पैदा करती है, जो कैंसर के विकास को बढ़ावा देती है। स्वस्थ वजन बनाए रखना सबसे महत्वपूर्ण चीजों में से एक है जो आप कर सकते हैं।"
        }
      }
    ],
    summary: { en: "Aim for a healthy BMI.", hi: "स्वस्थ बीएमआई का लक्ष्य रखें।" },
    reference: "NCI",
    icon: Scale,
    impact: "high",
    startToday: { en: "Avoid late-night snacking.", hi: "देर रात नाश्ता करने से बचें।" },
    reducesRiskFor: [{ en: "Endometrial Cancer", hi: "एंडोमेट्रियल कैंसर" }, { en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Kidney Cancer", hi: "गुर्दे का कैंसर" }]
  },
  {
    id: "p10",
    name: { en: "Avoid Processed Meat", hi: "प्रसंस्कृत मांस से बचें" },
    sections: [
      {
        title: { en: "Carcinogens", hi: "कार्सिनोजेन्स" },
        content: {
          en: "Meats preserved by smoking, curing, or salting (like bacon, sausage, ham) contain carcinogens. The WHO classifies processed meat as a Group 1 carcinogen.",
          hi: "धूम्रपान, उपचार, या नमक (जैसे बेकन, सॉसेज, हैम) द्वारा संरक्षित मांस में कार्सिनोजेन्स होते हैं। डब्ल्यूएचओ प्रसंस्कृत मांस को ग्रुप 1 कार्सिनोजेन के रूप में वर्गीकृत करता है।"
        }
      }
    ],
    summary: { en: "Limit intake of processed meats strictly.", hi: "प्रसंस्कृत मांस का सेवन सख्ती से सीमित करें।" },
    reference: "WHO",
    icon: Beef,
    impact: "high",
    startToday: { en: "Replace deli meat with fresh chicken or beans.", hi: "डेली मीट को ताजे चिकन या बीन्स से बदलें।" },
    reducesRiskFor: [{ en: "Colorectal Cancer", hi: "कोलोरेक्टल कैंसर" }]
  },
  {
    id: "p11",
    name: { en: "Air Quality", hi: "वायु गुणवत्ता" },
    sections: [
      {
        title: { en: "Pollution", hi: "प्रदूषण" },
        content: {
          en: "Outdoor air pollution and indoor smoke (from cooking fuels) contain carcinogens. Use masks in highly polluted areas and ensure good home ventilation.",
          hi: "बाहरी वायु प्रदूषण और इनडोर धुआं (खाना पकाने के ईंधन से) में कार्सिनोजेन्स होते हैं। अत्यधिक प्रदूषित क्षेत्रों में मास्क का प्रयोग करें और घर में अच्छा वेंटिलेशन सुनिश्चित करें।"
        }
      }
    ],
    summary: { en: "Breathe clean air whenever possible.", hi: "जब भी संभव हो साफ हवा में सांस लें।" },
    reference: "WHO",
    icon: Cloud,
    impact: "significant",
    startToday: { en: "Avoid exercising near busy roads.", hi: "व्यस्त सड़कों के पास व्यायाम करने से बचें।" },
    reducesRiskFor: [{ en: "Lung Cancer", hi: "फेफड़ों का कैंसर" }]
  },
  {
    id: "p12",
    name: { en: "Limit Sugary Drinks", hi: "मीठे पेय सीमित करें" },
    sections: [
      {
        title: { en: "Obesity Link", hi: "मोटापा लिंक" },
        content: {
          en: "Sugar-sweetened beverages contribute to weight gain and obesity, which is a major risk factor for many cancers. They provide empty calories with no nutritional benefit.",
          hi: "चीनी-मीठे पेय वजन बढ़ने और मोटापे में योगदान करते हैं, जो कई कैंसर के लिए एक प्रमुख जोखिम कारक है। वे बिना किसी पोषण लाभ के खाली कैलोरी प्रदान करते हैं।"
        }
      }
    ],
    summary: { en: "Drink water instead of soda.", hi: "सोडा की जगह पानी पिएं।" },
    reference: "AICR",
    icon: CupSoda,
    impact: "significant",
    startToday: { en: "Skip the soda at lunch.", hi: "दोपहर के भोजन में सोडा छोड़ें।" },
    reducesRiskFor: [{ en: "Obesity-related Cancers", hi: "मोटापे से संबंधित कैंसर" }]
  },
  {
    id: "p13",
    name: { en: "Hormone Therapy", hi: "हार्मोन थेरेपी" },
    sections: [
      {
        title: { en: "Medical Risks", hi: "चिकित्सा जोखिम" },
        content: {
          en: "Combination hormone replacement therapy (HRT) for menopause can increase breast cancer risk. Discuss the risks and benefits with your doctor.",
          hi: "रजोनिवृत्ति के लिए संयोजन हार्मोन रिप्लेसमेंट थेरेपी (एचआरटी) स्तन कैंसर के जोखिम को बढ़ा सकती है। अपने चिकित्सक से जोखिम और लाभ पर चर्चा करें।"
        }
      }
    ],
    summary: { en: "Use lowest dose for shortest time if needed.", hi: "यदि आवश्यक हो तो कम से कम समय के लिए सबसे कम खुराक का उपयोग करें।" },
    reference: "NCI",
    icon: Pill,
    impact: "significant",
    reducesRiskFor: [{ en: "Breast Cancer", hi: "स्तन कैंसर" }]
  },
  {
    id: "p14",
    name: { en: "Hepatitis C Screening", hi: "हेपेटाइटिस सी स्क्रीनिंग" },
    sections: [
      {
        title: { en: "Infection Control", hi: "संक्रमण नियंत्रण" },
        content: {
          en: "Chronic Hepatitis C infection leads to liver inflammation and cancer. Screening allows for treatment that can cure the infection and prevent cancer.",
          hi: "क्रोनिक हेपेटाइटिस सी संक्रमण से लीवर में सूजन और कैंसर होता है। स्क्रीनिंग से उपचार की अनुमति मिलती है जो संक्रमण को ठीक कर सकता है और कैंसर को रोक सकता है।"
        }
      }
    ],
    summary: { en: "Get tested if you are at risk.", hi: "यदि आप जोखिम में हैं तो परीक्षण करवाएं।" },
    reference: "CDC",
    icon: Activity,
    impact: "high",
    reducesRiskFor: [{ en: "Liver Cancer", hi: "लिवर कैंसर" }]
  },
  {
    id: "p15",
    name: { en: "Family History", hi: "पारिवारिक इतिहास" },
    sections: [
      {
        title: { en: "Genetics", hi: "आनुवंशिकी" },
        content: {
          en: "Knowing your family's health history helps doctors determine if you need genetic testing or earlier screening for hereditary cancers.",
          hi: "अपने परिवार के स्वास्थ्य इतिहास को जानने से डॉक्टरों को यह निर्धारित करने में मदद मिलती है कि क्या आपको वंशानुगत कैंसर के लिए आनुवंशिक परीक्षण या पहले स्क्रीनिंग की आवश्यकता है।"
        }
      }
    ],
    summary: { en: "Share your history with your doctor.", hi: "अपने डॉक्टर के साथ अपना इतिहास साझा करें।" },
    reference: "NCI",
    icon: Users,
    impact: "high",
    startToday: { en: "Ask your parents about family health history.", hi: "अपने माता-पिता से पारिवारिक स्वास्थ्य इतिहास के बारे में पूछें।" },
    reducesRiskFor: [{ en: "Hereditary Cancers", hi: "वंशानुगत कैंसर" }]
  },
  {
    id: "p16",
    name: { en: "Regular Checkups", hi: "नियमित जांच" },
    sections: [
      {
        title: { en: "Early Detection", hi: "शीघ्र पता लगाना" },
        content: {
          en: "Self-exams and professional screenings can detect cancer and pre-cancerous conditions early when they are most treatable. Follow recommended guidelines.",
          hi: "आत्म-परीक्षण और पेशेवर स्क्रीनिंग कैंसर और कैंसर-पूर्व स्थितियों का जल्दी पता लगा सकती है जब वे सबसे अधिक उपचार योग्य होते हैं। अनुशंसित दिशानिर्देशों का पालन करें।"
        }
      }
    ],
    summary: { en: "Don't skip your annual checkup.", hi: "अपनी वार्षिक जांच न छोड़ें।" },
    reference: "ACS",
    icon: ClipboardCheck,
    impact: "high",
    startToday: { en: "Schedule your next checkup today.", hi: "आज ही अपना अगला चेकअप शेड्यूल करें।" },
    reducesRiskFor: [{ en: "All Cancers", hi: "सभी कैंसर" }]
  },
  {
    id: "p17",
    name: { en: "Quality Sleep", hi: "गुणवत्तापूर्ण नींद" },
    sections: [
      {
        title: { en: "Restoration", hi: "पुनर्स्थापना" },
        content: {
          en: "Poor sleep disrupts the body's biological clock and immune function. Chronic sleep deprivation is linked to higher cancer risks.",
          hi: "खराब नींद शरीर की जैविक घड़ी और प्रतिरक्षा कार्य को बाधित करती है। पुरानी नींद की कमी उच्च कैंसर जोखिमों से जुड़ी है।"
        }
      }
    ],
    summary: { en: "Prioritize 7-8 hours of sleep.", hi: "7-8 घंटे की नींद को प्राथमिकता दें।" },
    reference: "Sleep Foundation",
    icon: Moon,
    impact: "supporting",
    startToday: { en: "Set a consistent bedtime.", hi: "सोने का एक consistent समय निर्धारित करें।" },
    reducesRiskFor: [{ en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Prostate Cancer", hi: "प्रोस्टेट कैंसर" }]
  },
  {
    id: "p18",
    name: { en: "Manage Stress", hi: "तनाव का प्रबंधन करें" },
    sections: [
      {
        title: { en: "Well-being", hi: "भलाई" },
        content: {
          en: "While stress doesn't directly cause cancer, chronic stress weakens the immune system and leads to unhealthy coping behaviors like smoking or overeating.",
          hi: "जबकि तनाव सीधे कैंसर का कारण नहीं बनता है, पुराना तनाव प्रतिरक्षा प्रणाली को कमजोर करता है और धूम्रपान या अधिक खाने जैसे अस्वास्थ्यकर व्यवहारों की ओर ले जाता है।"
        }
      }
    ],
    summary: { en: "Practice relaxation techniques.", hi: "विश्राम तकनीकों का अभ्यास करें।" },
    reference: "NCI",
    icon: Smile,
    impact: "supporting",
    startToday: { en: "Try 5 minutes of meditation.", hi: "5 मिनट ध्यान करने का प्रयास करें।" },
    reducesRiskFor: [{ en: "General Health", hi: "सामान्य स्वास्थ्य" }]
  },
  {
    id: "p19",
    name: { en: "Vitamin D", hi: "विटामिन डी" },
    sections: [
      {
        title: { en: "Immunity", hi: "प्रतिरक्षा" },
        content: {
          en: "Some evidence suggests adequate Vitamin D levels may help reduce cancer risk. Get safe sun exposure or take supplements if recommended by your doctor.",
          hi: "कुछ सबूत बताते हैं कि पर्याप्त विटामिन डी का स्तर कैंसर के जोखिम को कम करने में मदद कर सकता है। सुरक्षित धूप लें या यदि आपके डॉक्टर द्वारा अनुशंसित हो तो पूरक लें।"
        }
      }
    ],
    summary: { en: "Maintain healthy Vitamin D levels.", hi: "स्वस्थ विटामिन डी स्तर बनाए रखें।" },
    reference: "NCI",
    icon: Sun,
    impact: "supporting",
    startToday: { en: "Spend 10 minutes in morning sunlight.", hi: "सुबह की धूप में 10 मिनट बिताएं।" },
    reducesRiskFor: [{ en: "Colorectal Cancer", hi: "कोलोरेक्टल कैंसर" }]
  },
  {
    id: "p20",
    name: { en: "Avoid Plastics (BPA)", hi: "प्लास्टिक (बीपीए) से बचें" },
    sections: [
      {
        title: { en: "Chemicals", hi: "रसायन" },
        content: {
          en: "Some plastics contain chemicals like BPA that mimic estrogen. Store food in glass or stainless steel containers instead of plastic to reduce exposure.",
          hi: "कुछ प्लास्टिक में बीपीए जैसे रसायन होते हैं जो एस्ट्रोजन की नकल करते हैं। जोखिम कम करने के लिए प्लास्टिक के बजाय कांच या स्टेनलेस स्टील के कंटेनरों में भोजन स्टोर करें।"
        }
      }
    ],
    summary: { en: "Choose glass over plastic.", hi: "प्लास्टिक की जगह कांच चुनें।" },
    reference: "NIEHS",
    icon: Recycle,
    impact: "supporting",
    startToday: { en: "Switch to a metal water bottle.", hi: "मेटल पानी की बोतल पर स्विच करें।" },
    reducesRiskFor: [{ en: "Breast Cancer", hi: "स्तन कैंसर" }, { en: "Prostate Cancer", hi: "प्रोस्टेट कैंसर" }]
  }
];

const createScreening = (
  id: string, 
  nameEn: string, 
  nameHi: string, 
  descEn: string, 
  descHi: string, 
  whomEn: string,
  whomHi: string,
  methodEn: string,
  methodHi: string,
  freqEn: string,
  freqHi: string,
  icon: React.ElementType
): ScreeningGuideline => ({
    id, 
    cancerName: { en: nameEn, hi: nameHi }, 
    description: { en: descEn, hi: descHi }, 
    forWhom: { en: whomEn, hi: whomHi }, 
    method: { en: methodEn, hi: methodHi }, 
    frequency: { en: freqEn, hi: freqHi }, 
    reference: "ACS", 
    icon
});

export const SCREENING_GUIDELINES_LIST: ScreeningGuideline[] = [
  createScreening("sg1", "Breast Cancer", "स्तन कैंसर", 
    "X-ray imaging of the breast to detect tumors before they can be felt.", "स्तन का एक्स-रे इमेजिंग ताकि ट्यूमर महसूस होने से पहले ही पता लगाया जा सके।",
    "Women aged 40 and older.", "40 वर्ष और उससे अधिक उम्र की महिलाएं।",
    "Mammogram.", "मैमोग्राम।",
    "Every year (45-54), then every 2 years.", "हर साल (45-54), फिर हर 2 साल में।",
    PersonStanding
  ),
  createScreening("sg2", "Cervical Cancer", "सर्वाइकल कैंसर", 
    "A test to check for precancerous cells on the cervix.", "गर्भाशय ग्रीवा पर कैंसर पूर्व कोशिकाओं की जांच के लिए एक परीक्षण।",
    "Women aged 21 to 65.", "21 से 65 वर्ष की महिलाएं।",
    "Pap Smear & HPV Test.", "पैप स्मीयर और एचपीवी टेस्ट।",
    "Every 3 years (Pap) or 5 years (HPV).", "हर 3 साल (पैप) या 5 साल (एचपीवी) में।",
    User
  ),
  createScreening("sg3", "Colorectal Cancer", "कोलोरेक्टल कैंसर", 
    "Visual examination of the colon to find polyps.", "पॉलीप्स खोजने के लिए कोलन की दृश्य परीक्षा।",
    "Adults aged 45 to 75.", "45 से 75 वर्ष के वयस्क।",
    "Colonoscopy.", "कोलोनोस्कोपी।",
    "Every 10 years.", "हर 10 साल में।",
    Activity
  ),
  createScreening("sg4", "Prostate Cancer", "प्रोस्टेट कैंसर", 
    "Blood test measuring Prostate-Specific Antigen levels.", "प्रोस्टेट-विशिष्ट एंटीजन स्तरों को मापने वाला रक्त परीक्षण।",
    "Men aged 50+ (45+ if high risk).", "50+ पुरुष (यदि उच्च जोखिम है तो 45+)।",
    "PSA Blood Test.", "पीएसए रक्त परीक्षण।",
    "Discuss with doctor based on PSA level.", "पीएसए स्तर के आधार पर डॉक्टर से चर्चा करें।",
    PersonStanding
  ),
  createScreening("sg5", "Lung Cancer", "फेफड़ों का कैंसर", 
    "Detailed X-ray scan for heavy smokers.", "भारी धूम्रपान करने वालों के लिए विस्तृत एक्स-रे स्कैन।",
    "Aged 50-80 with heavy smoking history.", "50-80 वर्ष की आयु, भारी धूम्रपान इतिहास के साथ।",
    "Low-Dose CT Scan.", "कम खुराक वाली सीटी स्कैन।",
    "Yearly.", "सालाना।",
    Wind
  ),
  createScreening("sg6", "Skin Cancer", "त्वचा कैंसर", 
    "Check skin for new or changing moles/spots.", "नए या बदलते तिल/धब्बों के लिए त्वचा की जाँच करें।",
    "Everyone, especially with fair skin.", "हर कोई, खासकर गोरी त्वचा वाले।",
    "Self-exam & Clinical Exam.", "आत्म-परीक्षण और नैदानिक परीक्षा।",
    "Self-exam monthly; Doctor annually.", "मासिक आत्म-परीक्षण; सालाना डॉक्टर द्वारा।",
    Sun
  ),
  createScreening("sg7", "Oral Cancer", "मुख का कैंसर", 
    "Inspection of mouth for sores or white patches.", "घावों या सफेद धब्बों के लिए मुंह का निरीक्षण।",
    "Tobacco/Alcohol users.", "तंबाकू/शराब उपयोगकर्ता।",
    "Dental Check-up.", "दंत जांच।",
    "Every 6-12 months.", "हर 6-12 महीने में।",
    Smile
  ),
  createScreening("sg8", "Testicular Cancer", "वृषण कैंसर", 
    "Manual check for lumps in testicles.", "अंडकोष में गांठों के लिए मैनुअल जांच।",
    "Men aged 15 to 35.", "15 से 35 वर्ष के पुरुष।",
    "Self-Examination.", "आत्म-परीक्षण।",
    "Monthly.", "मासिक।",
    Activity
  ),
  createScreening("sg9", "Genetic Risk", "आनुवंशिक जोखिम", 
    "DNA test for inherited mutations (e.g., BRCA).", "विरासत में मिले उत्परिवर्तन (जैसे, BRCA) के लिए डीएनए परीक्षण।",
    "Strong family history of cancer.", "कैंसर का मजबूत पारिवारिक इतिहास।",
    "Blood/Saliva Test.", "रक्त/लार परीक्षण।",
    "Once (if recommended).", "एक बार (यदि अनुशंसित हो)।",
    Dna
  ),
  createScreening("sg10", "Liver Cancer", "लिवर कैंसर", 
    "Imaging to detect tumors in the liver.", "लिवर में ट्यूमर का पता लगाने के लिए इमेजिंग।",
    "Those with Hepatitis B/C or Cirrhosis.", "हेपेटाइटिस बी/सी या सिरोसिस वाले लोग।",
    "Ultrasound & AFP Blood Test.", "अल्ट्रासाउंड और एएफपी रक्त परीक्षण।",
    "Every 6 months.", "हर 6 महीने में।",
    Activity
  ),
  createScreening("sg11", "Ovarian Cancer", "डिम्बग्रंथि कैंसर", 
    "Imaging and blood test for high-risk women.", "उच्च जोखिम वाली महिलाओं के लिए इमेजिंग और रक्त परीक्षण।",
    "High genetic risk (BRCA) or family history.", "उच्च आनुवंशिक जोखिम (BRCA) या पारिवारिक इतिहास।",
    "Transvaginal Ultrasound & CA-125.", "ट्रांसवेजिनल अल्ट्रासाउंड और CA-125।",
    "Consult doctor (typically annual).", "डॉक्टर से परामर्श करें (आमतौर पर सालाना)।",
    Flower2
  ),
  createScreening("sg12", "Thyroid Cancer", "थायराइड कैंसर", 
    "Physical check of the neck for lumps.", "गांठों के लिए गर्दन की शारीरिक जांच।",
    "Part of routine physical.", "नियमित शारीरिक जांच का हिस्सा।",
    "Neck Palpation.", "गर्दन का स्पर्श-परीक्षण।",
    "Every routine check-up.", "हर नियमित जांच में।",
    Activity
  ),
  createScreening("sg13", "Endometrial Cancer", "एंडोमेट्रियल कैंसर", 
    "Monitoring for abnormal bleeding.", "असामान्य रक्तस्राव की निगरानी।",
    "Women post-menopause.", "रजोनिवृत्ति के बाद महिलाएं।",
    "Symptom Awareness & Biopsy.", "लक्षण जागरूकता और बायोप्सी।",
    "Report symptoms immediately.", "लक्षणों की तुरंत रिपोर्ट करें।",
    User
  ),
  createScreening("sg14", "Stomach Cancer", "पेट का कैंसर", 
    "Internal viewing of stomach lining.", "पेट की परत का आंतरिक अवलोकन।",
    "High risk (family history, H. pylori).", "उच्च जोखिम (पारिवारिक इतिहास, एच. पाइलोरी)।",
    "Upper Endoscopy.", "ऊपरी एंडोस्कोपी।",
    "Based on risk factors.", "जोखिम कारकों के आधार पर।",
    Utensils
  ),
  createScreening("sg15", "Bladder Cancer", "मूत्राशय का कैंसर", 
    "Testing urine for blood or cancer cells.", "रक्त या कैंसर कोशिकाओं के लिए मूत्र का परीक्षण।",
    "High risk (chemical exposure, history).", "उच्च जोखिम (रासायनिक जोखिम, इतिहास)।",
    "Urinalysis / Cytology.", "मूत्र विश्लेषण / कोशिका विज्ञान।",
    "Based on doctor's advice.", "डॉक्टर की सलाह के आधार पर।",
    Droplet
  ),
  createScreening("sg16", "Pancreatic Cancer", "अग्नाशय का कैंसर", 
    "Advanced imaging for very high risk.", "बहुत उच्च जोखिम के लिए उन्नत इमेजिंग।",
    "Strong genetic history.", "मजबूत आनुवंशिक इतिहास।",
    "MRI or Endoscopic Ultrasound.", "एमआरआई या एंडोस्कोपिक अल्ट्रासाउंड।",
    "Annually starting age 50.", "50 साल की उम्र से सालाना।",
    Activity
  ),
  createScreening("sg17", "Breast MRI", "स्तन एमआरआई", 
    "Sensitive scan supplemental to mammogram.", "मैमोग्राम का पूरक संवेदनशील स्कैन।",
    "Women with very high lifetime risk (>20%).", "बहुत उच्च आजीवन जोखिम (>20%) वाली महिलाएं।",
    "MRI Scan.", "एमआरआई स्कैन।",
    "Annually (with mammogram).", "सालाना (मैमोग्राम के साथ)।",
    Magnet
  ),
  createScreening("sg18", "HPV Test", "एचपीवी परीक्षण", 
    "Detects the virus that causes cervical cancer.", "उस वायरस का पता लगाता है जो सर्वाइकल कैंसर का कारण बनता है।",
    "Women aged 30 to 65.", "30 से 65 वर्ष की महिलाएं।",
    "Cervical Swab.", "ग्रीवा स्वाब।",
    "Every 5 years (co-testing).", "हर 5 साल में (सह-परीक्षण)।",
    Shield
  ),
  createScreening("sg19", "Stool DNA Test", "मल डीएनए परीक्षण", 
    "Non-invasive test for colorectal cancer signs.", "कोलोरेक्टल कैंसर के संकेतों के लिए गैर-आक्रामक परीक्षण।",
    "Average risk adults 45+.", "औसत जोखिम वाले वयस्क 45+।",
    "Stool Sample Analysis.", "मल नमूना विश्लेषण।",
    "Every 3 years.", "हर 3 साल में।",
    Dna
  ),
  createScreening("sg20", "Full Body Checkup", "पूर्ण शारीरिक जांच", 
    "Comprehensive health assessment.", "व्यापक स्वास्थ्य मूल्यांकन।",
    "All adults.", "सभी वयस्क।",
    "Physical, Blood work, Vitals.", "शारीरिक, रक्त कार्य, विटल्स।",
    "Annually.", "सालाना।",
    Scan
  ),
];

export const CANCER_CATEGORIES = [
  { id: 'all', label: { en: 'All Types', hi: 'सभी प्रकार' } },
  { id: 'head-neck', label: { en: 'Head & Neck', hi: 'सिर और गर्दन' } },
  { id: 'chest', label: { en: 'Chest', hi: 'छाती' } },
  { id: 'blood', label: { en: 'Blood', hi: 'रक्त' } },
  { id: 'digestive', label: { en: 'Digestive', hi: 'पाचन' } },
  { id: 'urinary', label: { en: 'Urinary', hi: 'मूत्र' } },
  { id: 'female', label: { en: 'Female', hi: 'महिला' } },
  { id: 'male', label: { en: 'Male', hi: 'पुरुष' } },
  { id: 'skin', label: { en: 'Skin', hi: 'त्वचा' } },
  { id: 'general', label: { en: 'General', hi: 'सामान्य' } },
];

export const SURVIVORSHIP_LIST_ORIGINAL: MedicalItem[] = [
  {
    id: "surv1",
    name: { en: "Follow-up Care Plan", hi: "अनुवर्ती देखभाल योजना" },
    sections: [{ title: { en: "Why it's crucial", hi: "यह महत्वपूर्ण क्यों है" }, content: { en: "Regular check-ups help monitor your recovery, catch any recurrence early, and manage late side effects.", hi: "नियमित जांच आपकी रिकवरी की निगरानी करने, किसी भी पुनरावृत्ति को जल्दी पकड़ने और देर से होने वाले दुष्प्रभावों को प्रबंधित करने में मदद करती है।" } }],
    summary: { en: "A roadmap for your health after treatment.", hi: "उपचार के बाद आपके स्वास्थ्य के लिए एक रोडमैप।" },
    reference: "ASCO",
    icon: ClipboardCheck,
    impact: "high",
    startToday: { en: "Schedule your next follow-up appointment today.", hi: "आज ही अपनी अगली अनुवर्ती नियुक्ति निर्धारित करें।" }
  },
  {
    id: "surv2",
    name: { en: "Managing Fear of Recurrence", hi: "पुनरावृत्ति के डर का प्रबंधन" },
    sections: [{ title: { en: "It's normal", hi: "यह सामान्य है" }, content: { en: "Worrying about cancer coming back is common. Focusing on what you can control helps reduce anxiety.", hi: "कैंसर के वापस आने की चिंता करना आम है। आप जो नियंत्रित कर सकते हैं उस पर ध्यान केंद्रित करने से चिंता कम करने में मदद मिलती है।" } }],
    summary: { en: "Focus on the present moment.", hi: "वर्तमान क्षण पर ध्यान दें।" },
    reference: "Cancer.Net",
    icon: RefreshCcw,
    impact: "high",
    startToday: { en: "Practice 5 minutes of deep breathing when anxious.", hi: "चिंतित होने पर 5 मिनट गहरी सांस लेने का अभ्यास करें।" }
  },
  {
    id: "surv3",
    name: { en: "Returning to Work", hi: "काम पर लौटना" },
    sections: [{ title: { en: "Ease back in", hi: "आसानी से वापसी" }, content: { en: "Discuss a phased return or flexible hours with your employer as you rebuild your stamina.", hi: "जैसे-जैसे आप अपनी सहनशक्ति का पुनर्निर्माण करते हैं, अपने नियोक्ता के साथ चरणबद्ध वापसी या लचीले घंटों पर चर्चा करें।" } }],
    summary: { en: "Communication is key.", hi: "संचार महत्वपूर्ण है।" },
    reference: "Cancer and Careers",
    icon: Briefcase,
    impact: "significant",
    startToday: { en: "Write down a list of accommodations you might need.", hi: "उन सुविधाओं की सूची लिखें जिनकी आपको आवश्यकता हो सकती है।" }
  },
  {
    id: "surv4",
    name: { en: "Physical Rehabilitation", hi: "शारीरिक पुनर्वास" },
    sections: [{ title: { en: "Rebuilding Strength", hi: "शक्ति का पुनर्निर्माण" }, content: { en: "Physical therapy can help improve mobility, reduce pain, and manage lymphedema.", hi: "भौतिक चिकित्सा गतिशीलता में सुधार, दर्द को कम करने और लिम्फेडेमा का प्रबंधन करने में मदद कर सकती है।" } }],
    summary: { en: "Listen to your body's limits.", hi: "अपने शरीर की सीमाओं को सुनें।" },
    reference: "ACS",
    icon: Dumbbell,
    impact: "high",
    startToday: { en: "Take a gentle 15-minute walk.", hi: "15 मिनट की हल्की सैर करें।" }
  },
  {
    id: "surv5",
    name: { en: "Emotional Healing", hi: "भावनात्मक उपचार" },
    sections: [{ title: { en: "Processing feelings", hi: "भावनाओं को संसाधित करना" }, content: { en: "Allow yourself to feel grief, joy, or anger. Emotional recovery takes time, just like physical recovery.", hi: "अपने आप को दुःख, खुशी या क्रोध महसूस करने दें। भावनात्मक सुधार में समय लगता है, ठीक वैसे ही जैसे शारीरिक सुधार में।" } }],
    summary: { en: "Be patient with yourself.", hi: "अपने प्रति धैर्य रखें।" },
    reference: "NCI",
    icon: Heart,
    impact: "high",
    startToday: { en: "Journal one emotion you felt today.", hi: "आज आपने जो एक भावना महसूस की उसे जर्नल करें।" }
  },
  {
    id: "surv6",
    name: { en: "Healthy Lifestyle 2.0", hi: "स्वस्थ जीवन शैली 2.0" },
    sections: [{ title: { en: "New Beginning", hi: "नई शुरुआत" }, content: { en: "Use survivorship as a motivation to adopt healthier habits like a balanced diet and quitting smoking.", hi: "संतुलित आहार और धूम्रपान छोड़ने जैसी स्वस्थ आदतों को अपनाने के लिए उत्तरजीविता को प्रेरणा के रूप में उपयोग करें।" } }],
    summary: { en: "Small changes make a big difference.", hi: "छोटे बदलाव बड़ा अंतर लाते हैं।" },
    reference: "Harvard Health",
    icon: Leaf,
    impact: "significant",
    startToday: { en: "Swap one unhealthy snack for a fruit.", hi: "एक अस्वास्थ्यकर नाश्ते को फल से बदलें।" }
  },
  {
    id: "surv7",
    name: { en: "Support Groups", hi: "सहायता समूह" },
    sections: [{ title: { en: "Shared Experience", hi: "साझा अनुभव" }, content: { en: "Connecting with others who have been through similar journeys reduces isolation and provides practical tips.", hi: "समान यात्राओं से गुजरने वाले अन्य लोगों के साथ जुड़ने से अलगाव कम होता है और व्यावहारिक सुझाव मिलते हैं।" } }],
    summary: { en: "You are not alone.", hi: "आप अकेले नहीं हैं।" },
    reference: "CancerCare",
    icon: Users,
    impact: "significant",
    startToday: { en: "Search for a local or online survivor group.", hi: "स्थानीय या ऑनलाइन उत्तरजीवी समूह खोजें।" }
  },
  {
    id: "surv8",
    name: { en: "Chemo Brain Management", hi: "कीमो ब्रेन प्रबंधन" },
    sections: [{ title: { en: "Mental Clarity", hi: "मानसिक स्पष्टता" }, content: { en: "Cognitive changes are real. Use lists, calendars, and brain games to help improve memory and focus.", hi: "संज्ञानात्मक परिवर्तन वास्तविक हैं। स्मृति और ध्यान को बेहतर बनाने में मदद के लिए सूचियों, कैलेंडर और दिमागी खेलों का उपयोग करें।" } }],
    summary: { en: "Give your brain time to recover.", hi: "अपने दिमाग को ठीक होने के लिए समय दें।" },
    reference: "Mayo Clinic",
    icon: Brain,
    impact: "supporting",
    startToday: { en: "Start a daily to-do list.", hi: "एक दैनिक टू-डू सूची शुरू करें।" }
  },
  {
    id: "surv9",
    name: { en: "Fertility & Intimacy", hi: "प्रजनन क्षमता और अंतरंगता" },
    sections: [{ title: { en: "Open Communication", hi: "खुला संचार" }, content: { en: "Treatment can affect sexual health. Discuss concerns openly with your partner and doctor.", hi: "उपचार यौन स्वास्थ्य को प्रभावित कर सकता है। अपने साथी और डॉक्टर के साथ चिंताओं पर खुलकर चर्चा करें।" } }],
    summary: { en: "Seek specialized counseling if needed.", hi: "यदि आवश्यक हो तो विशेष परामर्श लें।" },
    reference: "Livestrong",
    icon: Baby,
    impact: "significant",
    startToday: { en: "Have an honest conversation with your partner.", hi: "अपने साथी के साथ ईमानदारी से बातचीत करें।" }
  },
  {
    id: "surv10",
    name: { en: "Financial Recovery", hi: "वित्तीय सुधार" },
    sections: [{ title: { en: "Managing Costs", hi: "लागत प्रबंधन" }, content: { en: "Cancer care is expensive. Look into insurance claims, assistance programs, and financial planning.", hi: "कैंसर की देखभाल महंगी है। बीमा दावों, सहायता कार्यक्रमों और वित्तीय योजना पर ध्यान दें।" } }],
    summary: { en: "Organize your medical bills.", hi: "अपने मेडिकल बिलों को व्यवस्थित करें।" },
    reference: "Triage Cancer",
    icon: Wallet,
    impact: "high",
    startToday: { en: "Review your insurance policy coverage.", hi: "अपनी बीमा पॉलिसी कवरेज की समीक्षा करें।" }
  },
  {
    id: "surv11",
    name: { en: "Nutrition for Survivors", hi: "उत्तरजीवियों के लिए पोषण" },
    sections: [{ title: { en: "Fueling Health", hi: "स्वास्थ्य को बढ़ावा" }, content: { en: "Focus on plant-based foods, lean proteins, and limiting processed meats to lower recurrence risk.", hi: "पुनरावृत्ति जोखिम को कम करने के लिए पौधे-आधारित खाद्य पदार्थों, लीन प्रोटीन और प्रसंस्कृत मांस को सीमित करने पर ध्यान दें।" } }],
    summary: { en: "Eat a rainbow of vegetables.", hi: "सब्जियों का इंद्रधनुष खाएं।" },
    reference: "AICR",
    icon: Utensils,
    impact: "high",
    startToday: { en: "Add a green salad to your dinner.", hi: "अपने रात के खाने में हरी सलाद शामिल करें।" }
  },
  {
    id: "surv12",
    name: { en: "Sleep Hygiene", hi: "नींद की स्वच्छता" },
    sections: [{ title: { en: "Restorative Sleep", hi: "पुनर्स्थापनात्मक नींद" }, content: { en: "Quality sleep boosts immunity and mood. Stick to a schedule and create a relaxing bedtime routine.", hi: "गुणवत्तापूर्ण नींद प्रतिरक्षा और मनोदशा को बढ़ाती है। एक कार्यक्रम पर टिके रहें और सोने का एक आरामदायक रूटीन बनाएं।" } }],
    summary: { en: "Make your bedroom a sanctuary.", hi: "अपने शयनकक्ष को एक अभयारण्य बनाएं।" },
    reference: "Sleep Foundation",
    icon: Moon,
    impact: "significant",
    startToday: { en: "Turn off screens 30 minutes before bed.", hi: "बिस्तर पर जाने से 30 मिनट पहले स्क्रीन बंद कर दें।" }
  },
  {
    id: "surv13",
    name: { en: "Stress Management", hi: "तनाव प्रबंधन" },
    sections: [{ title: { en: "Finding Calm", hi: "शांति पाना" }, content: { en: "Chronic stress can hinder recovery. Try meditation, yoga, or hobbies that bring you joy.", hi: "तनाव रिकवरी में बाधा डाल सकता है। ध्यान, योग या ऐसे शौक आजमाएं जो आपको खुशी दें।" } }],
    summary: { en: "Prioritize relaxation.", hi: "विश्राम को प्राथमिकता दें।" },
    reference: "NIH",
    icon: Smile,
    impact: "significant",
    startToday: { en: "Listen to calming music for 10 minutes.", hi: "10 मिनट तक शांत संगीत सुनें।" }
  },
  {
    id: "surv14",
    name: { en: "Relationships & Family", hi: "रिश्ते और परिवार" },
    sections: [{ title: { en: "Reconnecting", hi: "पुनः जुड़ना" }, content: { en: "Cancer changes dynamics. Patience and communication help rebuild normalcy with loved ones.", hi: "कैंसर गतिशीलता को बदल देता है। धैर्य और संचार प्रियजनों के साथ सामान्यता को फिर से बनाने में मदद करते हैं।" } }],
    summary: { en: "Share your gratitude with them.", hi: "उनके साथ अपना आभार साझा करें।" },
    reference: "Cancer Support Community",
    icon: Users,
    impact: "supporting",
    startToday: { en: "Call a friend just to say hello.", hi: "सिर्फ नमस्ते कहने के लिए किसी मित्र को कॉल करें।" }
  },
  {
    id: "surv15",
    name: { en: "Celebrating Milestones", hi: "मील के पत्थर का जश्न" },
    sections: [{ title: { en: "Marking Progress", hi: "प्रगति को चिह्नित करना" }, content: { en: "Celebrate treatment ends, 'cancerversaries', or simply feeling good. It reinforces hope.", hi: "उपचार के अंत, 'कैंसरवर्षगाँठ', या बस अच्छा महसूस करने का जश्न मनाएं। यह आशा को पुख्ता करता है।" } }],
    summary: { en: "Acknowledge how far you've come.", hi: "स्वीकार करें कि आप कितनी दूर आ गए हैं।" },
    reference: "Survivorship A to Z",
    icon: Calendar,
    impact: "supporting",
    startToday: { en: "Treat yourself to something small today.", hi: "आज अपने आप को कुछ छोटा उपहार दें।" }
  },
  {
    id: "surv16",
    name: { en: "Late Side Effects", hi: "देर से होने वाले दुष्प्रभाव" },
    sections: [{ title: { en: "Be Aware", hi: "जागरूक रहें" }, content: { en: "Some effects appear months or years later (e.g., heart issues, secondary cancers). Stay vigilant.", hi: "कुछ प्रभाव महीनों या वर्षों बाद दिखाई देते हैं (जैसे, हृदय की समस्याएं, द्वितीयक कैंसर)। सतर्क रहें।" } }],
    summary: { en: "Report new symptoms immediately.", hi: "नए लक्षणों की तुरंत रिपोर्ट करें।" },
    reference: "St. Jude",
    icon: Hourglass,
    impact: "high",
    startToday: { en: "Ask your doctor about specific long-term risks.", hi: "अपने डॉक्टर से विशिष्ट दीर्घकालिक जोखिमों के बारे में पूछें।" }
  },
  {
    id: "surv17",
    name: { en: "Advocacy & Volunteering", hi: "वकालत और स्वयंसेवा" },
    sections: [{ title: { en: "Giving Back", hi: "वापस देना" }, content: { en: "Many survivors find purpose in helping others. Share your story or volunteer to mentor new patients.", hi: "कई उत्तरजीवी दूसरों की मदद करने में उद्देश्य पाते हैं। अपनी कहानी साझा करें या नए रोगियों को सलाह देने के लिए स्वयंसेवा करें।" } }],
    summary: { en: "Turn your experience into empowerment.", hi: "अपने अनुभव को सशक्तिकरण में बदलें।" },
    reference: "ACS CAN",
    icon: Megaphone,
    impact: "supporting",
    startToday: { en: "Read a story from another survivor.", hi: "किसी अन्य उत्तरजीवी की कहानी पढ़ें।" }
  },
  {
    id: "surv18",
    name: { en: "Spiritual Growth", hi: "आध्यात्मिक विकास" },
    sections: [{ title: { en: "Inner Peace", hi: "आंतरिक शांति" }, content: { en: "Cancer often triggers deep reflection. Exploring spirituality or philosophy can provide comfort and meaning.", hi: "कैंसर अक्सर गहरे चिंतन को प्रेरित करता है। आध्यात्मिकता या दर्शन की खोज आराम और अर्थ प्रदान कर सकती है।" } }],
    summary: { en: "Connect with your inner self.", hi: "अपने भीतर से जुड़ें।" },
    reference: "Psychology Today",
    icon: Sun,
    impact: "supporting",
    startToday: { en: "Spend time in nature reflecting.", hi: "प्रकृति में चिंतन करते हुए समय बिताएं।" }
  },
  {
    id: "surv19",
    name: { en: "Body Image", hi: "शारीरिक छवि" },
    sections: [{ title: { en: "Acceptance", hi: "स्वीकृति" }, content: { en: "Scars or changes are signs of survival. Be kind to your body; it has fought hard for you.", hi: "निशान या परिवर्तन जीवित रहने के संकेत हैं। अपने शरीर के प्रति दयालु रहें; इसने आपके लिए कड़ी लड़ाई लड़ी है।" } }],
    summary: { en: "Your body is a warrior.", hi: "आपका शरीर एक योद्धा है।" },
    reference: "Look Good Feel Better",
    icon: User,
    impact: "significant",
    startToday: { en: "Look in the mirror and say one kind thing.", hi: "आईने में देखें और एक अच्छी बात कहें।" }
  },
  {
    id: "surv20",
    name: { en: "The New Normal", hi: "नया सामान्य" },
    sections: [{ title: { en: "Moving Forward", hi: "आगे बढ़ना" }, content: { en: "Life may be different, but it can be rich and fulfilling. Embrace the new perspective you've gained.", hi: "जीवन अलग हो सकता है, लेकिन यह समृद्ध और संतोषजनक हो सकता है। आपने जो नया दृष्टिकोण प्राप्त किया है उसे अपनाएं।" } }],
    summary: { en: "Cherish every day.", hi: "हर दिन संजोएं।" },
    reference: "NCCS",
    icon: Sunrise,
    impact: "high",
    startToday: { en: "Set one non-medical goal for this month.", hi: "इस महीने के लिए एक गैर-चिकित्सा लक्ष्य निर्धारित करें।" }
  }
];

export const SURVIVORSHIP_LIST = SURVIVORSHIP_LIST_ORIGINAL;