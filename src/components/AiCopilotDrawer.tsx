import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Sparkles, Code2, HeartPulse, RefreshCw } from 'lucide-react';
import { FilterState } from '../types';

interface AiCopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AiCopilotDrawer: React.FC<AiCopilotDrawerProps> = ({
  isOpen,
  onClose,
  filters,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I am your **Hospital Intelligence Copilot** powered by Gemini 3.6.

I can assist you with:
- Analyzing the **10.2% appointment cancellation rate**
- Resolving **Cardiology patient load bottlenecks**
- Reviewing **Cash & Insurance payment dominance**
- Generating custom **Power BI DAX measures** or **SQL queries**

How can I assist your executive decisions today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSendPrompt = async (promptToSend?: string) => {
    const textToSubmit = promptToSend || inputPrompt;
    if (!textToSubmit.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSubmit,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!promptToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSubmit,
          context: filters,
        }),
      });

      const data = await response.json();
      const aiText = data.text || data.fallbackResponse || 'No response generated.';

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error fetching copilot response:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'ai',
          text: 'I encountered a connection issue while communicating with the Gemini server. Please check your API key settings or try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const samplePrompts = [
    'How do we lower Cardiology wait times below 25 mins?',
    'Write a DAX measure for 30-day patient readmission rate',
    'Generate a SQL query for top doctors by revenue and completion rate',
    'What caused the 10.2% cancellation rate across 50K appointments?',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between z-10"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-11 h-11 rounded-xl bg-white/10 p-0.5 overflow-hidden border border-sky-400/30 shadow-md shadow-sky-500/20"
                >
                  <img 
                    src="/src/assets/images/medical_assistant_mascot_1784989081752.jpg" 
                    alt="Dr. Medilytics AI Mascot"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </motion.div>
                <div>
                  <h3 className="text-base font-extrabold text-white flex items-center space-x-1.5">
                    <span>Dr. Medilytics Copilot</span>
                    <span className="px-1.5 py-0.2 text-[10px] font-extrabold bg-sky-500/20 text-sky-300 rounded border border-sky-500/30">
                      Gemini 3.6
                    </span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Pharmacy & Healthcare Analytics Specialist</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
              {/* Doctor Mascot Mascot Greeting Header */}
              <div className="bg-gradient-to-r from-sky-500/10 via-sky-50 to-blue-50/50 p-3.5 rounded-2xl border border-sky-100 flex items-center space-x-3">
                <img 
                  src="/src/assets/images/medical_assistant_mascot_1784989081752.jpg" 
                  alt="Dr. Medilytics Assistant" 
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover shadow-sm border border-sky-200"
                />
                <div className="space-y-0.5">
                  <p className="font-extrabold text-slate-800 text-xs">Hello! I'm Dr. Medilytics</p>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Your AI specialist for pharmacy inventory, cardiology scheduling, and DAX / SQL queries. How can I help today?
                  </p>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl p-3.5 shadow-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-sky-600 text-white rounded-br-none shadow-md shadow-sky-600/20'
                          : 'bg-slate-100 text-slate-800 border border-slate-200/80 rounded-bl-none'
                      }`}
                    >
                      <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                      <div
                        className={`text-[10px] mt-1.5 text-right font-mono ${
                          msg.sender === 'user' ? 'text-sky-200' : 'text-slate-400'
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center space-x-2 text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200 w-max"
                >
                  <RefreshCw className="w-4 h-4 animate-spin text-sky-600" />
                  <span className="font-semibold text-xs">Analyzing 50K Hospital Records...</span>
                </motion.div>
              )}
            </div>

            {/* Quick Prompts & Input Bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
              {messages.length < 3 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Suggested Queries:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {samplePrompts.map((sp, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSendPrompt(sp)}
                        className="text-[11px] bg-white hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 rounded-md px-2.5 py-1 text-left transition-colors font-semibold shadow-2xs cursor-pointer"
                      >
                        {sp}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Ask Copilot for insights, DAX, or SQL..."
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
                  className="flex-1 text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSendPrompt()}
                  disabled={isLoading || !inputPrompt.trim()}
                  className="p-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition-colors disabled:opacity-40 shadow-md shadow-sky-600/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
