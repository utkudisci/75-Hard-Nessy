/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, RefreshCw } from 'lucide-react';
import quotesDataEn from './quotes.json';
import quotesDataTr from './quotes-tr.json';
import type { Language } from './types';

interface QuoteItem {
  text: string;
  author: string;
}

const quotesEn: QuoteItem[] = quotesDataEn as QuoteItem[];
const quotesTr: QuoteItem[] = quotesDataTr as QuoteItem[];

const getDailyQuote = (language: Language): QuoteItem => {
  const quotes = language === 'tr' ? quotesTr : quotesEn;
  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
  );
  const index = dayOfYear % quotes.length;
  return quotes[index];
};

const getRandomQuote = (currentText: string, language: Language): QuoteItem => {
  const quotes = language === 'tr' ? quotesTr : quotesEn;
  let attempts = 0;
  let newQuote = quotes[Math.floor(Math.random() * quotes.length)];
  
  // Aynı söz gelmemesi için kontrol (max 10 deneme)
  while (newQuote.text === currentText && attempts < 10) {
    newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    attempts++;
  }
  
  return newQuote;
};

interface DailyQuoteProps {
  isDarkMode?: boolean;
  language: Language;
}

export const DailyQuote = ({ isDarkMode = true, language }: DailyQuoteProps) => {
  const [currentQuote, setCurrentQuote] = useState<QuoteItem>(() => getDailyQuote(language));
  const [isAnimating, setIsAnimating] = useState(false);

  // Dil değiştiğinde günlük sözü güncelle
  useMemo(() => {
    setCurrentQuote(getDailyQuote(language));
  }, [language]);

  const handleRefresh = useCallback(() => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newQuote = getRandomQuote(currentQuote.text, language);
    setCurrentQuote(newQuote);
    
    // Animation bitince reset
    setTimeout(() => setIsAnimating(false), 350);
  }, [currentQuote.text, isAnimating, language]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl p-5 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-amber-900/20 via-zinc-900 to-orange-900/20 border border-amber-500/20' 
          : 'bg-gradient-to-br from-amber-50 via-white to-orange-50 border border-amber-200'
      }`}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      {/* Header with Quote icon and Refresh button */}
      <div className="flex items-start justify-between mb-3">
        <div className={`opacity-20 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
          <Quote size={32} />
        </div>
        
        {/* Refresh button - always visible for mobile compatibility */}
        <button
          onClick={handleRefresh}
          disabled={isAnimating}
          className={`p-2 rounded-full transition-all active:scale-90 ${
            isDarkMode 
              ? 'bg-zinc-800/80 hover:bg-zinc-700 text-amber-400 disabled:opacity-50' 
              : 'bg-gray-100 hover:bg-gray-200 text-amber-600 disabled:opacity-50'
          } ${isAnimating ? 'animate-spin' : ''}`}
        >
          <RefreshCw size={16} />
        </button>
      </div>
      
      {/* Quote content with animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentQuote.author}-${currentQuote.text.slice(0, 20)}`}
          initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative z-10"
        >
          <p className={`text-base leading-relaxed font-medium mb-3 ${
            isDarkMode ? 'text-amber-100' : 'text-gray-800'
          }`}>
            "{currentQuote.text}"
          </p>
          <p className={`text-xs font-semibold uppercase tracking-wider ${
            isDarkMode ? 'text-amber-400/80' : 'text-amber-600'
          }`}>
            — {currentQuote.author}
          </p>
        </motion.div>
      </AnimatePresence>
      
      {/* Bottom border glow */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent`} />
    </motion.div>
  );
};

export default DailyQuote;
