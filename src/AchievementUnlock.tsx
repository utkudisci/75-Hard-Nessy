/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Lock, Star } from 'lucide-react';
import { Badge, BadgeCategory } from './types';

interface AchievementUnlockProps {
  badges: Badge[];
  language: 'en' | 'tr';
  soundEnabled: boolean;
}

// Global Set to track processed badge IDs across the entire app session
// This persists even if the component re-renders
const globallyProcessedBadgeIds = new Set<string>();

// ===== CATEGORY-SPECIFIC TUNES =====

// 🏆 MILESTONE: Victory fanfare - triumphant major chords
const playMilestoneTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 392.00, time: 0, duration: 0.2 },    // G4
    { freq: 523.25, time: 0.1, duration: 0.2 },  // C5
    { freq: 659.25, time: 0.2, duration: 0.2 },  // E5
    { freq: 783.99, time: 0.3, duration: 0.4 },  // G5
    { freq: 1046.50, time: 0.5, duration: 0.6 }, // C6 (triumphant!)
  ];
  
  notes.forEach(({ freq, time, duration }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.25, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
};

// 🔥 STREAK: Fast, fiery arpeggio - like a flame crackling
const playStreakTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 440.00, time: 0 },      // A4
    { freq: 554.37, time: 0.06 },   // C#5
    { freq: 659.25, time: 0.12 },   // E5
    { freq: 440.00, time: 0.18 },   // A4
    { freq: 554.37, time: 0.24 },   // C#5
    { freq: 659.25, time: 0.30 },   // E5
    { freq: 880.00, time: 0.38 },   // A5 (peak)
    { freq: 783.99, time: 0.44 },   // G5
    { freq: 659.25, time: 0.50 },   // E5
  ];
  
  notes.forEach(({ freq, time }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.15, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.12);
    osc.start(startTime);
    osc.stop(startTime + 0.12);
  });
};

// 💪 TASK: Work rhythm - steady and determined
const playTaskTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 329.63, time: 0, duration: 0.15 },    // E4
    { freq: 392.00, time: 0.12, duration: 0.15 }, // G4
    { freq: 493.88, time: 0.24, duration: 0.15 }, // B4
    { freq: 329.63, time: 0.36, duration: 0.15 }, // E4
    { freq: 392.00, time: 0.48, duration: 0.15 }, // G4
    { freq: 659.25, time: 0.60, duration: 0.4 },  // E5 (completion)
  ];
  
  notes.forEach(({ freq, time, duration }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'square';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.12, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
};

// 🎯 CHALLENGE: Epic orchestral style - dramatic
const playChallengeTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // Main melody
  const notes = [
    { freq: 392.00, time: 0, duration: 0.3 },     // G4
    { freq: 392.00, time: 0.15, duration: 0.3 },  // G4
    { freq: 493.88, time: 0.35, duration: 0.25 }, // B4
    { freq: 523.25, time: 0.55, duration: 0.5 },  // C5
    { freq: 783.99, time: 0.7, duration: 0.8 },   // G5 (epic!)
  ];
  
  notes.forEach(({ freq, time, duration }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
  
  // Bass drone
  const bassOsc = audioContext.createOscillator();
  const bassGain = audioContext.createGain();
  bassOsc.connect(bassGain);
  bassGain.connect(audioContext.destination);
  bassOsc.type = 'sine';
  bassOsc.frequency.value = 196.00; // G3
  bassGain.gain.setValueAtTime(0, audioContext.currentTime);
  bassGain.gain.linearRampToValueAtTime(0.25, audioContext.currentTime + 0.1);
  bassGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
  bassOsc.start(audioContext.currentTime);
  bassOsc.stop(audioContext.currentTime + 1.5);
};

// 💔 FAILURE: Melancholic but hopeful - minor to major
const playFailureTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 440.00, time: 0, duration: 0.3 },     // A4
    { freq: 415.30, time: 0.25, duration: 0.3 },  // Ab4 (sad)
    { freq: 329.63, time: 0.5, duration: 0.3 },   // E4 (lower)
    { freq: 369.99, time: 0.8, duration: 0.25 },  // F#4 (rising)
    { freq: 440.00, time: 1.0, duration: 0.5 },   // A4 (hope!)
  ];
  
  notes.forEach(({ freq, time, duration }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.25, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
};

// ⭐ SPECIAL: Fun, magical, surprising - major scale run
const playSpecialTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 523.25, time: 0 },      // C5
    { freq: 587.33, time: 0.05 },   // D5
    { freq: 659.25, time: 0.10 },   // E5
    { freq: 698.46, time: 0.15 },   // F5
    { freq: 783.99, time: 0.20 },   // G5
    { freq: 880.00, time: 0.25 },   // A5
    { freq: 987.77, time: 0.30 },   // B5
    { freq: 1046.50, time: 0.35 },  // C6 (yay!)
    { freq: 1318.51, time: 0.45 },  // E6 (sparkle!)
    { freq: 1567.98, time: 0.50 },  // G6 (higher!)
  ];
  
  notes.forEach(({ freq, time }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'sine';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.2, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);
    osc.start(startTime);
    osc.stop(startTime + 0.1);
  });
};

// 🔐 SECRET: Mysterious pentatonic - oriental/mystery feel
const playSecretTune = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const notes = [
    { freq: 523.25, time: 0, duration: 0.15 },    // C5
    { freq: 622.25, time: 0.12, duration: 0.15 }, // D#5
    { freq: 698.46, time: 0.24, duration: 0.15 }, // F5
    { freq: 783.99, time: 0.36, duration: 0.2 },  // G5
    { freq: 932.33, time: 0.50, duration: 0.25 }, // A#5
    { freq: 1046.50, time: 0.70, duration: 0.6 }, // C6 (reveal!)
  ];
  
  notes.forEach(({ freq, time, duration }) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const startTime = audioContext.currentTime + time;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.2, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    osc.start(startTime);
    osc.stop(startTime + duration);
  });
  
  // Mystery echo effect
  setTimeout(() => {
    const echoOsc = audioContext.createOscillator();
    const echoGain = audioContext.createGain();
    echoOsc.connect(echoGain);
    echoGain.connect(audioContext.destination);
    echoOsc.type = 'sine';
    echoOsc.frequency.value = 1046.50;
    echoGain.gain.setValueAtTime(0, audioContext.currentTime);
    echoGain.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.05);
    echoGain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
    echoOsc.start(audioContext.currentTime);
    echoOsc.stop(audioContext.currentTime + 0.4);
  }, 200);
};

// Play tune based on category
const playCategoryTune = (category: BadgeCategory, soundEnabled: boolean) => {
  if (!soundEnabled) return;
  
  switch (category) {
    case 'milestone':
      playMilestoneTune();
      break;
    case 'streak':
      playStreakTune();
      break;
    case 'task':
      playTaskTune();
      break;
    case 'challenge':
      playChallengeTune();
      break;
    case 'failure':
      playFailureTune();
      break;
    case 'special':
      playSpecialTune();
      break;
    case 'secret':
      playSecretTune();
      break;
  }
};

// Trophy sparkle sound (same for all)
const playTrophySound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  for (let i = 0; i < 3; i++) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2000 + i * 500, audioContext.currentTime + i * 0.05);
    osc.frequency.exponentialRampToValueAtTime(4000 + i * 1000, audioContext.currentTime + i * 0.05 + 0.1);
    gain.gain.setValueAtTime(0, audioContext.currentTime + i * 0.05);
    gain.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + i * 0.05 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.05 + 0.15);
    osc.start(audioContext.currentTime + i * 0.05);
    osc.stop(audioContext.currentTime + i * 0.05 + 0.15);
  }
};

const getCategoryGradient = (category: BadgeCategory): string => {
  const gradients: Record<BadgeCategory, string> = {
    milestone: 'from-emerald-500 to-teal-400',
    streak: 'from-orange-500 to-amber-400',
    task: 'from-blue-500 to-cyan-400',
    challenge: 'from-purple-500 to-pink-400',
    failure: 'from-red-500 to-rose-400',
    special: 'from-amber-500 to-yellow-400',
    secret: 'from-pink-500 to-fuchsia-400',
  };
  return gradients[category] || 'from-zinc-500 to-zinc-400';
};

const getCategoryName = (category: BadgeCategory, language: 'en' | 'tr'): string => {
  const names: Record<BadgeCategory, Record<'en' | 'tr', string>> = {
    milestone: { en: 'MILESTONE', tr: 'KİLOMETRE TAŞI' },
    streak: { en: 'STREAK', tr: 'SERİ' },
    task: { en: 'TASK MASTER', tr: 'GÖREV USTASI' },
    challenge: { en: 'CHALLENGE', tr: 'MÜCADELE' },
    failure: { en: 'RESILIENCE', tr: 'DAYANIKLILIK' },
    special: { en: 'SPECIAL', tr: 'ÖZEL' },
    secret: { en: 'SECRET', tr: 'GİZLİ' },
  };
  return names[category]?.[language] || category.toUpperCase();
};

export default function AchievementUnlock({ badges, language, soundEnabled }: AchievementUnlockProps) {
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const [currentBadge, setCurrentBadge] = useState<Badge | null>(null);

  useEffect(() => {
    // Check for newly unlocked badges
    // Use global Set to persist across re-renders and prevent showing same badge twice
    const unlocked = badges.filter(b => b.unlocked_at && !globallyProcessedBadgeIds.has(b.id));
    
    if (unlocked.length > 0) {
      // Add to queue
      setNewBadges(prev => [...prev, ...unlocked]);
      
      // Mark as processed globally (persists across re-renders)
      unlocked.forEach(b => globallyProcessedBadgeIds.add(b.id));
    }
  }, [badges]);

  useEffect(() => {
    // Show badges one by one
    if (currentBadge === null && newBadges.length > 0) {
      const [first, ...rest] = newBadges;
      setCurrentBadge(first);
      setNewBadges(rest);
      
      // Play category-specific tune
      if (soundEnabled) {
        playCategoryTune(first.category, soundEnabled);
        setTimeout(() => playTrophySound(), 300);
      }
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        setCurrentBadge(null);
      }, 5000);
    }
  }, [newBadges, currentBadge, soundEnabled]);

  return (
    <AnimatePresence>
      {currentBadge && (
        <motion.div
          initial={{ x: 400, opacity: 0, scale: 0.8 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: 400, opacity: 0, scale: 0.8 }}
          transition={{ 
            type: 'spring', 
            stiffness: 200, 
            damping: 20,
            exit: { duration: 0.3 }
          }}
          className="fixed top-20 right-4 z-[100] max-w-sm"
        >
          {/* PS3 Style Achievement Popup */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-white/20 shadow-2xl shadow-black/50">
            {/* Animated gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-r ${getCategoryGradient(currentBadge.category)} opacity-20`} />
            
            {/* Scanline effect */}
            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full" style={{
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
              }} />
            </div>
            
            {/* Shine animation */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
            />
            
            <div className="relative p-4 flex items-center gap-4">
              {/* Trophy/Badge Icon */}
              <div className={`relative flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${getCategoryGradient(currentBadge.category)} flex items-center justify-center shadow-lg`}>
                <Trophy className="w-8 h-8 text-white drop-shadow-md" />
                
                {/* Sparkles around trophy */}
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -right-1"
                >
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                </motion.div>
                <motion.div
                  animate={{ 
                    rotate: [360, 0],
                    scale: [1, 0.8, 1]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute -bottom-1 -left-1"
                >
                  <Star className="w-3 h-3 text-white" />
                </motion.div>
              </div>
              
              {/* Text Content */}
              <div className="flex-1 min-w-0">
                {/* Category Label */}
                <div className={`text-[10px] font-black tracking-widest uppercase bg-gradient-to-r ${getCategoryGradient(currentBadge.category)} bg-clip-text text-transparent mb-1`}>
                  {getCategoryName(currentBadge.category, language)}
                </div>
                
                {/* Title */}
                <h3 className="text-white font-bold text-lg leading-tight mb-1 truncate">
                  {currentBadge.isSecret && !currentBadge.unlocked_at ? '???' : currentBadge.title}
                </h3>
                
                {/* Description */}
                <p className="text-zinc-400 text-xs line-clamp-2">
                  {currentBadge.isSecret && !currentBadge.unlocked_at 
                    ? (language === 'tr' ? 'Gizli başarım!' : 'Hidden achievement!')
                    : currentBadge.description
                  }
                </p>
              </div>
              
              {/* Lock/Unlock indicator */}
              <div className="flex-shrink-0">
                {currentBadge.unlocked_at ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                ) : (
                  <Lock className="w-5 h-5 text-zinc-600" />
                )}
              </div>
            </div>
            
            {/* Progress bar for auto-hide */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 5, ease: 'linear' }}
              className={`h-1 bg-gradient-to-r ${getCategoryGradient(currentBadge.category)}`}
            />
          </div>
          
          {/* PS3 Notification styling - subtle glow */}
          <div className={`absolute -inset-1 bg-gradient-to-r ${getCategoryGradient(currentBadge.category)} opacity-30 blur-xl -z-10 rounded-2xl`} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
