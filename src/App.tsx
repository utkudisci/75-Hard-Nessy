/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Dumbbell, Trees, Utensils, Droplets, BookOpen, Camera, Check,
  RotateCcw, Plus, Minus, ChevronLeft, ChevronRight,
  Bell, BellOff, History, TrendingUp, Trophy, Flame,
  Footprints, Zap, Target, Shield, Crown, Star,
  Calendar, CalendarDays, Repeat, Swords, Sun, SunDim, SunMedium,
  Waves, GlassWater, Weight, BookMarked, GraduationCap, ScanFace,
  Apple, Flag, RefreshCw, BatteryCharging, Award, Medal,
  AlertCircle, CloudRain, CloudLightning, CloudRainWind, MinusCircle,
  Sparkles, Moon, Sunrise, Mountain, Activity, TreePine, Salad,
  HelpCircle, Lock, Unlock, Filter,
} from 'lucide-react';
import { DayProgress, TaskKey, PhotoNote, Badge, AppSettings, BadgeCategory } from './types';
import { getTasks, BADGE_CATEGORY_COLORS, TOTAL_BADGE_COUNT } from './constants';
import { useTranslation } from './i18n';
import {
  initDatabase, getAllProgress, getOrCreateTodayProgress, updateProgress,
  resetWithArchive, savePhotoNote, getAllPhotoNotes,
  getAllBadges, checkAndUnlockBadges, getStats, getChallengeHistory,
  getBadgesByCategory, getBadgeProgress, calculateUserStats,
  updateLifetimeStats, getLifetimeStats, createProgress, updateDayDate,
  debugAddDay, debugCompleteThreeWeeks, debugCompleteToday,
  debugCompleteAll, debugGenerateRandomHistory, resetAllProgress,
} from './database';
import { getSettings, saveSettings } from './settings';
import {
  initNotifications, scheduleReminderNotifications, scheduleLastCallNotification,
  scheduleStreakNotification, sendBadgeUnlockedNotification, checkNotificationPermission, cancelAllNotifications,
} from './notifications';
import SettingsView from './Settings.tsx';
import RadialMenu from './RadialMenu.tsx';
import DailyQuote from './DailyQuote.tsx';
import AchievementUnlock from './AchievementUnlock.tsx';
import { playTaskSound, playWaterSound, playCompletionSound, triggerHapticFeedback } from './sounds';

const IconMap: Record<string, React.ElementType> = { 
  Dumbbell, Trees, Utensils, Droplets, BookOpen, Camera,
  Footprints, Zap, Target, Shield, Crown, Star, Flame,
  Calendar, CalendarDays, Repeat, Swords, Sun, SunDim, SunMedium,
  Waves, GlassWater, Weight, BookMarked, GraduationCap, ScanFace,
  Apple, Flag, RefreshCw, BatteryCharging, Award, Medal,
  AlertCircle, CloudRain, CloudLightning, CloudRainWind, MinusCircle,
  Sparkles, Moon, Sunrise, Mountain, Activity, TreePine, Salad,
  HelpCircle, Lock, Unlock, Trophy, TrendingUp,
};

// Navigation items with translations
const getNavItems = (t: (key: string) => string) => [
  { id: 'today', label: t('nav.today'), icon: 'Dumbbell' },
  { id: 'stats', label: t('nav.stats'), icon: 'TrendingUp' },
  { id: 'days', label: t('nav.days'), icon: 'Calendar' },
  { id: 'photos', label: t('nav.photos'), icon: 'Camera' },
  { id: 'badges', label: t('nav.badges'), icon: 'Trophy' },
  { id: 'history', label: t('nav.history'), icon: 'History' },
];

type ViewType = 'dashboard' | 'calendar' | 'gallery' | 'badges' | 'history' | 'settings' | 'stats';

// Category display names
const getCategoryNames = (t: (key: string) => string) => ({
  milestone: t('badges.category.milestone'),
  streak: t('badges.category.streak'),
  task: t('badges.category.task'),
  challenge: t('badges.category.challenge'),
  failure: t('badges.category.failure'),
  special: t('badges.category.special'),
  secret: t('badges.category.secret'),
});

export default function App() {
  const [todayProgress, setTodayProgress] = useState<DayProgress | null>(null);
  const [history, setHistory] = useState<DayProgress[]>([]);
  const [view, setView] = useState<ViewType>('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [dbInitialized, setDbInitialized] = useState(false);
  const [photoNotes, setPhotoNotes] = useState<PhotoNote[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [stats, setStats] = useState({ completedDays: 0, totalWater: 0, currentStreak: 0 });
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoNote | null>(null);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [calendarPage, setCalendarPage] = useState(0);
  const [challengeHistory, setChallengeHistory] = useState<any[]>([]);
  const [currentAttempt, setCurrentAttempt] = useState(1);
  const [settings, setSettings] = useState<AppSettings>({
    notifications: {
      enabled: true, workout1Enabled: true, workout1Time: '07:00',
      workout2Enabled: true, workout2Time: '17:00', waterEnabled: true,
      waterReminderInterval: 2, readingEnabled: true, readingTime: '20:00',
      lastCallEnabled: true, lastCallTime: '21:30',
    },
    theme: 'dark', soundEnabled: true, hapticEnabled: true, language: 'tr',
  });
  
  // Badge view state
  const [selectedCategory, setSelectedCategory] = useState<BadgeCategory | 'all'>('all');
  const [badgeProgress, setBadgeProgress] = useState<Record<string, { current: number; target: number; percentage: number }>>({});

  const { t } = useTranslation(settings.language);
  const TASKS = getTasks(settings.language);
  const categoryNames = getCategoryNames(t);

  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase(settings.language);
        setDbInitialized(true);
        await initNotifications();
        const hasPermission = await checkNotificationPermission();
        setNotificationsEnabled(hasPermission);
        const loadedSettings = await getSettings();
        setSettings(loadedSettings);
        if (hasPermission && loadedSettings.notifications.enabled) {
          await scheduleReminderNotifications(loadedSettings.notifications);
        }
        await loadData();
      } catch (error) {
        console.error('Setup error:', error);
        setIsLoading(false);
      }
    };
    setup();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [today, allProgress, allPhotos, allBadges, currentStats, challengeHist, lifetimeStats] = await Promise.all([
        getOrCreateTodayProgress(), getAllProgress(), getAllPhotoNotes(),
        getAllBadges(), getStats(), getChallengeHistory(), getLifetimeStats(),
      ]);
      
      // Update lifetime stats if current day is higher than max
      const maxDayReached = lifetimeStats.maxDayReached || lifetimeStats.max_day_reached || 0;
      if (today.day > maxDayReached) {
        await updateLifetimeStats(today.day, false);
      }
      
      setTodayProgress(today);
      setHistory(allProgress);
      setPhotoNotes(allPhotos);
      setBadges(allBadges);
      setStats(currentStats);
      setChallengeHistory(challengeHist);
      if (notificationsEnabled) {
        await scheduleLastCallNotification(today, settings.notifications);
        await scheduleStreakNotification(currentStats.currentStreak, settings.notifications);
      }
      const newBadges = await checkAndUnlockBadges(settings.language);
      if (newBadges.length > 0) {
        for (const badge of newBadges) await sendBadgeUnlockedNotification(badge.title);
        setBadges(await getAllBadges());
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      const [today, allProgress, allPhotos, allBadges, currentStats, challengeHist] = await Promise.all([
        getOrCreateTodayProgress(), getAllProgress(), getAllPhotoNotes(),
        getAllBadges(), getStats(), getChallengeHistory(),
      ]);
      setTodayProgress(today);
      setHistory(allProgress);
      setPhotoNotes(allPhotos);
      setBadges(allBadges);
      setStats(currentStats);
      setChallengeHistory(challengeHist);
    } catch (error) {
      console.error('Failed to refresh data:', error);
    }
  };

  const loadBadgeProgress = async () => {
    const progressMap: Record<string, { current: number; target: number; percentage: number }> = {};
    for (const badge of badges) {
      if (!badge.unlocked_at) {
        progressMap[badge.id] = await getBadgeProgress(badge.id, settings.language);
      }
    }
    setBadgeProgress(progressMap);
  };

  useEffect(() => {
    if (view === 'badges' && badges.length > 0) {
      loadBadgeProgress();
    }
  }, [view, badges]);

  const toggleNotifications = async () => {
    const hasPermission = await checkNotificationPermission();
    if (hasPermission) {
      const newEnabled = !notificationsEnabled;
      setNotificationsEnabled(newEnabled);
      const newSettings = { ...settings, notifications: { ...settings.notifications, enabled: newEnabled } };
      setSettings(newSettings);
      await saveSettings(newSettings);
      if (newEnabled) {
        await scheduleReminderNotifications(newSettings.notifications);
      } else {
        await cancelAllNotifications();
      }
    } else {
      await initNotifications();
      setNotificationsEnabled(await checkNotificationPermission());
    }
  };

  const updateNotificationTime = async (key: keyof typeof settings.notifications, value: string | number | boolean) => {
    const newNotifications = { ...settings.notifications, [key]: value };
    const newSettings = { ...settings, notifications: newNotifications };
    setSettings(newSettings);
    await saveSettings(newSettings);
    if (notificationsEnabled) {
      await scheduleReminderNotifications(newNotifications);
    }
  };

  // Enhanced confetti - explodes from card and falls to bottom of screen
  const triggerConfetti = (element: HTMLElement) => {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#f43f5e', '#06b6d4'];
    const shapes = ['square', 'circle', 'triangle'];
    
    // Get card position
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create 25 confetti particles
    for (let i = 0; i < 25; i++) {
      const confetti = document.createElement('div');
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      confetti.className = `confetti ${shape}`;
      confetti.style.backgroundColor = color;
      if (shape === 'triangle') {
        confetti.style.borderBottomColor = color;
      }
      
      // Start from card center
      confetti.style.left = `${centerX}px`;
      confetti.style.top = `${centerY}px`;
      
      // Random explosion direction and distance
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const velocity = 100 + Math.random() * 200;
      const tx = Math.cos(angle) * velocity;
      
      confetti.style.setProperty('--tx', `${tx}px`);
      confetti.style.animationDelay = `${Math.random() * 0.2}s`;
      
      document.body.appendChild(confetti);
      
      // Remove after animation completes
      setTimeout(() => confetti.remove(), 2500);
    }
  };

  // Ripple effect for buttons
  const createRipple = (event: React.MouseEvent<HTMLElement>) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.className = 'ripple';
    
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const toggleTask = async (taskId: TaskKey, event?: React.MouseEvent) => {
    if (!todayProgress || taskId === 'water') return;
    
    const isCompleting = !todayProgress[taskId];
    const wasAllDone = getCompletedCount() === 6;
    const updated = { ...todayProgress, [taskId]: isCompleting ? 1 : 0 };
    setTodayProgress(updated);
    
    // Victory burst animation + sound
    if (isCompleting && event) {
      const button = event.currentTarget as HTMLElement;
      button.classList.add('victory-burst');
      triggerConfetti(button);
      setTimeout(() => button.classList.remove('victory-burst'), 600);
      
      // Play sound and haptic
      if (settings.soundEnabled) await playTaskSound();
      if (settings.hapticEnabled) await triggerHapticFeedback('light');
      
      // Check if all tasks completed
      const newCompletedCount = getCompletedCount() + 1;
      if (newCompletedCount === 6) {
        if (settings.soundEnabled) await playCompletionSound();
        if (settings.hapticEnabled) await triggerHapticFeedback('success');
        // Update lifetime stats when day is completed
        await updateLifetimeStats(todayProgress.day, false);
      }
    }
    
    try {
      await updateProgress(updated);
      await refreshData();
    } catch (err) {
      await refreshData();
    }
  };

  const updateWater = async (amount: number) => {
    if (!todayProgress) return;
    const newWater = Math.max(0, Math.round(((todayProgress.water || 0) + amount) * 10) / 10);
    const wasComplete = (todayProgress.water || 0) >= 3.78;
    const isNowComplete = newWater >= 3.78;
    const updated = { ...todayProgress, water: newWater };
    setTodayProgress(updated);
    
    // Play water sound when reaching goal
    if (!wasComplete && isNowComplete) {
      if (settings.soundEnabled) await playWaterSound();
      if (settings.hapticEnabled) await triggerHapticFeedback('medium');
      
      // Check if all tasks completed
      const newCompletedCount = getCompletedCount() + 1;
      if (newCompletedCount === 6) {
        setTimeout(async () => {
          if (settings.soundEnabled) await playCompletionSound();
          if (settings.hapticEnabled) await triggerHapticFeedback('success');
        }, 500);
        // Update lifetime stats when day is completed
        await updateLifetimeStats(todayProgress.day, false);
      }
    }
    
    try {
      await updateProgress(updated);
      await refreshData();
    } catch (err) {
      await refreshData();
    }
  };

  const resetChallenge = async () => {
    if (window.confirm(t('reset.confirm').replace('{attempt}', currentAttempt.toString()))) {
      try {
        await resetWithArchive();
        await loadData();
        setView('dashboard');
      } catch (error) {
        console.error('Failed to reset:', error);
      }
    }
  };

  const getCompletedCount = () => {
    if (!todayProgress) return 0;
    let count = 0;
    if (todayProgress.workout1) count++;
    if (todayProgress.workout2) count++;
    if (todayProgress.diet) count++;
    if (todayProgress.water >= 3.78) count++;
    if (todayProgress.reading) count++;
    if (todayProgress.photo) count++;
    return count;
  };

  const DAYS_PER_PAGE = 15;
  const totalPages = Math.ceil(75 / DAYS_PER_PAGE);
  const currentPageDays = Array.from({ length: DAYS_PER_PAGE }, (_, i) => {
    const day = calendarPage * DAYS_PER_PAGE + i + 1;
    return day <= 75 ? day : null;
  }).filter(Boolean) as number[];

  // Get completed count early for the celebration effect
  const getCompletedCountEarly = () => {
    if (!todayProgress) return 0;
    let count = 0;
    if (todayProgress.workout1) count++;
    if (todayProgress.workout2) count++;
    if (todayProgress.diet) count++;
    if (todayProgress.water >= 3.78) count++;
    if (todayProgress.reading) count++;
    if (todayProgress.photo) count++;
    return count;
  };

  const earlyCompletedCount = getCompletedCountEarly();
  
  // Golden particles for all done - MUST be before any conditional returns
  useEffect(() => {
    if (earlyCompletedCount === 6 && todayProgress) {
      const container = document.querySelector('.celebration-container');
      if (container) {
        for (let i = 0; i < 20; i++) {
          setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'golden-particle';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.bottom = '20%';
            particle.style.animationDelay = `${Math.random() * 0.5}s`;
            container.appendChild(particle);
            setTimeout(() => particle.remove(), 2000);
          }, i * 100);
        }
      }
    }
  }, [earlyCompletedCount, todayProgress]);

  // Filter badges by category
  const filteredBadges = selectedCategory === 'all' 
    ? badges 
    : badges.filter(b => b.category === selectedCategory);
  
  const unlockedBadges = badges.filter(b => b.unlocked_at);
  const lockedBadges = badges.filter(b => !b.unlocked_at);

  if (isLoading || !dbInitialized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full mb-4" />
        <p className="text-zinc-500 text-sm">Loading...</p>
      </div>
    );
  }

  const completedCount = getCompletedCount();

  const isAllDone = completedCount === 6;

  return (
    <div className="min-h-screen max-w-md mx-auto pb-24 bg-black text-white">
      <header className="pt-12 pb-4 px-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black tracking-tighter">75 HARD</h1>
          <p className="text-zinc-500 text-xs font-bold tracking-widest uppercase mt-1">{t('app.attempt')} #{currentAttempt}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={toggleNotifications} onMouseDown={createRipple}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors hover-lift ${
              notificationsEnabled ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-white/5 border-white/10 text-zinc-400'
            }`}>
            {notificationsEnabled ? <Bell size={18} /> : <BellOff size={18} />}
          </button>
          <button onClick={resetChallenge} onMouseDown={createRipple}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-zinc-400 transition-colors hover-lift">
            <RotateCcw size={18} />
          </button>
        </div>
      </header>

      <div className="px-6 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex-shrink-0 px-3 py-2 bg-white/5 rounded-xl border border-white/10">
            <p className="text-[10px] text-zinc-500 uppercase font-bold">{t('dashboard.completed')}</p>
            <p className="text-lg font-black text-emerald-400">{stats.completedDays}<span className="text-zinc-600 text-sm">/75</span></p>
          </div>
          <div className="flex-shrink-0 px-3 py-2 bg-white/5 rounded-xl border border-white/10">
            <p className="text-[10px] text-zinc-500 uppercase font-bold">{t('dashboard.streak')}</p>
            <p className={`text-lg font-black text-orange-400 ${stats.currentStreak >= 3 ? 'flame-container' : ''}`}>
              <span className={stats.currentStreak >= 3 ? 'flame-pulse' : ''}>{stats.currentStreak}</span> 🔥
            </p>
          </div>
          <div className="flex-shrink-0 px-3 py-2 bg-white/5 rounded-xl border border-white/10">
            <p className="text-[10px] text-zinc-500 uppercase font-bold">{t('dashboard.totalWater')}</p>
            <p className="text-lg font-black text-blue-400">{stats.totalWater.toFixed(0)}L</p>
          </div>
          <div className="flex-shrink-0 px-3 py-2 bg-white/5 rounded-xl border border-white/10">
            <p className="text-[10px] text-zinc-500 uppercase font-bold">{t('nav.badges')}</p>
            <p className="text-lg font-black text-purple-400">{unlockedBadges.length}<span className="text-zinc-600 text-sm">/{TOTAL_BADGE_COUNT}</span></p>
          </div>
        </div>
      </div>

      <main className="px-6 pb-8">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              <motion.div layout className={`relative p-5 rounded-2xl border overflow-hidden shadow-2xl transition-colors duration-500 celebration-container ${isAllDone ? 'bg-emerald-950/40 border-emerald-500/30 celebration-pulse' : 'bg-white/5 border-white/10'}`}>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="relative z-10 flex justify-between items-center">
                  <div>
                    <p className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] mb-1">{t('dashboard.day')}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 neon-glow">{todayProgress?.day || 1}</span>
                      <span className="text-lg text-zinc-600 font-bold">/75</span>
                    </div>
                  </div>
                  <div className="relative w-20 h-20">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-black/40" />
                      <motion.circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent"
                        strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * completedCount) / 6}
                        className={isAllDone ? 'text-emerald-400' : 'text-white'} strokeLinecap="round"
                        transition={{ duration: 1, type: 'spring' }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className={`text-xl font-black ${isAllDone ? 'text-emerald-400' : 'text-white'}`}>{completedCount}</span>
                      <span className="text-[8px] text-zinc-500 uppercase font-bold">/6</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Daily Stoic Quote */}
              <DailyQuote isDarkMode={true} language={settings.language} />

              <div className="grid grid-cols-2 gap-3">
                {TASKS.map((task) => {
                  const Icon = IconMap[task.icon];
                  if (task.id === 'water') {
                    const waterAmount = todayProgress?.water || 0;
                    const waterPercent = Math.min(100, (waterAmount / 3.78) * 100);
                    const isWaterDone = waterAmount >= 3.78;
                    return (
                      <div key={task.id} className={`col-span-2 relative p-5 rounded-[2rem] border overflow-hidden transition-all duration-300 ${isWaterDone ? 'bg-blue-950/30 border-blue-500/30' : 'bg-white/5 border-white/10'}`}>
                        <motion.div initial={false} animate={{ height: `${waterPercent}%` }} transition={{ duration: 0.8, ease: "easeOut" }}
                          className="absolute bottom-0 left-0 right-0 z-0 overflow-hidden">
                          <div className="water-wave" /><div className="water-wave-top" />
                          <div className="water-bubbles"><div className="water-bubble" /><div className="water-bubble" /><div className="water-bubble" /><div className="water-bubble" /><div className="water-bubble" /></div>
                        </motion.div>
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`p-4 rounded-2xl ${isWaterDone ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25' : 'bg-white/5 text-blue-400'}`}><Icon size={24} /></div>
                            <div>
                              <p className={`font-bold ${isWaterDone ? 'text-blue-400' : 'text-zinc-200'}`}>{task.label}</p>
                              <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mt-1">{t('tasks.water.goal')}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
                            <button onClick={() => updateWater(-0.5)} onMouseDown={createRipple} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-zinc-400 transition-colors active:scale-95 hover-lift"><Minus size={18} /></button>
                            <span className="font-black text-sm w-12 text-center neon-blue count-up" key={waterAmount}>{waterAmount.toFixed(1)}L</span>
                            <button onClick={() => updateWater(0.5)} onMouseDown={createRipple} className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-zinc-400 transition-colors active:scale-95 hover-lift"><Plus size={18} /></button>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  const isChecked = todayProgress ? !!todayProgress[task.id] : false;
                  return (
                    <motion.button key={task.id} whileTap={{ scale: 0.95 }} onClick={(e) => toggleTask(task.id, e)} onMouseDown={createRipple}
                      className={`relative p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-300 overflow-hidden border hover-lift ${isChecked ? 'bg-emerald-950/30 border-emerald-500/30' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                      <div className={`p-3 rounded-xl transition-colors ${isChecked ? 'bg-emerald-500 text-white' : 'bg-white/5 text-zinc-400'}`}><Icon size={20} /></div>
                      <div className="text-center"><p className={`font-bold text-xs ${isChecked ? 'text-emerald-400' : 'text-zinc-200'}`}>{task.label}</p></div>
                      {isChecked && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 text-emerald-500"><Check size={14} strokeWidth={4} /></motion.div>}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'calendar' && (
            <motion.div key="calendar" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <button onClick={() => setCalendarPage(Math.max(0, calendarPage - 1))} disabled={calendarPage === 0} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center disabled:opacity-30"><ChevronLeft size={18} /></button>
                  <div className="text-center"><p className="text-sm font-bold">Days {currentPageDays[0]}-{currentPageDays[currentPageDays.length - 1]}</p><p className="text-[10px] text-zinc-500">{calendarPage + 1} / {totalPages}</p></div>
                  <button onClick={() => setCalendarPage(Math.min(totalPages - 1, calendarPage + 1))} disabled={calendarPage === totalPages - 1} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center disabled:opacity-30"><ChevronRight size={18} /></button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {currentPageDays.map((day) => {
                    const record = history.find(h => h.day === day);
                    const isCompleted = record?.completed === 1;
                    const isCurrent = todayProgress?.day === day;
                    const isPast = todayProgress ? day < todayProgress.day : false;
                    return (
                      <motion.div key={day} initial={{ scale: 0.8 }} animate={{ scale: 1 }}
                        className={`aspect-square rounded-xl flex items-center justify-center text-sm font-black transition-all ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : isCurrent ? 'bg-white/20 text-white border-2 border-white/50' : isPast ? 'bg-red-500/10 text-red-500/50 border border-red-500/20' : 'bg-black/40 text-zinc-600 border border-white/5'}`}>
                        {day}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'stats' && (
            <motion.div key="stats" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h2 className="text-lg font-black mb-4">{t('stats.title')}</h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                    <p className="text-[10px] text-emerald-400 uppercase font-bold">{t('stats.completedDays')}</p>
                    <p className="text-2xl font-black text-emerald-400">{stats.completedDays}</p>
                    <p className="text-[10px] text-zinc-500">{t('stats.days')}</p>
                  </div>
                  <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <p className="text-[10px] text-blue-400 uppercase font-bold">{t('stats.totalWater')}</p>
                    <p className="text-2xl font-black text-blue-400">{stats.totalWater.toFixed(0)}L</p>
                    <p className="text-[10px] text-zinc-500">{t('stats.consumed')}</p>
                  </div>
                  <div className="p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                    <p className="text-[10px] text-orange-400 uppercase font-bold">{t('stats.currentStreak')}</p>
                    <p className="text-2xl font-black text-orange-400">{stats.currentStreak}</p>
                    <p className="text-[10px] text-zinc-500">{t('stats.days')} 🔥</p>
                  </div>
                  <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                    <p className="text-[10px] text-purple-400 uppercase font-bold">{t('stats.successRate')}</p>
                    <p className="text-2xl font-black text-purple-400">{history.length > 0 ? Math.round((stats.completedDays / history.length) * 100) : 0}%</p>
                    <p className="text-[10px] text-zinc-500">{t('stats.completion')}</p>
                  </div>
                </div>
              </div>
              
              {/* Badges Summary */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-black">{t('badges.title')}</h2>
                  <span className="text-sm text-zinc-400">{unlockedBadges.length}/{TOTAL_BADGE_COUNT}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
                      <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent"
                        strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * unlockedBadges.length) / TOTAL_BADGE_COUNT}
                        className="text-purple-500" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Trophy size={24} className="text-purple-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-zinc-400 mb-2">{t('badges.progress')}</p>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                        style={{ width: `${(unlockedBadges.length / TOTAL_BADGE_COUNT) * 100}%` }} />
                    </div>
                    <p className="text-xs text-zinc-500 mt-1">{Math.round((unlockedBadges.length / TOTAL_BADGE_COUNT) * 100)}% {t('badges.complete')}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h2 className="text-lg font-black mb-4">{t('history.title')}</h2>
                {challengeHistory.length === 0 ? (
                  <div className="text-center py-8"><History size={48} className="text-zinc-700 mx-auto mb-4" /><p className="text-zinc-500 text-sm">{t('history.empty')}</p></div>
                ) : (
                  <div className="space-y-3">
                    {challengeHistory.map((challenge: any) => (
                      <div key={challenge.id} className="w-full p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${challenge.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-orange-400'}`}>
                              {challenge.status === 'completed' ? <Trophy size={20} /> : <Flame size={20} />}
                            </div>
                            <div><p className="font-bold text-sm">{t('history.attempt')} #{challenge.attempt_number}</p><p className="text-[10px] text-zinc-500">{challenge.completed_days} {t('stats.days')}</p></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {view === 'badges' && (
            <motion.div key="badges" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-4">
              {/* Badge Progress Header */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-black">{t('badges.title')}</h2>
                    <p className="text-xs text-zinc-500">{t('badges.subtitle')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-purple-400">{unlockedBadges.length}<span className="text-zinc-600 text-sm">/{TOTAL_BADGE_COUNT}</span></p>
                    <p className="text-[10px] text-zinc-500">{t('badges.unlocked')}</p>
                  </div>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${(unlockedBadges.length / TOTAL_BADGE_COUNT) * 100}%` }} />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`flex-shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === 'all' 
                      ? 'bg-white text-black' 
                      : 'bg-white/5 text-zinc-400 border border-white/10'
                  }`}
                >
                  {t('badges.filter.all')}
                </button>
                {(Object.keys(categoryNames) as BadgeCategory[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex-shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedCategory === cat 
                        ? `${BADGE_CATEGORY_COLORS[cat].bg} ${BADGE_CATEGORY_COLORS[cat].text} border ${BADGE_CATEGORY_COLORS[cat].border}` 
                        : 'bg-white/5 text-zinc-400 border border-white/10'
                    }`}
                  >
                    {categoryNames[cat]}
                  </button>
                ))}
              </div>

              {/* Unlocked Badges */}
              {(selectedCategory === 'all' || unlockedBadges.some(b => b.category === selectedCategory)) && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{t('badges.unlockedSection')}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredBadges
                      .filter(b => b.unlocked_at)
                      .map((badge) => {
                        const Icon = IconMap[badge.icon] || Trophy;
                        const colors = BADGE_CATEGORY_COLORS[badge.category];
                        return (
                          <motion.div
                            key={badge.id}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`p-4 rounded-2xl border ${colors.bg} ${colors.border} relative overflow-hidden`}
                          >
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-2xl" />
                            <div className="relative z-10">
                              <div className={`w-10 h-10 rounded-xl ${colors.bg} ${colors.icon} flex items-center justify-center mb-3`}>
                                <Icon size={20} />
                              </div>
                              <p className={`font-bold text-sm ${colors.text} mb-1`}>{badge.title}</p>
                              <p className="text-[10px] text-zinc-500 leading-tight">{badge.description}</p>
                            </div>
                            <div className="absolute top-2 right-2">
                              <Unlock size={12} className="text-zinc-600" />
                            </div>
                          </motion.div>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Locked Badges */}
              {(selectedCategory === 'all' || lockedBadges.some(b => b.category === selectedCategory)) && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{t('badges.lockedSection')}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {filteredBadges
                      .filter(b => !b.unlocked_at)
                      .map((badge) => {
                        const Icon = IconMap[badge.icon] || Trophy;
                        const progress = badgeProgress[badge.id];
                        const isSecret = badge.isSecret;
                        
                        return (
                          <motion.div
                            key={badge.id}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="p-4 rounded-2xl border bg-white/5 border-white/10 opacity-60"
                          >
                            <div className="w-10 h-10 rounded-xl bg-white/5 text-zinc-600 flex items-center justify-center mb-3">
                              {isSecret ? <HelpCircle size={20} /> : <Icon size={20} />}
                            </div>
                            <p className="font-bold text-sm text-zinc-400 mb-1">
                              {isSecret ? '???' : badge.title}
                            </p>
                            <p className="text-[10px] text-zinc-600 leading-tight mb-2">
                              {isSecret ? t('badges.secretHint') : badge.description}
                            </p>
                            {!isSecret && progress && progress.target > 0 && (
                              <div className="space-y-1">
                                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-zinc-600 rounded-full transition-all duration-500"
                                    style={{ width: `${progress.percentage}%` }}
                                  />
                                </div>
                                <p className="text-[8px] text-zinc-600">{progress.current}/{progress.target}</p>
                              </div>
                            )}
                            <div className="absolute top-2 right-2">
                              <Lock size={12} className="text-zinc-700" />
                            </div>
                          </motion.div>
                        );
                      })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {view === 'settings' && (
          <SettingsView settings={settings} notificationsEnabled={notificationsEnabled} onClose={() => setView('dashboard')}
            onToggleNotifications={toggleNotifications} onUpdateNotificationTime={updateNotificationTime}
            onUpdateSettings={(newSettings) => { setSettings(newSettings); saveSettings(newSettings); }}
            onDebugAddDay={async () => { await debugAddDay(); await loadData(); }}
            onDebugCompleteThreeWeeks={async () => { await debugCompleteThreeWeeks(); await loadData(); }}
            onDebugCompleteToday={async () => { await debugCompleteToday(); await loadData(); }}
            onDebugCompleteAll={async () => { await debugCompleteAll(); await loadData(); }}
            onDebugGenerateRandom={async () => { await debugGenerateRandomHistory(30); await loadData(); }}
            onDebugReset={async () => { await resetAllProgress(); await loadData(); }}
            onDebugNextDay={async () => {
              if (!todayProgress) return;
              // Mark current day as completed
              const completedToday: DayProgress = {
                ...todayProgress,
                workout1: 1, workout2: 1, diet: 1, water: 3.8, reading: 1, photo: 1, completed: 1
              };
              await updateProgress(completedToday);
              // Update lifetime stats with current day
              await updateLifetimeStats(todayProgress.day, false);
              // Change current day's date to "yesterday" so system creates new "today"
              const yesterday = new Date();
              yesterday.setDate(yesterday.getDate() - 1);
              await updateDayDate(todayProgress.day, yesterday.toISOString().split('T')[0]);
              // Create next day progress (this will become the new "today")
              const today = new Date();
              const todayStr = today.toISOString().split('T')[0];
              await createProgress(todayProgress.day + 1, todayStr);
              await loadData();
            }} />
        )}
      </AnimatePresence>

      <RadialMenu currentView={view} onViewChange={(newView) => { setView(newView); if (newView !== 'dashboard' && newView !== 'settings') refreshData(); }} t={t} />
      
      {/* Achievement Unlocked Notification */}
      <AchievementUnlock 
        badges={badges} 
        language={settings.language} 
        soundEnabled={settings.soundEnabled} 
      />
    </div>
  );
}
