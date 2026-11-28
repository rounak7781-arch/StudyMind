import React, { useState, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Bot, MessageSquare, Loader2, TrendingUp, CheckCircle, AlertTriangle,Send } from 'lucide-react';
import TextToSpeech from '../components/TextToSpeech';

const Assistant = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Add a welcome message from the AI
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        content: `Hello ${user?.name || 'Student'}! I'm your StudyMind AI Assistant. How can I help you with your studies today?`,
      },
    ]);
    // Show initial suggestions
    setSuggestions([
      'What is normalization in DBMS?',
      'Explain OSI model 7 layers',
      'Difference between Process and Thread',
      'What are ACID properties?',
    ]);
  }, [user?.name]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');

    // Add user message to chat
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: userMessage,
    };
    setMessages((prev) => [...prev, userMsg]);

    // Show loading
    setLoading(true);

    try {
      const response = await aiService.chat(userMessage, messages);
      console.log('AI RESPONSE:', response);
console.log('AI REPLY:', response?.reply);
      const botMessage = {
  id: Date.now() + 1,
  role: 'assistant',
  content: response.data.reply,
};
      setMessages((prev) => [...prev, botMessage]);
      setSuggestions(response.data.suggested_follow_ups || []);
    } catch (error) {
      console.error('Chat error:', error);
      showToast('Failed to get response from AI Assistant', 'error');
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: 'I apologize, but I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">
        <Bot className="h-8 w-8 text-brand-500" />
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            AI Study Assistant
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Get instant help with your subjects
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} max-w-[80%] ${msg.role === 'user' ? 'ml-auto' : 'mr-auto'}`}
          >
            <div className={`flex flex-col gap-1 ${
              msg.role === 'user'
                ? 'bg-brand-500/90 dark:bg-brand-400/90 text-white px-4 py-3 rounded-lg rounded-br-none'
                : 'bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-lg rounded-bl-none'
            }`}>
              <p className="whitespace-pre-wrap break-words text-sm">{msg.content}</p>
              {msg.role === 'assistant' && (
  <>
    <div className="flex items-center gap-2 mt-2 text-xs">
      <span className="text-slate-400 dark:text-slate-500">
        StudyMind AI
      </span>
    </div>

    <div className="mt-3">
      <TextToSpeech text={msg.content} />
    </div>
  </>
)}
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="flex justify-start max-w-[80%] ml-auto">
            <div className="flex flex-col gap-1 bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-brand-500" />
                <p className="text-sm text-slate-600 dark:text-slate-400">StudyMind is thinking...</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex items-center gap-3 px-4 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <form onSubmit={handleSend} className="flex-1 relative">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about DBMS, OS, Networks, or any study topic..."
              className="w-full px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent pl-10"
              disabled={loading}
            />
            {!loading && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <MessageSquare className="h-4 w-4" />
              </div>
            )}
            {loading && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Loader2 className="h-4 w-4 animate-spin text-brand-500" />
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className={`ml-2 px-4 py-3 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 ${
              loading ? 'w-10 h-10' : ''
            }`}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Send</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Suggestions */}
      {!loading && suggestions.length > 0 && (
        <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(suggestion);
                  handleSend(new Event('submit'));
                }}
                className="px-3 py-1.5 text-xs rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-brand-50/90 dark:hover:bg-brand-950/90 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Assistant;