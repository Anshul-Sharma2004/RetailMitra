import React, { useState } from 'react';
import { X, Send, Bot, User, Sparkles, Languages } from 'lucide-react';
import { api } from '../api/client';

export default function AiChatModal({ isOpen, onClose }) {
  const [language, setLanguage] = useState('HINGLISH'); // 'HINGLISH' | 'ENGLISH' | 'HINDI'
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaste! Main aapka Khatavani AI Copilot hu. Stock check karna ho, aaj ya is mahine ki sales janni ho, ya udhaar dekhna ho — bas poochiye!',
    },
  ]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    'Aaj ki total sale batao',
    'Is month ki sale kitni hui',
    'Low stock items batao',
    'Pending udhaar list dikhao',
  ];

  const handleSendQuery = async (textToSend) => {
    const userText = textToSend.trim();
    if (!userText || loading) return;

    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setQuery('');
    setLoading(true);

    try {
      const response = await api.askAi(userText, language);
      setMessages((prev) => [...prev, { sender: 'ai', text: response.data }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Kshama karein, abhi AI server se connect nahi ho paya. Kripya backend status check karein.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    handleSendQuery(query);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-[#3A2A2D]/40 backdrop-blur-sm z-50 flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FFF8EF] h-full shadow-2xl border-l-2 border-[#DDD3D3] flex flex-col justify-between"
      >
        {/* Header + Language Selector */}
        <div className="p-4 border-b border-[#DDD3D3] bg-[#F1F7F7] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3A2A2D] to-[#7A535A] text-[#FFF8EF] flex items-center justify-center shadow-xs">
                <Sparkles size={16} />
              </div>
              <div>
                <h3 className="text-sm font-black text-[#3A2A2D]">Khatavani AI Copilot</h3>
                <p className="text-[11px] text-emerald-700 font-bold">● Connected to Store DB</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white border border-[#DDD3D3] text-[#3A2A2D] hover:bg-[#F7CBCA] transition"
            >
              <X size={17} />
            </button>
          </div>

          {/* Language Selector Bar */}
          <div className="flex items-center justify-between bg-white border border-[#DDD3D3] rounded-xl px-3 py-1.5">
            <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#5D6B6B]">
              <Languages size={14} className="text-[#7A535A]" />
              Language:
            </span>
            <div className="flex items-center gap-1">
              {[
                { id: 'HINGLISH', label: 'Hinglish' },
                { id: 'ENGLISH', label: 'English' },
                { id: 'HINDI', label: 'हिन्दी' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition ${
                    language === opt.id
                      ? 'bg-[#7A535A] text-[#FFF8EF]'
                      : 'text-[#5D6B6B] hover:bg-[#F1F7F7] hover:text-[#3A2A2D]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Logs */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3.5">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-full bg-[#F2D2D4] border border-[#C88A93] flex items-center justify-center text-[#7A535A] shrink-0 mt-0.5">
                  <Bot size={14} />
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  m.sender === 'user'
                    ? 'bg-[#7A535A] text-[#FFF8EF] font-semibold rounded-br-none shadow-xs'
                    : 'bg-white border border-[#DDD3D3] text-[#3A2A2D] font-medium rounded-bl-none shadow-2xs'
                }`}
              >
                {m.text}
              </div>
              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-[#D5E5E5] border border-[#B0D7D8] flex items-center justify-center text-[#3A2A2D] shrink-0 mt-0.5">
                  <User size={14} />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs font-semibold text-[#7A535A]">
              <Sparkles size={14} className="animate-spin" />
              Khatavani AI database check kar raha hai...
            </div>
          )}
        </div>

        {/* Quick Prompts + Chat Input */}
        <form onSubmit={handleSend} className="p-3.5 border-t border-[#DDD3D3] bg-white space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((chip, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendQuery(chip)}
                className="text-[10px] font-extrabold bg-[#F1F7F7] hover:bg-[#F2D2D4] text-[#3A2A2D] border border-[#DDD3D3] px-2.5 py-1 rounded-full transition"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'ENGLISH'
                  ? 'e.g. How much Fortune Oil is left?'
                  : language === 'HINDI'
                  ? 'जैसे: इस महीने की कुल बिक्री कितनी हुई?'
                  : 'e.g. Fortune Oil kitna bacha hai?'
              }
              className="flex-1 bg-[#FFF8EF] border border-[#DDD3D3] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#3A2A2D] focus:outline-none focus:border-[#7A535A] focus:bg-white transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#7A535A] hover:bg-[#3A2A2D] text-[#FFF8EF] px-4 py-2.5 rounded-xl transition shadow-xs disabled:opacity-50"
            >
              <Send size={15} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}