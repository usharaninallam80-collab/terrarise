
import React, { useState, useEffect, useRef, useContext } from 'react';
import { Bot, X, Send, Mic, MicOff, Volume2, VolumeX, Sparkles, User, BrainCircuit, MessageSquareText } from 'lucide-react';
import { LanguageContext } from '../App';
import { GoogleGenAI } from "@google/genai";
import { Message, LandListing } from '../types';

interface AIAssistantProps {
  listings: LandListing[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ listings }) => {
  const { t, lang } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: 'Namaste! I am Bhoomi AI. I can help you find land, guide you on crops like Paddy, or explain rental agreements. How can I assist you today?', 
      timestamp: new Date() 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognition = useRef<any>(null);

  useEffect(() => {
    if (SpeechRecognition) {
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false;
      recognition.current.interimResults = false;
      
      const langMap: Record<string, string> = {
        'en': 'en-US', 'hi': 'hi-IN', 'te': 'te-IN', 'ta': 'ta-IN', 
        'kn': 'kn-IN', 'ml': 'ml-IN', 'mr': 'mr-IN', 'gu': 'gu-IN'
      };
      recognition.current.lang = langMap[lang] || 'en-US';

      recognition.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        handleSend(transcript, true);
        setIsListening(false);
      };

      recognition.current.onerror = () => setIsListening(false);
      recognition.current.onend = () => setIsListening(false);
    }
  }, [lang]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langMap: Record<string, string> = {
        'en': 'en-US', 'hi': 'hi-IN', 'te': 'te-IN', 'ta': 'ta-IN'
      };
      utterance.lang = langMap[lang] || 'en-US';
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (textToSubmit?: string, fromVoice = false) => {
    const text = textToSubmit || inputText;
    if (!text.trim()) return;

    const userMessage: Message = { 
      role: 'user', 
      text, 
      timestamp: new Date(),
      isVoice: fromVoice
    };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemPrompt = `
        You are Bhoomi AI, a helpful agricultural and land assistant for rural India.
        Strict Rules:
        1. Grounded Reality: ONLY provide land details from this database: ${JSON.stringify(listings)}.
        2. Format: If suggesting lands, use a list format with Title, Price, and Location.
        3. Startup Guide: If asked about farming (like paddy), explain the process from seed selection to harvest simply.
        4. Matching: Match user budget and purpose to existing listings. If none found, explain why (e.g., budget too low).
        5. Language: Reply ONLY in ${lang}.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: text,
        config: { systemInstruction: systemPrompt }
      });

      const aiText = response.text || "I'm sorry, I couldn't process that.";
      const modelMessage: Message = { role: 'model', text: aiText, timestamp: new Date() };
      setMessages(prev => [...prev, modelMessage]);
      
      if (fromVoice) speakText(aiText);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Something went wrong. Please try again later.", timestamp: new Date() }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognition.current?.stop();
    } else {
      setIsListening(true);
      recognition.current?.start();
    }
  };

  return (
    <>
      {/* Floating Action Button - Positioned TOP-RIGHT on home page context or consistent top-right for accessibility */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-24 right-6 w-14 h-14 bg-orange-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[70] group"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
        {!isOpen && (
          <span className="absolute -bottom-2 -left-2 bg-green-600 text-white text-[8px] font-black px-2 py-0.5 rounded-full shadow-lg">
            AI ASSISTANT
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 md:inset-auto md:top-24 md:right-24 md:w-[400px] md:h-[650px] bg-white md:rounded-[2.5rem] shadow-2xl flex flex-col z-[80] animate-in fade-in zoom-in-95 duration-200 border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-green-600 p-6 flex items-center justify-between text-white shadow-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center border border-white/20">
                <BrainCircuit size={28} />
              </div>
              <div>
                <h3 className="font-black text-lg tracking-tight uppercase">Bhoomi AI</h3>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-2 h-2 rounded-full animate-pulse ${isSpeaking ? 'bg-orange-400' : 'bg-green-300'}`}></span>
                  <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
                    {isSpeaking ? t('speaking') : isListening ? t('listening') : 'Online'}
                  </p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-gray-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[1.5rem] p-4 shadow-sm relative ${
                  m.role === 'user' ? 'bg-green-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                  <div className={`flex items-center space-x-2 mb-2 ${m.role === 'user' ? 'text-green-100' : 'text-gray-400'}`}>
                    {m.role === 'user' ? <User size={12} /> : <Sparkles size={12} />}
                    <span className="text-[9px] uppercase font-black tracking-widest">{m.role === 'user' ? 'You' : 'Bhoomi Assistant'}</span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{m.text}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[9px] opacity-40 font-bold">{m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {m.role === 'model' && (
                      <button 
                        onClick={() => speakText(m.text)}
                        className="p-1.5 hover:bg-green-50 rounded-lg text-green-600 transition-colors"
                      >
                        <Volume2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-[1.5rem] rounded-tl-none p-4 shadow-sm">
                  <div className="flex space-x-1.5">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-3">
              <button 
                onClick={toggleListening}
                className={`p-4 rounded-2xl transition-all shadow-md ${
                  isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-500 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                {isListening ? <Mic size={22} /> : <MicOff size={22} />}
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isListening ? t('listening') : t('askAi')}
                  className="w-full bg-gray-100 border-none rounded-2xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-green-600 transition-all placeholder:text-gray-400"
                />
              </div>
              <button 
                onClick={() => handleSend()}
                disabled={!inputText.trim() || isTyping}
                className="p-4 bg-green-600 text-white rounded-2xl hover:bg-green-700 disabled:opacity-50 disabled:grayscale transition-all shadow-xl shadow-green-100"
              >
                <Send size={22} />
              </button>
            </div>
            {isSpeaking && (
              <div className="mt-4 flex items-center justify-between px-4 py-2 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center space-x-2 text-xs text-green-700 font-bold">
                  <Volume2 size={14} className="animate-pulse" />
                  <span>AI Speaking Response...</span>
                </div>
                <button 
                  onClick={() => window.speechSynthesis.cancel()} 
                  className="text-[10px] bg-white px-2 py-1 rounded-lg border border-green-200 font-black uppercase text-green-600 shadow-sm"
                >
                  Stop
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
