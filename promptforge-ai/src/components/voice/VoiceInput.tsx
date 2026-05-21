'use client';
import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VoiceInputProps {
  onResult: (text: string) => void;
}

export default function VoiceInput({ onResult }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const [volume, setVolume] = useState(0);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join('');
        onResult(transcript);
        if (event.results[event.results.length - 1].isFinal) {
          setListening(false);
        }
      };
      recognitionRef.current.onerror = () => setListening(false);
    }
  }, [onResult]);

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      setVolume(0);
    } else {
      recognitionRef.current?.start();
      setListening(true);
      const interval = setInterval(() => {
        setVolume(Math.random());
      }, 200);
      (window as any).__voiceInterval = interval;
    }
  };

  useEffect(() => {
    return () => {
      if ((window as any).__voiceInterval) clearInterval((window as any).__voiceInterval);
    };
  }, []);

  return (
    <button
      onClick={toggleListening}
      className={`relative p-3 rounded-xl transition-all ${
        listening
          ? 'bg-red-500/20 border-red-500/50 border'
          : 'glass hover:bg-white/10 border-transparent'
      }`}
      title={listening ? 'Stop recording' : 'Voice input'}
    >
      {listening ? <Square size={18} className="text-red-400" /> : <Mic size={18} className="text-gray-400" />}
      <AnimatePresence>
        {listening && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute -top-1 -right-1 w-3 h-3"
          >
            <span className="absolute inset-0 rounded-full bg-red-500 animate-ping" />
            <span className="absolute inset-0 rounded-full bg-red-500" />
          </motion.div>
        )}
      </AnimatePresence>
      {listening && volume > 0 && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-red-400/30"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 0.5 + volume * 0.5, repeat: Infinity }}
        />
      )}
    </button>
  );
}
