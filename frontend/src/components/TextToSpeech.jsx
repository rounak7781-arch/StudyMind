
import React, { useEffect, useRef, useState } from 'react';

const TextToSpeech = ({ text }) => {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [language, setLanguage] = useState('en-US');
  const [speed, setSpeed] = useState(1);
  const [voices, setVoices] = useState([]);

  const utteranceRef = useRef(null);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.addEventListener(
      'voiceschanged',
      loadVoices
    );

    return () => {
      window.speechSynthesis.removeEventListener(
        'voiceschanged',
        loadVoices
      );
      window.speechSynthesis.cancel();
    };
  }, []);

  const playSpeech = () => {
    if (!text || !text.trim()) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = speed;

    const selectedVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === language.toLowerCase()
    );

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.onstart = () => {
      setSpeaking(true);
      setPaused(false);
    };

    utterance.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };

    utterance.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const pauseSpeech = () => {
    window.speechSynthesis.pause();
    setPaused(true);
  };

  const resumeSpeech = () => {
    window.speechSynthesis.resume();
    setPaused(false);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
  };

  return (
    <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🔊</span>
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-white">
            Listen to this content
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Text to Speech
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <select
          value={language}
          onChange={(e) => {
            stopSpeech();
            setLanguage(e.target.value);
          }}
          className="border rounded-lg p-2 text-sm bg-white dark:bg-slate-700 dark:text-white"
        >
          <option value="en-US">English</option>
          <option value="hi-IN">Hindi</option>
        </select>

        <select
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="border rounded-lg p-2 text-sm bg-white dark:bg-slate-700 dark:text-white"
        >
          <option value="0.75">0.75x</option>
          <option value="1">1x Normal</option>
          <option value="1.25">1.25x</option>
          <option value="1.5">1.5x</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={playSpeech}
          disabled={!text?.trim()}
          className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
        >
          ▶ Play
        </button>

        {speaking && !paused && (
          <button
            onClick={pauseSpeech}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
          >
            ⏸ Pause
          </button>
        )}

        {speaking && paused && (
          <button
            onClick={resumeSpeech}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            ▶ Resume
          </button>
        )}

        <button
          onClick={stopSpeech}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          ⏹ Stop
        </button>
      </div>
    </div>
  );
};

export default TextToSpeech;
