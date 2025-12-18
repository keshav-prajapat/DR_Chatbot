import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Chat, Type, Modality } from "@google/genai";
import { Sparkles, X, Send, User, Bot, Link as LinkIcon, ClipboardCopy, Loader2, MessageCircle, Phone, MapPin, Lightbulb, RefreshCcw, Speaker, Square, WifiOff, AlertTriangle, RefreshCw, Clock } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAppContext, useAiAssistant } from '../App';
import { CONTACT_INFO } from '../constants';

interface SearchResult {
  uri: string;
  title: string;
}

interface Message {
  id: number;
  sender: 'user' | 'ai';
  text?: string;
  imageUrl?: string;
  isImageLoading?: boolean;
  searchResults?: SearchResult[];
  isSearchLoading?: boolean;
  summary?: string;
  isError?: boolean;
}

// --- Audio Decoding Helpers (from Gemini Docs) ---
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const createAudioChunks = (text: string, maxLength: number = 220): string[] => {
    if (!text) return [];
    const sentences = text.match(/[^.!?।]+[.!?।]?/g) || [];
    const chunks: string[] = [];
    let currentChunk = "";

    for (const sentence of sentences) {
        const trimmedSentence = sentence.trim();
        if (!trimmedSentence) continue;

        if (currentChunk.length > 0 && (currentChunk.length + trimmedSentence.length + 1 > maxLength)) {
            chunks.push(currentChunk);
            currentChunk = trimmedSentence;
        } else {
            currentChunk = currentChunk ? `${currentChunk} ${trimmedSentence}` : trimmedSentence;
        }
    }

    if (currentChunk.length > 0) {
        chunks.push(currentChunk);
    }

    return chunks;
};


const MessageContent: React.FC<{ text: string }> = ({ text }) => {
    const { language } = useAppContext();
    const actionPatterns = useMemo(() => [
        {
            regex: new RegExp(CONTACT_INFO.whatsapp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
            label: { en: 'Chat on WhatsApp', hi: 'व्हाट्सएप पर चैट करें' },
            icon: MessageCircle,
            className: 'bg-green-500 hover:bg-green-600 text-white',
            href: CONTACT_INFO.whatsapp,
        },
        {
            regex: /tel:7597207640/g,
            label: { en: 'Call the Clinic', hi: 'क्लिनिक को कॉल करें' },
            icon: Phone,
            className: 'bg-blue-500 hover:bg-blue-600 text-white',
            href: `tel:${CONTACT_INFO.phone}`,
        },
        {
            regex: new RegExp(CONTACT_INFO.mapUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'),
            label: { en: 'Get Directions', hi: 'दिशा - निर्देश प्राप्त करें' },
            icon: MapPin,
            className: 'bg-indigo-500 hover:bg-indigo-600 text-white',
            href: CONTACT_INFO.mapUrl,
        },
    ], [language]);

    const combinedRegex = useMemo(() => new RegExp(actionPatterns.map(p => `(${p.regex.source})`).join('|'), 'g'), [actionPatterns]);
    const parts = text.split(combinedRegex).filter(part => part);

    return (
        <div className="font-sans prose prose-base dark:prose-invert max-w-none prose-p:my-3 prose-strong:font-bold prose-p:text-base prose-p:leading-relaxed" style={{ fontSize: '1.1rem', lineHeight: '1.75' }}>
            {parts.map((part, index) => {
                for (const pattern of actionPatterns) {
                    if (part.match(pattern.regex)) {
                        const Icon = pattern.icon;
                        return (
                            <a
                                key={index}
                                href={pattern.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 font-bold px-4 py-2 my-2 rounded-full text-sm no-underline shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 ${pattern.className}`}
                            >
                                <Icon size={16} />
                                <span>{pattern.label[language]}</span>
                            </a>
                        );
                    }
                }
                return part.split('\n').map((line, i) => (
                    <React.Fragment key={`${index}-${i}`}>
                        {line}
                        {i < part.split('\n').length - 1 && <br />}
                    </React.Fragment>
                ));
            })}
        </div>
    );
};

const generateGenericFollowUps = (lastResponse: string, lang: string): string[] => {
    const generic = {
        en: [
            "What should I do next?",
            "Can you simplify that further?",
            "What are the most important things to remember?",
            "Can you tell me a hopeful fact?",
            "How can I book a consultation?",
        ],
        hi: [
            "मुझे आगे क्या करना चाहिए?",
            "क्या आप इसे और सरल बना सकते हैं?",
            "सबसे महत्वपूर्ण बातें क्या हैं?",
            "क्या आप मुझे एक आशावादी तथ्य बता सकते हैं?",
            "मैं परामर्श कैसे बुक कर सकता हूँ?",
        ],
    };
    const currentGeneric = lang === 'en' ? generic.en : generic.hi;
    const filtered = currentGeneric.filter(q => 
        !lastResponse.toLowerCase().includes(q.toLowerCase().split(' ')[0]) &&
        (!q.toLowerCase().includes("consultation") || !lastResponse.toLowerCase().includes("appointment"))
    );
    return filtered.slice(0, 3);
};


const AiAssistant: React.FC = () => {
    const { language, playTick } = useAppContext();
    const { isAiAssistantOpen, toggleAiAssistant: originalToggle } = useAiAssistant();
    const location = useLocation();
    
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [copiedSummary, setCopiedSummary] = useState(false);
    const [suggestedFollowUps, setSuggestedFollowUps] = useState<string[]>([]);
    const [suggestionIndex, setSuggestionIndex] = useState(0);
    const isStreamingRef = useRef(false);
    
    // Quota Management
    const [quotaExpiry, setQuotaExpiry] = useState<number | null>(null);
    const [timeRemaining, setTimeRemaining] = useState(0);

    // Audio State - Hindi Only
    const [audioState, setAudioState] = useState<{ playingId: number | null; isLoading: boolean }>({
        playingId: null,
        isLoading: false,
    });
    const audioStateRef = useRef(audioState);
    useEffect(() => { audioStateRef.current = audioState }, [audioState]);

    const audioContextRef = useRef<AudioContext | null>(null);
    const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
    const audioQueueTimestampRef = useRef(0);
    
    // Cooldown Timer Effect
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (quotaExpiry) {
            interval = setInterval(() => {
                const remaining = Math.ceil((quotaExpiry - Date.now()) / 1000);
                if (remaining <= 0) {
                    setQuotaExpiry(null);
                    setTimeRemaining(0);
                } else {
                    setTimeRemaining(remaining);
                }
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [quotaExpiry]);

    const stopCurrentAudio = () => {
        audioSourcesRef.current.forEach(source => {
            try { source.stop(); } catch (e) { /* Already stopped or invalid state */ }
            source.disconnect();
        });
        audioSourcesRef.current.clear();
        setAudioState({ playingId: null, isLoading: false });
    };
    
    const toggleAiAssistant = () => {
        stopCurrentAudio();
        if (isLoading) {
            handleStop();
        }
        originalToggle();
    };

    const handleStop = () => {
        isStreamingRef.current = false;
        setIsLoading(false);
    };

    const scrollToBottom = () => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const systemPrompt = useMemo(() => `You are 'Asha', a friendly AI assistant for Dr. Narendra Rathore, a senior oncologist. Name means 'Hope'.
    
    **INSTRUCTIONS:**
    - **Short, concise answers (3-4 sentences).** No formatting symbols (*, #). Use dashes (-) for lists.
    - **Tone:** Supportive, efficient.
    - **Safety:** Not a doctor. For diagnosis, consult Dr. Rathore.
    - **Tokens:**
      - Phone: ${CONTACT_INFO.phone}
      - WhatsApp: ${CONTACT_INFO.whatsapp}
      - Location: ${CONTACT_INFO.mapUrl}
    
    **Features:**
    - Visuals: \`[GENERATE_IMAGE: "description"]\`
    - Trials: \`[SEARCH_TRIALS: "query"]\`
    - Follow-ups: JSON \`[FOLLOW_UPS: ["Q1", "Q2", "Q3"]]\`
    
    Context: Page ${location.pathname}.`, [language, location.pathname]);

    const getApiKey = () => {
        let key = undefined;
        // 1. Try standard process.env
        try {
            // @ts-ignore
            if (typeof process !== 'undefined' && process.env?.API_KEY) key = process.env.API_KEY;
        } catch (e) {}
        // 2. Try import.meta.env
        if (!key) {
            try {
                // @ts-ignore
                if (typeof import.meta !== 'undefined' && import.meta.env) {
                    // @ts-ignore
                    if (import.meta.env.VITE_API_KEY) key = import.meta.env.VITE_API_KEY;
                    // @ts-ignore
                    else if (import.meta.env.API_KEY) key = import.meta.env.API_KEY;
                }
            } catch (e) {}
        }
        // 3. Try standard CRA prefix
        if (!key) {
            try {
                // @ts-ignore
                if (typeof process !== 'undefined' && process.env?.REACT_APP_API_KEY) key = process.env.REACT_APP_API_KEY;
            } catch (e) {}
        }
        return key;
    };

    const handleQuotaError = () => {
        // Set a 60-second cooldown
        setQuotaExpiry(Date.now() + 60000); 
        return language === 'en'
            ? "I'm experiencing high traffic. Taking a quick 60-second break to recharge."
            : "उच्च ट्रैफ़िक का पता चला। मैं रिचार्ज करने के लिए 60 सेकंड का ब्रेक ले रही हूँ।";
    };

    const getErrorMessage = (error: any) => {
        const errStr = JSON.stringify(error);
        const errMsg = error?.message || '';
        const isQuota = errStr.includes('429') || errStr.includes('RESOURCE_EXHAUSTED') || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');
        
        if (isQuota) {
            return handleQuotaError();
        }
        return language === 'en'
            ? "I encountered an issue. Please try again."
            : "मुझे एक समस्या का सामना करना पड़ा। कृपया पुनः प्रयास करें।";
    };

    const initChat = () => {
        try {
            const apiKey = getApiKey();
            if (!apiKey) return false;

            const ai = new GoogleGenAI({ apiKey });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: { systemInstruction: systemPrompt },
            });
            return true;
        } catch (error) {
            console.error("Failed to initialize chat:", error);
            return false;
        }
    };

    const handleApiCall = async (textToSend: string) => {
      if (!chatRef.current) {
          if (!initChat()) {
              setMessages(prev => [...prev, { 
                  id: Date.now() + 1, 
                  text: language === 'en' ? "System Error: API Key missing." : "सिस्टम त्रुटि: API कुंजी गायब है।", 
                  sender: 'ai', isError: true
              }]);
              return;
          }
      }

      setIsLoading(true);
      isStreamingRef.current = true;
      const aiMessageId = Date.now() + 1;
      setMessages(prev => [...prev, { id: aiMessageId, sender: 'ai', text: '' }]);

      try {
        const result = await chatRef.current!.sendMessageStream({ message: textToSend });
        let fullText = '';
        
        for await (const chunk of result) {
            if (!isStreamingRef.current) break; 
            const chunkText = chunk.text;
            if (chunkText) {
                fullText += chunkText;
                setMessages(prev => prev.map(msg => 
                    msg.id === aiMessageId ? { ...msg, text: fullText.replace(/[*#]/g, '') } : msg
                ));
            }
        }

        if (!isStreamingRef.current) return;

        let processedText = fullText.replace(/[*#]/g, '').trim();
        let extractedFollowUps: string[] = [];

        const followUpsMatch = processedText.match(/\[FOLLOW_UPS:([\s\S]*?)\]/);
        if (followUpsMatch && followUpsMatch[1]) {
            try {
                const jsonStr = followUpsMatch[1].trim();
                if (jsonStr.startsWith('[') && jsonStr.endsWith(']')) {
                    extractedFollowUps = JSON.parse(jsonStr);
                }
            } catch (parseError) {}
            processedText = processedText.replace(followUpsMatch[0], '').trim();
        }

        const imageMatch = processedText.match(/\[GENERATE_IMAGE:\s*"([\s\S]*?)"\]/);
        const searchMatch = processedText.match(/\[SEARCH_TRIALS:\s*"([\s\S]*?)"\]/);
        const summaryMatch = processedText.match(/```summary\n([\s\S]*?)\n```/);
        const summaryText = summaryMatch ? summaryMatch[1] : undefined;
        if (summaryMatch) processedText = processedText.replace(/```summary\n([\s\S]*?)\n```/, '').trim();

        setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, text: processedText, summary: summaryText } : msg
        ));

        setSuggestedFollowUps(extractedFollowUps.length > 0 ? extractedFollowUps : generateGenericFollowUps(processedText || "", language));
        setSuggestionIndex(0);

        if (imageMatch && imageMatch[1]) callImageGeneration(imageMatch[1]);
        else if (searchMatch && searchMatch[1]) callClinicalTrialSearch(searchMatch[1]);

      } catch (error) {
          console.error("AI chat error:", error);
          const errorText = getErrorMessage(error);
          setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId ? { ...msg, text: (msg.text || "") + "\n\n" + errorText, isError: true } : msg
          ));
          setSuggestedFollowUps(generateGenericFollowUps("", language));
      } finally {
          setIsLoading(false);
          isStreamingRef.current = false;
      }
    };
    
    const callImageGeneration = async (prompt: string) => {
        const apiKey = getApiKey();
        if (!apiKey) return;

        const loadingMessage: Message = { id: Date.now() + 1, sender: 'ai', isImageLoading: true, text: language === 'en' ? 'Generating your diagram...' : 'आपका चित्र बना रहा हूँ...' };
        setMessages(prev => [...prev, loadingMessage]);

        try {
            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: prompt }] }
            });

            let base64EncodeString: string | undefined;
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    base64EncodeString = part.inlineData.data;
                    break;
                }
            }
            
            if (base64EncodeString) {
                const imageUrl = `data:image/png;base64,${base64EncodeString}`;
                setMessages(prev => prev.map(m => m.id === loadingMessage.id ? { ...m, isImageLoading: false, imageUrl } : m));
                setMessages(prev => [...prev, { id: Date.now() + 2, sender: 'ai', text: language === 'en' ? 'I hope this diagram helps to visualize it!' : 'मुझे आशा है कि यह चित्र इसे कल्पना करने में मदद करता है!' }]);
            } else {
                throw new Error("No image data");
            }
        } catch (error: any) {
            console.error("Image gen error:", error);
            const errorText = getErrorMessage(error);
            setMessages(prev => prev.map(m => m.id === loadingMessage.id ? { ...m, isImageLoading: false, text: errorText } : m));
        }
    };

    const callClinicalTrialSearch = async (query: string) => {
        const apiKey = getApiKey();
        if (!apiKey) return;

        const loadingMessage: Message = { id: Date.now() + 1, sender: 'ai', isSearchLoading: true, text: `${language === 'en' ? 'Searching for clinical trials related to' : 'से संबंधित क्लिनिकल परीक्षणों की खोज की जा रही है'} "${query}"...` };
        setMessages(prev => [...prev, loadingMessage]);

        try {
            const ai = new GoogleGenAI({ apiKey });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `Summarize the importance of clinical trials for ${query}. Keep it short.`,
                config: { tools: [{googleSearch: {}}] },
            });

            let text = response.text?.replace(/[*#]/g, '');
            const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
            const searchResults: SearchResult[] = chunks?.map((chunk: any) => ({
                uri: chunk.web.uri,
                title: chunk.web.title
            })).filter((v: SearchResult, i: number, a: SearchResult[]) => a.findIndex(t => (t.uri === v.uri)) === i); 

            setMessages(prev => prev.map(m => m.id === loadingMessage.id ? { ...m, isSearchLoading: false, text, searchResults } : m));
        } catch (error: any) {
            console.error("Search error:", error);
            const errorText = getErrorMessage(error);
            setMessages(prev => prev.map(m => m.id === loadingMessage.id ? { ...m, isSearchLoading: false, text: errorText } : m));
        }
    };
    
    const handleSend = async (e?: React.FormEvent<HTMLFormElement>, prompt?: string) => {
        if (e) e.preventDefault();
        playTick();

        if (quotaExpiry) return; // Prevent send if cooling down

        if (!navigator.onLine) {
            const offlineMsg: Message = {
                id: Date.now(),
                sender: 'ai',
                text: language === 'en' ? "It seems you are offline. Please check your connection." : "ऐसा लगता है कि आप ऑफ़लाइन हैं। कृपया अपना कनेक्शन जांचें।"
            };
            setMessages(prev => [...prev, offlineMsg]);
            return;
        }

        const textToSend = (prompt || input).trim();
        if (!textToSend || isLoading) return;

        setSuggestedFollowUps([]);
        setInput('');
        setMessages(prev => [...prev, { id: Date.now(), text: textToSend, sender: 'user' }]);
        await handleApiCall(textToSend);
    };

    const handleRetry = (errorMsgId: number) => {
        playTick();
        if (quotaExpiry) return; // Prevent retry if cooling down

        const errorIndex = messages.findIndex(m => m.id === errorMsgId);
        if (errorIndex > 0) {
            const previousUserMsg = messages[errorIndex - 1];
            if (previousUserMsg && previousUserMsg.sender === 'user' && previousUserMsg.text) {
                setMessages(prev => prev.filter(m => m.id !== errorMsgId));
                handleApiCall(previousUserMsg.text);
            }
        }
    };

    const handlePlayAudio = async (message: Message) => {
        if (quotaExpiry) return; // Prevent audio gen if cooling down
        if (audioStateRef.current.playingId === message.id) {
            stopCurrentAudio();
            return;
        }
    
        stopCurrentAudio();
        if (!message.text) return;
        setAudioState({ playingId: message.id, isLoading: true });
    
        try {
            const apiKey = getApiKey();
            if (!apiKey) throw new Error("Missing API Key");

            if (!audioContextRef.current) audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            if (audioContextRef.current.state === 'suspended') await audioContextRef.current.resume();
    
            const ai = new GoogleGenAI({ apiKey });
            const cleanText = message.text.replace(/[*#_`\[\]()]/g, '').replace(/\s+/g, ' ').trim();

            let textToProcess = "";
            try {
                const translationResponse = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: `Summarize the following text into 1 or 2 sentences of very simple, conversational Hindi. Output ONLY the Hindi text.\n\n"${cleanText}"`,
                });
                textToProcess = translationResponse.text?.replace(/[*#_]/g, '') || "";
            } catch (tError) {
                throw tError;
            }

            if (!textToProcess) throw new Error("Empty translation");

            const chunks = createAudioChunks(textToProcess, 220);
            audioQueueTimestampRef.current = audioContextRef.current.currentTime;
            let isFirstChunkProcessed = false;
    
            for (const chunk of chunks) {
                if (audioStateRef.current.playingId !== message.id) break;
                let retryCount = 1;
                let base64Audio = undefined;

                while (retryCount >= 0) {
                    try {
                        const ttsResponse = await ai.models.generateContent({
                            model: "gemini-2.5-flash-preview-tts",
                            contents: [{ parts: [{ text: chunk }] }],
                            config: { responseModalities: [Modality.AUDIO], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } } },
                        });
                        base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
                        break; 
                    } catch (e) {
                        retryCount--;
                        if (retryCount < 0) console.error("TTS Chunk Failed");
                        else await new Promise(r => setTimeout(r, 1000));
                    }
                }
    
                if (!base64Audio || !audioContextRef.current) continue;
                if (!isFirstChunkProcessed) {
                    setAudioState(prev => ({ ...prev, isLoading: false }));
                    isFirstChunkProcessed = true;
                }
                if (audioStateRef.current.playingId !== message.id) break;
    
                const audioBuffer = await decodeAudioData(decode(base64Audio), audioContextRef.current, 24000, 1);
                const source = audioContextRef.current.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioContextRef.current.destination);
    
                source.onended = () => {
                    audioSourcesRef.current.delete(source);
                    if (audioSourcesRef.current.size === 0 && audioStateRef.current.playingId === message.id) {
                        setAudioState({ playingId: null, isLoading: false });
                    }
                };
                
                const nextStartTime = Math.max(audioQueueTimestampRef.current, audioContextRef.current.currentTime);
                source.start(nextStartTime);
                audioQueueTimestampRef.current = nextStartTime + audioBuffer.duration;
                audioSourcesRef.current.add(source);
            }
    
            if (!isFirstChunkProcessed) setAudioState({ playingId: null, isLoading: false });
    
        } catch (error: any) {
            console.error("Audio error:", error);
            const errorText = getErrorMessage(error);
            const errorMessage: Message = { id: Date.now() + 1, text: errorText, sender: 'ai' };
            setMessages(prev => [...prev, errorMessage]);
            stopCurrentAudio();
        }
    };


    useEffect(() => {
        if (isAiAssistantOpen) {
            const success = initChat();
            const copy = language === 'en' ? {
                default: "Hello! I'm Asha. I can explain complex topics, help you prepare for an appointment, or even generate a diagram to make things clearer. How can I bring you hope today?"
            } : {
                default: "नमस्ते! मैं आशा हूँ। मैं जटिल विषयों को समझा सकती हूँ, अपॉइंटमेंट के लिए तैयार करने में मदद कर सकती हूँ, या चीजों को स्पष्ट करने के लिए एक चित्र भी बना सकती हूँ। आज मैं आपकी मदद कैसे कर सकती हूँ?"
            };
            
            if (messages.length === 0) {
                const welcomeMessage = { id: Date.now(), text: copy.default, sender: 'ai' as const };
                if (!success) {
                    setMessages([welcomeMessage, { 
                        id: Date.now() + 1, 
                        text: language === 'en' ? "⚠️ API Key missing. Chat unavailable." : "⚠️ API कुंजी गायब है। चैट अनुपलब्ध है।", 
                        sender: 'ai' as const, isError: true 
                    }]);
                } else {
                    setMessages([welcomeMessage]);
                }
            }
        } else {
            setMessages([]);
            chatRef.current = null;
            setSuggestedFollowUps([]);
            setQuotaExpiry(null);
        }
    }, [isAiAssistantOpen, language, systemPrompt, location.pathname]);

    const quickActions = [
      { prompt: {en: "How do I book an appointment?", hi: "मैं अपॉइंटमेंट कैसे बुक करूं?"}, label: { en: "Book Appointment", hi: "अपॉइंटमेंट बुक करें" } },
      { prompt: {en: "Explain chemotherapy in simple terms.", hi: "कीमोथेरेपी को सरल शब्दों में समझाएं।"}, label: { en: "Explain a Treatment", hi: "एक उपचार समझाएं" } },
      { prompt: {en: "What are common cancer symptoms?", hi: "आम कैंसर के लक्षण क्या हैं?"}, label: { en: "Common Symptoms?", hi: "सामान्य लक्षण?" } },
      { prompt: {en: "How do I prepare for my first visit?", hi: "मैं अपनी पहली मुलाकात की तैयारी कैसे करूं?"}, label: { en: "Prepare for Visit", hi: "विजिट की तैयारी करें" } },
    ];
    
    return (
        <AnimatePresence>
            {isAiAssistantOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm"
                    onClick={toggleAiAssistant}
                />
            )}
            {isAiAssistantOpen && (
                 <motion.div
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "100%", opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 40 }}
                    className="fixed bottom-0 right-0 md:bottom-8 md:right-8 z-[101] w-full md:w-[420px] h-full md:h-[700px] bg-white/80 dark:bg-slate-950/80 backdrop-blur-3xl md:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-slate-800"
                >
                    <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-slate-200/80 dark:border-slate-800/80 bg-transparent relative">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-royal-700 to-royal-900 dark:from-gold-500 dark:to-gold-600 flex items-center justify-center text-white shadow-lg animate-gradient-slow bg-[length:200%_200%]">
                                <Sparkles size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Asha</h3>
                                <div className="flex items-center gap-2">
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                        {language === 'en' ? "Your AI Health Assistant" : "आपकी AI स्वास्थ्य सहायक"}
                                    </p>
                                    {!navigator.onLine && (
                                        <WifiOff size={12} className="text-red-500" />
                                    )}
                                </div>
                            </div>
                        </div>
                        <button onClick={toggleAiAssistant} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
                            <X size={20} />
                        </button>
                    </header>

                    {/* Quota Exceeded Banner */}
                    <AnimatePresence>
                        {quotaExpiry && (
                            <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-4 py-3 flex items-center gap-3 text-xs font-bold border-b border-amber-200 dark:border-amber-800/50"
                            >
                                <Clock size={16} className="animate-pulse" />
                                <div className="flex-1">
                                    {language === 'en' ? "High traffic. Recharging..." : "उच्च ट्रैफ़िक। रिचार्ज हो रहा है..."}
                                </div>
                                <div className="px-2 py-1 bg-amber-200 dark:bg-amber-800/50 rounded text-amber-900 dark:text-amber-100 font-mono">
                                    {timeRemaining}s
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex-grow overflow-y-auto p-4 space-y-6">
                        {messages.map(msg => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`w-full flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`
                                    flex flex-col max-w-[90%] md:max-w-[85%] rounded-2xl shadow-lg
                                    ${msg.sender === 'user' 
                                        ? 'bg-royal-800 text-white rounded-tr-none' 
                                        : 'bg-white dark:bg-slate-800 rounded-tl-none border border-slate-200 dark:border-slate-700'
                                    }`
                                }>
                                    {/* HEADER */}
                                    <div className={`
                                        flex items-center gap-2.5 p-3 border-b
                                        ${msg.sender === 'user' 
                                            ? 'border-white/20 text-white' 
                                            : 'border-slate-100 dark:border-slate-700 text-slate-800 dark:text-white'
                                        }`
                                    }>
                                        {msg.sender === 'ai' ? (
                                            <>
                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-royal-100 to-royal-200 dark:from-gold-900/50 dark:to-gold-900/80 flex-shrink-0 flex items-center justify-center text-royal-700 dark:text-gold-400">
                                                    <Bot size={16} />
                                                </div>
                                                <span className="text-sm font-bold">Asha</span>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center text-slate-500">
                                                    <User size={16} />
                                                </div>
                                                <span className="text-sm font-bold">You</span>
                                            </>
                                        )}
                                    </div>

                                    {/* CONTENT */}
                                    <div className={`p-1 ${msg.sender === 'user' ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                                        <div className="px-3 py-2">
                                            {/* Error Indicator */}
                                            {msg.isError && (
                                                <div className="flex items-center justify-between gap-2 mb-2 text-red-500 dark:text-red-400 text-xs font-bold bg-red-50 dark:bg-red-900/10 p-2 rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        <AlertTriangle size={14} className="flex-shrink-0" />
                                                        <span>Issue Detected</span>
                                                    </div>
                                                    <button 
                                                        onClick={() => handleRetry(msg.id)}
                                                        disabled={!!quotaExpiry}
                                                        className={`flex items-center gap-1 bg-white dark:bg-slate-800 border border-red-200 dark:border-red-800 px-2 py-1 rounded-md shadow-sm transition-all active:scale-95 ${!!quotaExpiry ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md'}`}
                                                    >
                                                        <RefreshCw size={12} />
                                                        <span>Retry</span>
                                                    </button>
                                                </div>
                                            )}

                                            {/* Loading Indicator */}
                                            {isLoading && msg.id === messages[messages.length - 1].id && msg.sender === 'ai' && !msg.text && (
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Loader2 size={16} className="animate-spin text-slate-500"/>
                                                    <span className="text-sm italic text-slate-500">{language === 'en' ? 'Thinking...' : 'सोच रहा हूँ...'}</span>
                                                </div>
                                            )}

                                            {msg.text && <MessageContent text={msg.text} />}
                                            
                                            {(msg.isImageLoading && !msg.imageUrl) && (
                                                <div className="flex items-center gap-2">
                                                    <Loader2 size={16} className="animate-spin text-slate-500"/> 
                                                    <span className="text-sm italic text-slate-500">{msg.text}</span>
                                                </div>
                                            )}
                                            
                                            {msg.imageUrl && (
                                                <div className="mt-2 space-y-2">
                                                    <p className="text-sm italic text-slate-600 dark:text-slate-400">
                                                        {language === 'en' ? 'Here is a simple diagram to help explain:' : 'यहाँ समझाने में मदद करने के लिए एक सरल चित्र है:'}
                                                    </p>
                                                    <div className="p-2 bg-white dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600/50 shadow-sm">
                                                        <img src={msg.imageUrl} alt="Generated diagram" className="rounded-lg w-full h-auto" />
                                                    </div>
                                                </div>
                                            )}

                                            {msg.isSearchLoading && <div className="flex items-center gap-2"><Loader2 size={16} className="animate-spin text-slate-500"/> <span className="text-sm italic text-slate-500">{msg.text}</span></div>}
                                            {msg.searchResults && (
                                                <div className="mt-4">
                                                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Sources:</h4>
                                                    <div className="space-y-2">
                                                        {msg.searchResults.map((result, i) => (
                                                            <a key={i} href={result.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 hover:underline">
                                                                <LinkIcon size={12} /> <span className="truncate">{result.title}</span>
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {msg.summary && (
                                                <div className="mt-4 p-3 bg-white/50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700">
                                                    <pre className="text-sm whitespace-pre-wrap font-sans">{msg.summary}</pre>
                                                    <button 
                                                        onClick={() => { navigator.clipboard.writeText(msg.summary!); setCopiedSummary(true); setTimeout(() => setCopiedSummary(false), 2000); }}
                                                        className="text-xs font-bold mt-2 flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                                                    >
                                                        <ClipboardCopy size={12} /> {copiedSummary ? (language === 'en' ? 'Copied!' : 'कॉपी किया!') : (language === 'en' ? 'Copy Summary' : 'सारांश कॉपी करें')}
                                                    </button>
                                                </div>
                                            )}

                                            {/* Audio Button */}
                                            {msg.sender === 'ai' && msg.text && !isLoading && !msg.isError && (
                                                <div className="mt-3 flex items-center justify-end border-t border-slate-200/80 dark:border-slate-700/50 pt-2">
                                                    <button
                                                        onClick={() => handlePlayAudio(msg)}
                                                        disabled={!!quotaExpiry}
                                                        className={`
                                                            group relative flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-full transition-all duration-300
                                                            ${audioState.playingId === msg.id 
                                                                ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md' 
                                                                : !!quotaExpiry ? 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:text-orange-600 dark:hover:text-orange-400'
                                                            }
                                                        `}
                                                        title="Listen in Hindi"
                                                    >
                                                        {audioState.playingId === msg.id && audioState.isLoading ? (
                                                            <Loader2 size={14} className="animate-spin" />
                                                        ) : audioState.playingId === msg.id ? (
                                                             <div className="relative flex items-center justify-center">
                                                                <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-30 animate-ping"></span>
                                                                <Square size={12} className="fill-current relative z-10" />
                                                            </div>
                                                        ) : (
                                                            <Speaker size={16} className="transition-transform group-hover:scale-110" />
                                                        )}
                                                        <span className="text-xs font-bold tracking-wide">
                                                            {audioState.playingId === msg.id ? (audioState.isLoading ? 'Loading...' : 'Stop') : 'Hindi'}
                                                        </span>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        {messages.length < 2 && (
                            <div className="pt-4">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-center">Quick Actions</p>
                                <div className="grid grid-cols-2 gap-2">
                                {quickActions.map(action => (
                                    <button key={action.prompt.en} onClick={() => handleSend(undefined, action.prompt.en)} disabled={!!quotaExpiry} className="text-center p-3 bg-slate-100 dark:bg-slate-800/50 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                        {action.label[language]}
                                    </button>
                                ))}
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <footer className="flex-shrink-0 p-4 border-t border-slate-200/80 dark:border-slate-800/80">
                        {suggestedFollowUps.length > 0 && !isLoading && !quotaExpiry && (
                            <div className="mb-3 flex gap-2 justify-center items-center">
                                <motion.button
                                    key={suggestionIndex}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.05 }}
                                    onClick={() => handleSend(undefined, suggestedFollowUps[suggestionIndex])}
                                    className="inline-flex flex-grow items-center gap-2 px-3 py-1.5 rounded-full bg-royal-100 dark:bg-royal-900/30 text-royal-700 dark:text-royal-300 text-xs font-medium hover:bg-royal-200 dark:hover:bg-royal-900/50 transition-colors text-left min-w-0"
                                >
                                    <Lightbulb size={12} className="flex-shrink-0" />
                                    <span className="truncate">{suggestedFollowUps[suggestionIndex]}</span>
                                </motion.button>
                                {suggestedFollowUps.length > 1 && (
                                     <motion.button
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.1 }}
                                        onClick={() => {
                                            playTick();
                                            setSuggestionIndex(prev => (prev + 1) % suggestedFollowUps.length);
                                        }}
                                        className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors flex-shrink-0"
                                        aria-label="Next suggestion"
                                    >
                                        <RefreshCcw size={14} />
                                    </motion.button>
                                )}
                            </div>
                        )}
                        <form onSubmit={handleSend} className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                placeholder={quotaExpiry ? (language === 'en' ? `Wait ${timeRemaining}s...` : `प्रतीक्षा करें ${timeRemaining}s...`) : (language === 'en' ? "Ask anything..." : "कुछ भी पूछें...")}
                                className={`w-full bg-slate-100 dark:bg-slate-800 pl-4 pr-12 py-3 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-royal-500 dark:focus:ring-gold-500 transition-all duration-300 placeholder:text-slate-500 ${isLoading || quotaExpiry ? 'opacity-60 cursor-not-allowed bg-slate-200 dark:bg-slate-900' : ''}`}
                                disabled={isLoading || !!quotaExpiry}
                            />
                            {isLoading ? (
                                <button type="button" onClick={handleStop} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-red-500 text-white rounded-lg flex items-center justify-center transition-all hover:bg-red-600 active:scale-95 animate-pulse">
                                    <Square size={14} fill="currentColor" />
                                </button>
                            ) : (
                                <button type="submit" disabled={!input.trim() || !!quotaExpiry} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-royal-800 dark:bg-gold-500 text-white dark:text-slate-900 rounded-lg flex items-center justify-center transition-all disabled:opacity-50 disabled:scale-95 hover:scale-105 active:scale-95">
                                    <Send size={18} />
                                </button>
                            )}
                        </form>
                         <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 mt-2 px-4">
                            {language === 'en' 
                                ? "Asha may display inaccurate info. Always confirm with Dr. Rathore."
                                : "आशा गलत जानकारी प्रदर्शित कर सकती है। हमेशा डॉ. राठौड़ से पुष्टि करें।"
                            }
                        </p>
                    </footer>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default AiAssistant;