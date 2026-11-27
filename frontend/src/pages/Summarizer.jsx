import React, { useState } from 'react';
import { aiService } from '../services/aiService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FileText, Loader2, CheckCircle, AlertTriangle, Copy, List, Circle } from 'lucide-react';

const Summarizer = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSummarize = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || inputText.length < 10) {
      showToast('Please provide at least 10 characters of text to summarize', 'error');
      return;
    }

    setLoading(true);
    try {
      const result = await aiService.summarizeText(inputText, 3);
      setSummary(result.data);
      showToast('Text summarized successfully!', 'success');
    } catch (error) {
      console.error('Summarization error:', error);
      showToast('Failed to summarize text. Please try again.', 'error');
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard!', 'success');
    } catch (err) {
      showToast('Failed to copy text', 'error');
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">
        <FileText className="h-8 w-8 text-brand-500" />
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            AI Note Summarizer
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Get concise summaries of your study materials
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 p-6 overflow-y-auto">
        <form onSubmit={handleSummarize} className="space-y-4">
          <div>
            <label htmlFor="input-text" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Study Material to Summarize
            </label>
            <textarea
              id="input-text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              placeholder="Paste your lecture notes, textbook chapter, or any study material here..."
              className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
              disabled={loading}
            />
          </div>

          <div className="flex items-center gap-4">
            <label htmlFor="max-sentences" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Summary Length:
            </label>
            <select
              id="max-sentences"
              className="ml-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              disabled={loading}
            >
              <option value={2}>2-3 sentences (brief)</option>
              <option value={3} selected>3-4 sentences (standard)</option>
              <option value={5}>5 sentences (detailed)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading || !inputText.trim()}
            className={`w-full px-6 py-3 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 ${
              loading ? 'w-20' : ''
            }`}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <FileText className="h-4 w-4" />
                <span>Summarize</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Results */}
      {summary && (
        <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
            Summary Results
          </h2>
          <div className="space-y-6">
            {/* Summary Text */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Summary
              </h3>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{summary.data.summary}</p>
              <div className="flex mt-4 justify-end">
                <button
                  onClick={() => copyToClipboard(summary.data.summary)}
                  className="px-3 py-1.5 text-xs rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 hover:bg-brand-50/90 dark:hover:bg-brand-950/90"
                >
                  <Copy className="h-3 w-3" /> Copy
                </button>
              </div>
            </div>

            {/* Key Points */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Key Points
              </h3>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300 list-disc pl-5">
                {summary.data.key_points.map((point, index) => (
                  <li key={index} className="flex">
                    <Circle className="h-3 w-3 mt-0.5 mr-2 flex-shrink-0 text-brand-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Important Terms */}
            <div className="glass-card p-5">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                Important Terms
              </h3>
              <div className="flex flex-wrap gap-2">
                {summary.data.important_terms.map((term, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 text-xs rounded-full border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div>
                <p className="font-medium">Original Words:</p>
                <p>{summary.data.word_count_original}</p>
              </div>
              <div>
                <p className="font-medium">Summary Words:</p>
                <p>{summary.data.word_count_summary}</p>
              </div>
              <div>
                <p className="font-medium">Reduction:</p>
                <p>{summary.data.reduction_percentage}%</p>
              </div>
              <div>
                <p className="font-medium">Source:</p>
                <p>{summary.data.source}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Summarizer;