
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Send, Cpu, User, Loader2, Zap, AlertCircle } from 'lucide-react';
import { StateData, Message } from '../types';

interface Props {
  selectedState: StateData;
}

const AIAssistant: React.FC<Props> = ({ selectedState }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: `Spark AI initialized for ${selectedState.name}. Ask me about NEC codes, wiring diagrams, or specific residential limits.`,
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `You are a professional electrical inspector and master electrician assistant specializing in US residential codes (NEC). 
          Current Jurisdiction: ${selectedState.name}. 
          Tier 1 Limit: ${selectedState.license.kwLimit}KW.
          User Question: ${input}`,
        config: {
          systemInstruction: `Keep answers technical, direct, and emphasize safety. Always refer to the NEC (National Electrical Code) where applicable. Provide answers in concise markdown format. If something is dangerous, use a bold WARNING label.`
        }
      });

      const modelMsg: Message = {
        role: 'model',
        text: response.text || 'I apologize, I could not process that request.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        role: 'model',
        text: 'System Overload: Failed to reach the intelligence core. Please check your connection.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] bg-zinc-900 border-2 border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      </div>

      <div className="bg-yellow-400 text-black px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="bg-black p-1.5 rounded-lg shadow-lg">
            <Cpu size={20} className="text-yellow-400" />
          </div>
          <div>
            <h3 className="font-black uppercase tracking-tight leading-none">Spark AI Assistant</h3>
            <span className="text-[10px] font-bold opacity-70">NEC 2023 DATABASE CONNECTED</span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-black/10 px-3 py-1 rounded-full text-[10px] font-black">
          <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></div>
          LIVE
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10"
      >
        {messages.map((m, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`flex items-center gap-2 mb-1 px-1`}>
              {m.role === 'model' ? <Cpu size={14} className="text-yellow-400" /> : <User size={14} className="text-zinc-500" />}
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">
                {m.role === 'model' ? 'SPARK CORE' : 'OPERATOR'}
              </span>
            </div>
            <div 
              className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${
                m.role === 'user' 
                  ? 'bg-yellow-400 text-black font-bold rounded-tr-none' 
                  : 'bg-black/60 text-zinc-200 border border-zinc-800 rounded-tl-none font-medium'
              }`}
            >
              {m.text.split('\n').map((line, i) => (
                <p key={i} className={line.includes('WARNING') ? 'text-red-500 font-black flex items-center gap-1 mb-2' : 'mb-2'}>
                  {line.includes('WARNING') && <AlertCircle size={16} />}
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-3 text-yellow-400 font-mono text-[10px] uppercase font-black">
            <Loader2 className="animate-spin" size={16} />
            Analyzing Code Standards...
          </div>
        )}
      </div>

      <div className="p-4 bg-black/40 border-t border-zinc-800 z-10">
        <div className="flex gap-2">
          <input 
            type="text"
            placeholder="Ask anything (e.g. 'Pool pump grounding requirements in Texas')"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-zinc-800 border-2 border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-yellow-400 transition-all font-bold"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="bg-yellow-400 text-black p-3 rounded-xl hover:bg-white transition-all shadow-xl active:scale-95 disabled:opacity-50"
          >
            <Send size={24} />
          </button>
        </div>
        <p className="text-[9px] text-zinc-600 mt-2 text-center font-bold uppercase tracking-tighter">
          AI generated content may contain errors. Verify with a licensed inspector.
        </p>
      </div>
    </div>
  );
};

export default AIAssistant;
