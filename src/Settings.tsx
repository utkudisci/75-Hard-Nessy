/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Clock,
  Volume2,
  Smartphone,
  ChevronLeft,
  Droplets,
  BookOpen,
  Bug,
  Plus,
  Calendar,
  CheckCircle,
  Trash2,
  Shuffle,
  Trophy,
  Globe,
} from 'lucide-react';
import { AppSettings, Language } from './types';
import { useTranslation } from './i18n';

interface SettingsProps {
  settings: AppSettings;
  notificationsEnabled: boolean;
  onClose: () => void;
  onToggleNotifications: () => void;
  onUpdateNotificationTime: (key: keyof AppSettings['notifications'], value: string | number | boolean) => void;
  onUpdateSettings: (settings: AppSettings) => void;
  // Debug functions
  onDebugAddDay?: () => void;
  onDebugCompleteThreeWeeks?: () => void;
  onDebugCompleteToday?: () => void;
  onDebugCompleteAll?: () => void;
  onDebugGenerateRandom?: () => void;
  onDebugReset?: () => void;
  onDebugNextDay?: () => void;
}

export default function SettingsView({
  settings,
  notificationsEnabled,
  onClose,
  onToggleNotifications,
  onUpdateNotificationTime,
  onUpdateSettings,
  onDebugAddDay,
  onDebugCompleteThreeWeeks,
  onDebugCompleteToday,
  onDebugCompleteAll,
  onDebugGenerateRandom,
  onDebugReset,
  onDebugNextDay,
}: SettingsProps) {
  const [showDebug, setShowDebug] = useState(false);
  const { t } = useTranslation(settings.language);

  const handleLanguageChange = (lang: Language) => {
    const newSettings = { ...settings, language: lang };
    onUpdateSettings(newSettings);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="fixed inset-0 z-50 bg-black pt-12"
    >
      {/* Settings Header */}
      <header className="px-6 pb-4 flex items-center gap-4 border-b border-white/10">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-black">{t('settings.title')}</h1>
      </header>

      <main className="p-6 space-y-6 overflow-y-auto pb-24">
        {/* Notifications Section */}
        <section>
          <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Bell size={16} /> {t('settings.notifications')}
          </h2>
          
          {/* Master Toggle */}
          <div className="p-4 bg-white/5 rounded-2xl border border-white/10 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">{t('settings.enableNotifications')}</p>
                <p className="text-xs text-zinc-500">{t('settings.masterSwitch')}</p>
              </div>
              <button
                onClick={onToggleNotifications}
                className={`w-14 h-8 rounded-full transition-colors relative ${
                  notificationsEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                }`}
              >
                <motion.div
                  animate={{ x: notificationsEnabled ? 24 : 4 }}
                  className="absolute top-1 w-6 h-6 bg-white rounded-full"
                />
              </button>
            </div>
          </div>

          {notificationsEnabled && (
            <div className="space-y-3">
              {/* Workout 1 */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-emerald-400" />
                    <div>
                      <p className="font-bold text-sm">{t('notifications.workout1')}</p>
                      <p className="text-xs text-zinc-500">{t('notifications.workout1Desc')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onUpdateNotificationTime('workout1Enabled', !settings.notifications.workout1Enabled)}
                    className={`w-12 h-7 rounded-full transition-colors relative ${
                      settings.notifications.workout1Enabled ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.notifications.workout1Enabled ? 22 : 3 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full"
                    />
                  </button>
                </div>
                {settings.notifications.workout1Enabled && (
                  <input
                    type="time"
                    value={settings.notifications.workout1Time}
                    onChange={(e) => onUpdateNotificationTime('workout1Time', e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>

              {/* Workout 2 */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-orange-400" />
                    <div>
                      <p className="font-bold text-sm">{t('notifications.workout2')}</p>
                      <p className="text-xs text-zinc-500">{t('notifications.workout2Desc')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onUpdateNotificationTime('workout2Enabled', !settings.notifications.workout2Enabled)}
                    className={`w-12 h-7 rounded-full transition-colors relative ${
                      settings.notifications.workout2Enabled ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.notifications.workout2Enabled ? 22 : 3 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full"
                    />
                  </button>
                </div>
                {settings.notifications.workout2Enabled && (
                  <input
                    type="time"
                    value={settings.notifications.workout2Time}
                    onChange={(e) => onUpdateNotificationTime('workout2Time', e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>

              {/* Water Reminders */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Droplets size={18} className="text-blue-400" />
                    <div>
                      <p className="font-bold text-sm">{t('notifications.water')}</p>
                      <p className="text-xs text-zinc-500">{t('notifications.waterDesc')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onUpdateNotificationTime('waterEnabled', !settings.notifications.waterEnabled)}
                    className={`w-12 h-7 rounded-full transition-colors relative ${
                      settings.notifications.waterEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.notifications.waterEnabled ? 22 : 3 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full"
                    />
                  </button>
                </div>
                {settings.notifications.waterEnabled && (
                  <div className="flex gap-2">
                    {[1, 2, 3].map((hours) => (
                      <button
                        key={hours}
                        onClick={() => onUpdateNotificationTime('waterReminderInterval', hours)}
                        className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${
                          settings.notifications.waterReminderInterval === hours
                            ? 'bg-blue-500 text-white'
                            : 'bg-white/5 text-zinc-400'
                        }`}
                      >
                        {hours}{t('notifications.interval')}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reading Reminder */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <BookOpen size={18} className="text-purple-400" />
                    <div>
                      <p className="font-bold text-sm">{t('notifications.reading')}</p>
                      <p className="text-xs text-zinc-500">{t('notifications.readingDesc')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onUpdateNotificationTime('readingEnabled', !settings.notifications.readingEnabled)}
                    className={`w-12 h-7 rounded-full transition-colors relative ${
                      settings.notifications.readingEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.notifications.readingEnabled ? 22 : 3 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full"
                    />
                  </button>
                </div>
                {settings.notifications.readingEnabled && (
                  <input
                    type="time"
                    value={settings.notifications.readingTime}
                    onChange={(e) => onUpdateNotificationTime('readingTime', e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>

              {/* Final Call */}
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Bell size={18} className="text-red-400" />
                    <div>
                      <p className="font-bold text-sm">{t('notifications.finalCall')}</p>
                      <p className="text-xs text-zinc-500">{t('notifications.finalCallDesc')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onUpdateNotificationTime('lastCallEnabled', !settings.notifications.lastCallEnabled)}
                    className={`w-12 h-7 rounded-full transition-colors relative ${
                      settings.notifications.lastCallEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings.notifications.lastCallEnabled ? 22 : 3 }}
                      className="absolute top-1 w-5 h-5 bg-white rounded-full"
                    />
                  </button>
                </div>
                {settings.notifications.lastCallEnabled && (
                  <input
                    type="time"
                    value={settings.notifications.lastCallTime}
                    onChange={(e) => onUpdateNotificationTime('lastCallTime', e.target.value)}
                    className="w-full bg-black/50 border border-white/20 rounded-lg px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>
            </div>
          )}
        </section>

        {/* App Settings */}
        <section>
          <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Smartphone size={16} /> {t('settings.app')}
          </h2>
          
          <div className="space-y-3">
            {/* Sound Toggle */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Volume2 size={18} className="text-yellow-400" />
                  <div>
                    <p className="font-bold text-sm">{t('settings.soundEffects')}</p>
                    <p className="text-xs text-zinc-500">{t('settings.soundDesc')}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const newSettings = { ...settings, soundEnabled: !settings.soundEnabled };
                    onUpdateSettings(newSettings);
                  }}
                  className={`w-12 h-7 rounded-full transition-colors relative ${
                    settings.soundEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                  }`}
                >
                  <motion.div
                    animate={{ x: settings.soundEnabled ? 22 : 3 }}
                    className="absolute top-1 w-5 h-5 bg-white rounded-full"
                  />
                </button>
              </div>
            </div>

            {/* Haptic Toggle */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone size={18} className="text-pink-400" />
                  <div>
                    <p className="font-bold text-sm">{t('settings.hapticFeedback')}</p>
                    <p className="text-xs text-zinc-500">{t('settings.hapticDesc')}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const newSettings = { ...settings, hapticEnabled: !settings.hapticEnabled };
                    onUpdateSettings(newSettings);
                  }}
                  className={`w-12 h-7 rounded-full transition-colors relative ${
                    settings.hapticEnabled ? 'bg-emerald-500' : 'bg-zinc-700'
                  }`}
                >
                  <motion.div
                    animate={{ x: settings.hapticEnabled ? 22 : 3 }}
                    className="absolute top-1 w-5 h-5 bg-white rounded-full"
                  />
                </button>
              </div>
            </div>

            {/* Language Selection */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <Globe size={18} className="text-cyan-400" />
                <div>
                  <p className="font-bold text-sm">{t('settings.language')}</p>
                  <p className="text-xs text-zinc-500">{t('settings.languageDesc')}</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                    settings.language === 'en'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                  }`}
                >
                  🇺🇸 {t('settings.english')}
                </button>
                <button
                  onClick={() => handleLanguageChange('tr')}
                  className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                    settings.language === 'tr'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                  }`}
                >
                  🇹🇷 {t('settings.turkish')}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Debug Tools - Hidden by default */}
        <section className="pt-6 border-t border-white/10">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="w-full flex items-center justify-between p-3 bg-zinc-900/50 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Bug size={18} className="text-amber-500" />
              <span className="font-bold text-sm text-zinc-400">{t('debug.title')}</span>
            </div>
            <span className="text-xs text-zinc-600">{showDebug ? t('common.close') : t('common.edit')}</span>
          </button>

          <AnimatePresence>
            {showDebug && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 space-y-2">
                  <p className="text-[10px] text-zinc-600 uppercase tracking-wider mb-3">Testing Scenarios</p>
                  
                  <button
                    onClick={onDebugAddDay}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all flex items-center gap-3"
                  >
                    <Plus size={16} className="text-emerald-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.addDay')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.addDayDesc')}</p>
                    </div>
                  </button>

                  <button
                    onClick={onDebugNextDay}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all flex items-center gap-3"
                  >
                    <Calendar size={16} className="text-cyan-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.nextDay')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.nextDayDesc')}</p>
                    </div>
                  </button>

                  <button
                    onClick={onDebugCompleteThreeWeeks}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all flex items-center gap-3"
                  >
                    <Calendar size={16} className="text-blue-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.complete3Weeks')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.complete3WeeksDesc')}</p>
                    </div>
                  </button>

                  <button
                    onClick={onDebugCompleteToday}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all flex items-center gap-3"
                  >
                    <CheckCircle size={16} className="text-purple-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.completeToday')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.completeTodayDesc')}</p>
                    </div>
                  </button>

                  <button
                    onClick={onDebugGenerateRandom}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all flex items-center gap-3"
                  >
                    <Shuffle size={16} className="text-orange-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.randomHistory')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.randomHistoryDesc')}</p>
                    </div>
                  </button>

                  <button
                    onClick={onDebugCompleteAll}
                    className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-yellow-500/50 hover:bg-yellow-500/5 transition-all flex items-center gap-3"
                  >
                    <Trophy size={16} className="text-yellow-500" />
                    <div className="text-left">
                      <p className="text-sm font-bold text-zinc-300">{t('debug.completeAll')}</p>
                      <p className="text-[10px] text-zinc-600">{t('debug.completeAllDesc')}</p>
                    </div>
                  </button>

                  <div className="pt-2 border-t border-zinc-800 mt-4">
                    <button
                      onClick={onDebugReset}
                      className="w-full p-3 bg-red-950/30 rounded-xl border border-red-900/50 hover:border-red-500/50 hover:bg-red-500/10 transition-all flex items-center gap-3"
                    >
                      <Trash2 size={16} className="text-red-500" />
                      <div className="text-left">
                        <p className="text-sm font-bold text-red-400">{t('debug.resetDB')}</p>
                        <p className="text-[10px] text-zinc-600">{t('debug.resetDBDesc')}</p>
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* About */}
        <section className="pt-8 border-t border-white/10">
          <div className="text-center">
            <p className="text-2xl font-black mb-2">75 HARD</p>
            <p className="text-xs text-zinc-500 mb-4">{t('app.tagline')}</p>
            <p className="text-[10px] text-zinc-600">{t('settings.version')}</p>
          </div>
        </section>
      </main>
    </motion.div>
  );
}
