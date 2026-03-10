/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const en = {
  // App
  app: {
    name: '75 HARD',
    tagline: 'Mental Toughness Challenge',
    attempt: 'Attempt',
  },

  // Navigation
  nav: {
    today: 'Today',
    stats: 'Stats',
    days: 'Days',
    photos: 'Photos',
    badges: 'Badges',
    history: 'History',
    settings: 'Settings',
  },

  // Tasks
  tasks: {
    workout1: {
      label: 'Workout 1',
      description: '45 minutes (indoor or outdoor)',
    },
    workout2: {
      label: 'Workout 2',
      description: '45 minutes (must be outdoor)',
    },
    diet: {
      label: 'Diet',
      description: 'Follow diet plan, no cheat meals',
    },
    water: {
      label: 'Water',
      description: 'Drink 3.78 liters (1 gallon)',
      goal: 'Goal: 3.78L',
    },
    reading: {
      label: 'Reading',
      description: 'Read 10 pages of non-fiction',
    },
    photo: {
      label: 'Progress Photo',
      description: 'Take a daily progress photo',
    },
  },

  // Dashboard
  dashboard: {
    day: 'Day',
    completed: 'Completed',
    of: 'of',
    streak: 'Streak',
    totalWater: 'Total Water',
    days: 'days',
    liters: 'liters',
  },

  // Statistics
  stats: {
    title: 'Statistics',
    completedDays: 'Completed Days',
    totalWater: 'Total Water',
    currentStreak: 'Current Streak',
    successRate: 'Success Rate',
    completion: 'completion',
    consumed: 'consumed',
    days: 'days',
  },

  // Calendar
  calendar: {
    title: 'Days',
    completed: 'Completed',
    current: 'Current',
    missed: 'Missed',
    upcoming: 'Upcoming',
  },

  // Gallery
  gallery: {
    title: 'Photos',
    currentAttempt: 'Current Attempt',
    archived: 'Archived',
    addNote: 'Add note...',
    save: 'Save',
    noPhotos: 'No photos yet',
    takePhoto: 'Take your first progress photo',
  },

  // Badges
  badges: {
    title: 'Badges',
    subtitle: 'Track your achievements and progress',
    unlocked: 'Unlocked',
    locked: 'Locked',
    days: 'days',
    newBadge: 'New Badge Unlocked!',
    progress: 'Progress',
    complete: 'Complete',
    unlockedSection: 'Unlocked Badges',
    lockedSection: 'Locked Badges',
    secretHint: 'Hidden achievement - Discover the conditions!',
    filter: {
      all: 'All',
    },
    category: {
      milestone: 'Milestone',
      streak: 'Streak',
      task: 'Task Master',
      challenge: 'Challenge',
      failure: 'Learning Experience',
      special: 'Special',
      secret: 'Secret',
    },
  },

  // History
  history: {
    title: 'History',
    completed: 'Completed',
    abandoned: 'Abandoned',
    daysCompleted: 'days completed',
    successRate: 'Success rate',
    longestStreak: 'Longest streak',
    totalWater: 'Total water',
    badgesEarned: 'Badges earned',
    noHistory: 'No challenge history yet',
    attempt: 'Attempt',
    empty: 'No attempt history yet',
  },

  // Settings
  settings: {
    title: 'Settings',
    notifications: 'Notifications',
    masterSwitch: 'Master switch for all alerts',
    enableNotifications: 'Enable Notifications',
    app: 'App',
    soundEffects: 'Sound Effects',
    soundDesc: 'UI sounds',
    hapticFeedback: 'Haptic Feedback',
    hapticDesc: 'Vibration on interactions',
    language: 'Language',
    languageDesc: 'Select your preferred language',
    selectLanguage: 'Select Language',
    english: 'English',
    turkish: 'Türkçe',
    about: 'About',
    version: 'Version 1.0.0',
  },

  // Notification Settings
  notifications: {
    workout1: 'Workout 1',
    workout1Desc: 'First 45-min workout',
    workout2: 'Workout 2',
    workout2Desc: 'Outdoor workout',
    water: 'Water Reminders',
    waterDesc: 'Hydration alerts',
    reading: 'Reading Reminder',
    readingDesc: '10 pages daily',
    finalCall: 'Final Call',
    finalCallDesc: 'Incomplete tasks alert',
    interval: 'hours',
  },

  // Reset
  reset: {
    title: 'Reset Challenge',
    confirm: 'Reset challenge?\n\nAttempt #{attempt} will be saved to history.',
    button: 'Reset',
  },

  // Debug
  debug: {
    title: 'Debug Tools',
    addDay: 'Add 1 Day',
    addDayDesc: 'Create new day with random data',
    nextDay: 'Next Day',
    nextDayDesc: 'Skip to next day (simulates time passing)',
    complete3Weeks: 'Complete 3 Weeks',
    complete3WeeksDesc: 'Instantly complete 21 days',
    completeToday: 'Complete Today',
    completeTodayDesc: 'Mark all today\'s tasks done',
    randomHistory: 'Generate Random History',
    randomHistoryDesc: 'Create 30 days of random data',
    completeAll: 'Complete All 75 Days',
    completeAllDesc: 'Cheat mode - finish challenge',
    resetDB: 'Reset Database',
    resetDBDesc: 'Clear all data',
  },

  // Common
  common: {
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
  },
};

export type TranslationKey = keyof typeof en;
