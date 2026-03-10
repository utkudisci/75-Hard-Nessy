/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { Capacitor } from '@capacitor/core';
import { DayProgress, PhotoNote, Badge, ChallengeHistory, AttemptStats, BadgeDefinition, UserStats } from './types';
import { getBadgeDefinitions } from './constants';

const sqlite = new SQLiteConnection(CapacitorSQLite);

let db: SQLiteDBConnection | null = null;

// Web platformu için mock storage
let mockStorage: {
  progress: DayProgress[];
  photoNotes: PhotoNote[];
  badges: Badge[];
  challengeHistory: ChallengeHistory[];
  attemptStats: AttemptStats[];
  photosArchive: any[];
  currentChallenge: { id: number; attempt_number: number; start_date: string } | null;
  userStats: UserStats;
  lifetimeStats: {
    maxDayReached: number;  // Highest day ever reached across all challenges
    totalChallengesCompleted: number;
    totalDaysCompletedAllTime: number;
  };
} = {
  progress: [],
  photoNotes: [],
  badges: [],
  challengeHistory: [],
  attemptStats: [],
  photosArchive: [],
  currentChallenge: null,
  userStats: {
    completedDays: 0,
    totalWater: 0,
    currentStreak: 0,
    longestStreak: 0,
    totalWorkouts: 0,
    readingDays: 0,
    photosTaken: 0,
    dietDays: 0,
    perfectDays: 0,
    attemptCount: 1,
    resetCount: 0,
    outdoorWorkoutStreak: 0,
    dietStreak: 0,
  },
  lifetimeStats: {
    maxDayReached: 0,
    totalChallengesCompleted: 0,
    totalDaysCompletedAllTime: 0,
  },
};

const isNative = () => Capacitor.isNativePlatform();

// Initialize badge definitions
const initializeBadges = (language: string = 'en'): Badge[] => {
  const definitions = getBadgeDefinitions(language as 'en' | 'tr');
  return definitions.map(def => ({
    id: def.id,
    title: def.title,
    description: def.description,
    category: def.category,
    icon: def.icon,
    isSecret: def.isSecret,
    unlocked_at: undefined,
  }));
};

export const initDatabase = async (language: string = 'en'): Promise<void> => {
  try {
    if (!isNative()) {
      // Web platform - use mock storage
      console.log('Using mock storage for web platform');
      
      // Initialize mock badges
      if (mockStorage.badges.length === 0) {
        mockStorage.badges = initializeBadges(language);
      }
      
      // Initialize current challenge
      if (!mockStorage.currentChallenge) {
        mockStorage.currentChallenge = {
          id: 1,
          attempt_number: 1,
          start_date: new Date().toISOString().split('T')[0]
        };
      }
      
      console.log('Mock storage initialized');
      return;
    }
    
    // Native platform - use SQLite
    const isConn = await sqlite.isConnection('75hard', false);
    if (isConn.result) {
      db = await sqlite.retrieveConnection('75hard', false);
    } else {
      db = await sqlite.createConnection('75hard', false, 'no-encryption', 1, false);
    }
    
    await db.open();
    
    // Create all tables
    await db.execute(`
      CREATE TABLE IF NOT EXISTS progress (
        day INTEGER PRIMARY KEY,
        date TEXT NOT NULL,
        workout1 INTEGER DEFAULT 0,
        workout2 INTEGER DEFAULT 0,
        diet INTEGER DEFAULT 0,
        water REAL DEFAULT 0,
        reading INTEGER DEFAULT 0,
        photo INTEGER DEFAULT 0,
        completed INTEGER DEFAULT 0
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS photo_notes (
        day INTEGER PRIMARY KEY,
        photo_path TEXT,
        note TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Updated badges table with category
    await db.execute(`
      CREATE TABLE IF NOT EXISTS badges (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT DEFAULT 'milestone',
        unlocked_at TEXT,
        icon TEXT DEFAULT 'trophy',
        is_secret INTEGER DEFAULT 0
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS challenge_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        attempt_number INTEGER NOT NULL,
        start_date TEXT NOT NULL,
        end_date TEXT,
        completed_days INTEGER DEFAULT 0,
        total_days INTEGER DEFAULT 75,
        status TEXT DEFAULT 'abandoned',
        final_day INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS attempt_stats (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        challenge_id INTEGER NOT NULL,
        total_water REAL DEFAULT 0,
        avg_completion_rate REAL DEFAULT 0,
        badges_earned INTEGER DEFAULT 0,
        longest_streak INTEGER DEFAULT 0,
        photos_taken INTEGER DEFAULT 0,
        workouts_completed INTEGER DEFAULT 0
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS photos_archive (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        challenge_id INTEGER NOT NULL,
        day INTEGER NOT NULL,
        photo_path TEXT NOT NULL,
        note TEXT DEFAULT '',
        created_at TEXT
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS current_challenge (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        attempt_number INTEGER DEFAULT 1,
        start_date TEXT,
        last_reset_date TEXT
      )
    `);
    
    await db.execute(`
      CREATE TABLE IF NOT EXISTS lifetime_stats (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        maxDayReached INTEGER DEFAULT 0,
        totalChallengesCompleted INTEGER DEFAULT 0,
        totalDaysCompletedAllTime INTEGER DEFAULT 0
      )
    `);
    
    // Initialize lifetime_stats
    const lifetimeStats = await db.query('SELECT * FROM lifetime_stats WHERE id = 1');
    if (!lifetimeStats.values?.length) {
      await db.run('INSERT INTO lifetime_stats (id, maxDayReached, totalChallengesCompleted, totalDaysCompletedAllTime) VALUES (1, 0, 0, 0)');
    }
    
    // Initialize badges
    const badgeCount = await db.query('SELECT COUNT(*) as count FROM badges');
    if (badgeCount.values?.[0]?.count === 0) {
      const badges = initializeBadges(language);
      
      for (const badge of badges) {
        await db.run(
          'INSERT INTO badges (id, title, description, category, icon, is_secret) VALUES (?, ?, ?, ?, ?, ?)',
          [badge.id, badge.title, badge.description, badge.category, badge.icon, badge.isSecret ? 1 : 0]
        );
      }
    }
    
    // Initialize current challenge
    const currentChallenge = await db.query('SELECT * FROM current_challenge WHERE id = 1');
    if (!currentChallenge.values?.length) {
      await db.run(
        'INSERT INTO current_challenge (id, attempt_number, start_date) VALUES (1, 1, ?)',
        [new Date().toISOString().split('T')[0]]
      );
    }
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

// Helper function to get current challenge info
export const getCurrentChallengeInfo = async () => {
  if (!isNative()) {
    return mockStorage.currentChallenge || { attempt_number: 1, start_date: new Date().toISOString().split('T')[0] };
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM current_challenge WHERE id = 1');
  return result.values?.[0] || { attempt_number: 1, start_date: new Date().toISOString().split('T')[0] };
};

// Helper function to get database connection
const getDB = async (): Promise<SQLiteDBConnection> => {
  if (!isNative()) {
    throw new Error('Cannot use SQLite on web');
  }
  if (!db) {
    const isConn = await sqlite.isConnection('75hard', false);
    if (isConn.result) {
      db = await sqlite.retrieveConnection('75hard', false);
    } else {
      db = await sqlite.createConnection('75hard', false, 'no-encryption', 1, false);
      await db.open();
    }
  }
  return db;
};

// Progress functions
export const getAllProgress = async (): Promise<DayProgress[]> => {
  if (!isNative()) {
    return [...mockStorage.progress].sort((a, b) => a.day - b.day);
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM progress ORDER BY day');
  return result.values || [];
};

export const getProgressByDay = async (day: number): Promise<DayProgress | null> => {
  if (!isNative()) {
    return mockStorage.progress.find(p => p.day === day) || null;
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM progress WHERE day = ?', [day]);
  return result.values?.[0] || null;
};

export const getProgressByDate = async (date: string): Promise<DayProgress | null> => {
  if (!isNative()) {
    return mockStorage.progress.find(p => p.date === date) || null;
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM progress WHERE date = ?', [date]);
  return result.values?.[0] || null;
};

export const createProgress = async (day: number, date: string): Promise<DayProgress> => {
  const newProgress: DayProgress = {
    day, date, workout1: 0, workout2: 0, diet: 0, water: 0, reading: 0, photo: 0, completed: 0,
  };
  
  if (!isNative()) {
    mockStorage.progress.push(newProgress);
    return newProgress;
  }
  
  const db = await getDB();
  await db.run(
    'INSERT INTO progress (day, date, workout1, workout2, diet, water, reading, photo, completed) VALUES (?, ?, 0, 0, 0, 0, 0, 0, 0)',
    [day, date]
  );
  return newProgress;
};

export const updateProgress = async (progress: DayProgress): Promise<void> => {
  const isCompleted = 
    progress.workout1 === 1 &&
    progress.workout2 === 1 &&
    progress.diet === 1 &&
    progress.water >= 3.78 &&
    progress.reading === 1 &&
    progress.photo === 1;
  
  if (!isNative()) {
    const index = mockStorage.progress.findIndex(p => p.day === progress.day);
    if (index >= 0) {
      mockStorage.progress[index] = { ...progress, completed: isCompleted ? 1 : 0 };
    }
    return;
  }
  
  const db = await getDB();
  await db.run(
    'UPDATE progress SET workout1 = ?, workout2 = ?, diet = ?, water = ?, reading = ?, photo = ?, completed = ? WHERE day = ?',
    [progress.workout1, progress.workout2, progress.diet, progress.water, progress.reading, progress.photo, isCompleted ? 1 : 0, progress.day]
  );
};

export const resetAllProgress = async (): Promise<void> => {
  if (!isNative()) {
    mockStorage.progress = [];
    mockStorage.photoNotes = [];
    // NOTE: We DON'T reset milestone badges - they are lifetime achievements
    mockStorage.badges.forEach(b => {
      if (b.category !== 'milestone') {
        b.unlocked_at = undefined;
      }
    });
    mockStorage.userStats.resetCount++;
    return;
  }
  const db = await getDB();
  await db.run('DELETE FROM progress');
  await db.run('DELETE FROM photo_notes');
  // Only reset non-milestone badges
  await db.run("UPDATE badges SET unlocked_at = NULL WHERE category != 'milestone'");
};

export const getOrCreateTodayProgress = async (): Promise<DayProgress> => {
  const today = new Date().toISOString().split('T')[0];
  
  const allProgress = await getAllProgress();
  const maxDay = allProgress.length > 0 ? Math.max(...allProgress.map(p => p.day)) : 0;
  
  const todayProgress = await getProgressByDate(today);
  if (todayProgress) {
    return todayProgress;
  }
  
  const newDay = maxDay + 1;
  if (newDay > 75) {
    const lastDay = await getProgressByDay(75);
    return lastDay || createProgress(75, today);
  }
  
  return createProgress(newDay, today);
};

// Photo notes functions
export const savePhotoNote = async (day: number, photoPath: string, note: string): Promise<void> => {
  if (!isNative()) {
    const existing = mockStorage.photoNotes.find(p => p.day === day);
    if (existing) {
      existing.photo_path = photoPath;
      existing.note = note;
      existing.created_at = new Date().toISOString();
    } else {
      mockStorage.photoNotes.push({ day, photo_path: photoPath, note, created_at: new Date().toISOString() });
    }
    return;
  }
  const db = await getDB();
  await db.run(
    'INSERT OR REPLACE INTO photo_notes (day, photo_path, note, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)',
    [day, photoPath, note]
  );
};

export const getPhotoNote = async (day: number): Promise<PhotoNote | null> => {
  if (!isNative()) {
    return mockStorage.photoNotes.find(p => p.day === day) || null;
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM photo_notes WHERE day = ?', [day]);
  return result.values?.[0] || null;
};

export const getAllPhotoNotes = async (): Promise<PhotoNote[]> => {
  if (!isNative()) {
    return [...mockStorage.photoNotes].sort((a, b) => a.day - b.day);
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM photo_notes ORDER BY day');
  return result.values || [];
};

export const updatePhotoNote = async (day: number, note: string): Promise<void> => {
  if (!isNative()) {
    const existing = mockStorage.photoNotes.find(p => p.day === day);
    if (existing) {
      existing.note = note;
    }
    return;
  }
  const db = await getDB();
  await db.run('UPDATE photo_notes SET note = ? WHERE day = ?', [note, day]);
};

// ============================================
// BADGE FUNCTIONS
// ============================================

export const getAllBadges = async (): Promise<Badge[]> => {
  if (!isNative()) {
    return [...mockStorage.badges].sort((a, b) => a.title.localeCompare(b.title));
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM badges ORDER BY title');
  return (result.values || []).map((b: any) => ({
    ...b,
    isSecret: b.is_secret === 1,
  }));
};

export const getUnlockedBadges = async (): Promise<Badge[]> => {
  if (!isNative()) {
    return mockStorage.badges.filter(b => b.unlocked_at).sort((a, b) => a.title.localeCompare(b.title));
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM badges WHERE unlocked_at IS NOT NULL ORDER BY unlocked_at DESC');
  return (result.values || []).map((b: any) => ({
    ...b,
    isSecret: b.is_secret === 1,
  }));
};

export const getBadgesByCategory = async (category: string): Promise<Badge[]> => {
  if (!isNative()) {
    return mockStorage.badges.filter(b => b.category === category).sort((a, b) => a.title.localeCompare(b.title));
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM badges WHERE category = ? ORDER BY title', [category]);
  return (result.values || []).map((b: any) => ({
    ...b,
    isSecret: b.is_secret === 1,
  }));
};

export const unlockBadge = async (badgeId: string): Promise<void> => {
  const now = new Date().toISOString();
  if (!isNative()) {
    const badge = mockStorage.badges.find(b => b.id === badgeId);
    if (badge && !badge.unlocked_at) {
      badge.unlocked_at = now;
    }
    return;
  }
  const db = await getDB();
  await db.run('UPDATE badges SET unlocked_at = ? WHERE id = ? AND unlocked_at IS NULL', [now, badgeId]);
};

// ============================================
// LIFETIME STATS FUNCTIONS (Persistent across resets)
// ============================================

export const getLifetimeStats = async () => {
  if (!isNative()) {
    return mockStorage.lifetimeStats;
  }
  const db = await getDB();
  const result = await db.query('SELECT * FROM lifetime_stats WHERE id = 1');
  return result.values?.[0] || { maxDayReached: 0, totalChallengesCompleted: 0, totalDaysCompletedAllTime: 0 };
};

// Debug: Change a day's date (for testing "next day" functionality)
export const updateDayDate = async (day: number, newDate: string): Promise<void> => {
  if (!isNative()) {
    const progress = mockStorage.progress.find(p => p.day === day);
    if (progress) {
      progress.date = newDate;
    }
    return;
  }
  const db = await getDB();
  await db.run('UPDATE progress SET date = ? WHERE day = ?', [newDate, day]);
};

export const updateLifetimeStats = async (currentDay: number, isCompleted: boolean = false) => {
  const lifetime = await getLifetimeStats();
  const newMaxDay = Math.max(lifetime.maxDayReached || 0, currentDay);
  
  if (!isNative()) {
    mockStorage.lifetimeStats.maxDayReached = newMaxDay;
    if (isCompleted) {
      mockStorage.lifetimeStats.totalChallengesCompleted++;
    }
    return;
  }
  
  const db = await getDB();
  await db.run(
    'UPDATE lifetime_stats SET maxDayReached = ? WHERE id = 1',
    [newMaxDay]
  );
};

// Calculate comprehensive user stats for badge checking
export const calculateUserStats = async (): Promise<UserStats> => {
  const allProgress = await getAllProgress();
  const allPhotos = await getAllPhotoNotes();
  const challengeInfo = await getCurrentChallengeInfo();
  const history = await getChallengeHistory();
  
  const completedDays = allProgress.filter(p => p.completed === 1).length;
  const totalWater = allProgress.reduce((sum, p) => sum + (p.water || 0), 0);
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  for (let i = 0; i < allProgress.length; i++) {
    if (allProgress[i].completed === 1) {
      tempStreak++;
      if (i === allProgress.length - 1) {
        currentStreak = tempStreak;
      }
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 0;
      if (i === allProgress.length - 1) {
        currentStreak = 0;
      }
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak, currentStreak);
  
  const totalWorkouts = allProgress.filter(p => p.workout1 === 1).length + allProgress.filter(p => p.workout2 === 1).length;
  const readingDays = allProgress.filter(p => p.reading === 1).length;
  const photosTaken = allPhotos.length;
  const dietDays = allProgress.filter(p => p.diet === 1).length;
  const perfectDays = allProgress.filter(p => p.completed === 1).length;
  
  let outdoorStreak = 0;
  let maxOutdoorStreak = 0;
  for (const p of allProgress) {
    if (p.workout2 === 1) {
      outdoorStreak++;
      maxOutdoorStreak = Math.max(maxOutdoorStreak, outdoorStreak);
    } else {
      outdoorStreak = 0;
    }
  }
  
  let dietStreak = 0;
  let maxDietStreak = 0;
  for (const p of allProgress) {
    if (p.diet === 1) {
      dietStreak++;
      maxDietStreak = Math.max(maxDietStreak, dietStreak);
    } else {
      dietStreak = 0;
    }
  }
  
  const attemptCount = (challengeInfo?.attempt_number || 1);
  const resetCount = history.length;
  
  const stats: UserStats = {
    completedDays,
    totalWater,
    currentStreak,
    longestStreak,
    totalWorkouts,
    readingDays,
    photosTaken,
    dietDays,
    perfectDays,
    attemptCount,
    resetCount,
    outdoorWorkoutStreak: maxOutdoorStreak,
    dietStreak: maxDietStreak,
  };
  
  if (!isNative()) {
    mockStorage.userStats = stats;
  }
  
  return stats;
};

// Check and unlock badges based on conditions
export const checkAndUnlockBadges = async (language: string = 'en'): Promise<Badge[]> => {
  const definitions = getBadgeDefinitions(language as 'en' | 'tr');
  const allBadges = await getAllBadges();
  const stats = await calculateUserStats();
  const allProgress = await getAllProgress();
  const lifetimeStats = await getLifetimeStats();
  const newBadges: Badge[] = [];
  
  for (const def of definitions) {
    const existingBadge = allBadges.find(b => b.id === def.id);
    if (existingBadge?.unlocked_at) continue; // Already unlocked - NEVER show again
    
    let shouldUnlock = false;
    
    switch (def.conditionType) {
      case 'days_completed':
        // MILESTONE badges use LIFETIME max day reached (persistent across resets)
        if (def.category === 'milestone') {
          shouldUnlock = (lifetimeStats.maxDayReached || 0) >= def.threshold;
        } else {
          shouldUnlock = stats.completedDays >= def.threshold;
        }
        break;
        
      case 'streak':
        shouldUnlock = stats.currentStreak >= def.threshold;
        break;
        
      case 'total_water':
        shouldUnlock = stats.totalWater >= def.threshold;
        break;
        
      case 'single_day_water':
        shouldUnlock = allProgress.some(p => p.water >= def.threshold);
        break;
        
      case 'total_workouts':
        shouldUnlock = stats.totalWorkouts >= def.threshold;
        break;
        
      case 'reading_days':
        shouldUnlock = stats.readingDays >= def.threshold;
        break;
        
      case 'photos_taken':
        shouldUnlock = stats.photosTaken >= def.threshold;
        break;
        
      case 'diet_days':
        shouldUnlock = stats.dietDays >= def.threshold;
        break;
        
      case 'attempt_count':
        shouldUnlock = stats.attemptCount >= def.threshold;
        break;
        
      case 'challenge_completed':
        shouldUnlock = stats.completedDays >= 75;
        break;
        
      case 'reset_count':
        shouldUnlock = stats.resetCount >= def.threshold;
        break;
        
      case 'early_fail':
        const history = await getChallengeHistory();
        shouldUnlock = history.some(h => h.final_day <= def.threshold);
        break;
        
      case 'fail_at_day':
        const history2 = await getChallengeHistory();
        shouldUnlock = history2.some(h => h.final_day >= def.threshold);
        break;
        
      case 'fail_at_day_range':
        const history3 = await getChallengeHistory();
        shouldUnlock = history3.some(h => 
          h.final_day >= (def.thresholdMin || 0) && 
          h.final_day <= (def.thresholdMax || 999)
        );
        break;
        
      case 'consecutive_fail_days':
        let failStreak = 0;
        for (const p of allProgress) {
          if (p.completed === 0) {
            failStreak++;
            if (failStreak >= def.threshold) {
              shouldUnlock = true;
              break;
            }
          } else {
            failStreak = 0;
          }
        }
        break;
        
      case 'perfect_days':
        shouldUnlock = stats.perfectDays >= def.threshold;
        break;
        
      case 'outdoor_workout_streak':
        shouldUnlock = stats.outdoorWorkoutStreak >= def.threshold;
        break;
        
      case 'perfect_diet_streak':
        shouldUnlock = stats.dietStreak >= def.threshold;
        break;
        
      case 'double_workout_day':
        shouldUnlock = allProgress.some(p => p.workout1 === 1 && p.workout2 === 1);
        break;
        
      default:
        break;
    }
    
    if (shouldUnlock) {
      await unlockBadge(def.id);
      newBadges.push({
        id: def.id,
        title: def.title,
        description: def.description,
        category: def.category,
        icon: def.icon,
        isSecret: def.isSecret,
        unlocked_at: new Date().toISOString(),
      });
    }
  }
  
  return newBadges;
};

// Get badge progress for a specific badge
export const getBadgeProgress = async (badgeId: string, language: string = 'en'): Promise<{ current: number; target: number; percentage: number }> => {
  const definitions = getBadgeDefinitions(language as 'en' | 'tr');
  const def = definitions.find(d => d.id === badgeId);
  if (!def) return { current: 0, target: 0, percentage: 0 };
  
  const stats = await calculateUserStats();
  let current = 0;
  
  switch (def.conditionType) {
    case 'days_completed':
    case 'perfect_days':
      current = stats.completedDays;
      break;
    case 'streak':
      current = stats.currentStreak;
      break;
    case 'total_water':
      current = Math.floor(stats.totalWater);
      break;
    case 'total_workouts':
      current = stats.totalWorkouts;
      break;
    case 'reading_days':
      current = stats.readingDays;
      break;
    case 'photos_taken':
      current = stats.photosTaken;
      break;
    case 'diet_days':
      current = stats.dietDays;
      break;
    case 'attempt_count':
      current = stats.attemptCount;
      break;
    case 'reset_count':
      current = stats.resetCount;
      break;
    default:
      current = 0;
  }
  
  return {
    current,
    target: def.threshold,
    percentage: Math.min(100, Math.round((current / def.threshold) * 100)),
  };
};

// Stats functions
export const getStats = async () => {
  const userStats = await calculateUserStats();
  
  return {
    completedDays: userStats.completedDays,
    totalWater: userStats.totalWater,
    currentStreak: userStats.currentStreak,
    longestStreak: userStats.longestStreak,
    totalWorkouts: userStats.totalWorkouts,
    readingDays: userStats.readingDays,
    photosTaken: userStats.photosTaken,
    dietDays: userStats.dietDays,
    perfectDays: userStats.perfectDays,
    attemptCount: userStats.attemptCount,
    resetCount: userStats.resetCount,
  };
};

// Archive functions
export const archiveCurrentChallenge = async (): Promise<number> => {
  const allProgress = await getAllProgress();
  const allPhotos = await getAllPhotoNotes();
  const unlockedBadges = await getUnlockedBadges();
  const stats = await getStats();
  const currentInfo = await getCurrentChallengeInfo();
  
  if (allProgress.length === 0) {
    return -1;
  }
  
  const completedDays = allProgress.filter(p => p.completed === 1).length;
  const lastDay = allProgress[allProgress.length - 1];
  const isCompleted = completedDays === 75;
  
  if (!isNative()) {
    const newId = mockStorage.challengeHistory.length + 1;
    const totalWater = allProgress.reduce((sum, p) => sum + (p.water || 0), 0);
    mockStorage.challengeHistory.push({
      id: newId,
      attempt_number: currentInfo?.attempt_number || 1,
      start_date: currentInfo?.start_date || new Date().toISOString(),
      end_date: new Date().toISOString(),
      completed_days: completedDays,
      total_days: 75,
      status: isCompleted ? 'completed' : 'abandoned',
      final_day: lastDay?.day || 0,
      created_at: new Date().toISOString(),
      total_water: totalWater,
      avg_completion_rate: (completedDays / allProgress.length) * 100,
      badges_earned: unlockedBadges.length,
      longest_streak: stats.currentStreak,
      photos_taken: allPhotos.length,
    });
    
    for (const photo of allPhotos) {
      mockStorage.photosArchive.push({
        id: mockStorage.photosArchive.length + 1,
        challenge_id: newId,
        day: photo.day,
        photo_path: photo.photo_path,
        note: photo.note,
        created_at: photo.created_at,
      });
    }
    
    return newId;
  }
  
  const db = await getDB();
  const result = await db.run(
    'INSERT INTO challenge_history (attempt_number, start_date, end_date, completed_days, status, final_day) VALUES (?, ?, ?, ?, ?, ?)',
    [currentInfo?.attempt_number || 1, currentInfo?.start_date || new Date().toISOString(), new Date().toISOString(), completedDays, isCompleted ? 'completed' : 'abandoned', lastDay?.day || 0]
  );
  
  const challengeId = result.changes?.lastId;
  
  if (challengeId) {
    const totalWater = allProgress.reduce((sum, p) => sum + (p.water || 0), 0);
    await db.run(
      'INSERT INTO attempt_stats (challenge_id, total_water, avg_completion_rate, badges_earned, longest_streak, photos_taken, workouts_completed) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [challengeId, totalWater, (completedDays / allProgress.length) * 100, unlockedBadges.length, stats.currentStreak, allPhotos.length, 0]
    );
    
    for (const photo of allPhotos) {
      await db.run(
        'INSERT INTO photos_archive (challenge_id, day, photo_path, note, created_at) VALUES (?, ?, ?, ?, ?)',
        [challengeId, photo.day, photo.photo_path, photo.note, photo.created_at]
      );
    }
  }
  
  return challengeId || -1;
};

export const resetWithArchive = async (): Promise<void> => {
  await archiveCurrentChallenge();
  
  const currentInfo = await getCurrentChallengeInfo();
  const newAttemptNumber = (currentInfo?.attempt_number || 1) + 1;
  const today = new Date().toISOString().split('T')[0];
  
  if (!isNative()) {
    mockStorage.progress = [];
    mockStorage.photoNotes = [];
    // NOTE: We DON'T reset milestone badges - they are lifetime achievements
    mockStorage.currentChallenge = {
      id: 1,
      attempt_number: newAttemptNumber,
      start_date: today,
    };
    mockStorage.userStats.attemptCount = newAttemptNumber;
    mockStorage.userStats.resetCount++;
    return;
  }
  
  const db = await getDB();
  await db.run('DELETE FROM progress');
  await db.run('DELETE FROM photo_notes');
  // Only reset non-milestone badges - milestone badges are lifetime achievements
  await db.run("UPDATE badges SET unlocked_at = NULL WHERE category != 'milestone'");
  await db.run(
    'UPDATE current_challenge SET attempt_number = ?, start_date = ?, last_reset_date = ? WHERE id = 1',
    [newAttemptNumber, today, today]
  );
};

export const getChallengeHistory = async (): Promise<ChallengeHistory[]> => {
  if (!isNative()) {
    return [...mockStorage.challengeHistory].sort((a, b) => b.id - a.id);
  }
  const db = await getDB();
  const result = await db.query(`
    SELECT ch.*, ast.total_water, ast.avg_completion_rate, ast.badges_earned, ast.longest_streak, ast.photos_taken
    FROM challenge_history ch
    LEFT JOIN attempt_stats ast ON ch.id = ast.challenge_id
    ORDER BY ch.created_at DESC
  `);
  return result.values || [];
};

export const getChallengeDetails = async (challengeId: number) => {
  if (!isNative()) {
    const history = mockStorage.challengeHistory.find(c => c.id === challengeId);
    const photos = mockStorage.photosArchive.filter(p => p.challenge_id === challengeId);
    return { history, stats: null, photos };
  }
  
  const db = await getDB();
  const history = await db.query('SELECT * FROM challenge_history WHERE id = ?', [challengeId]);
  const stats = await db.query('SELECT * FROM attempt_stats WHERE challenge_id = ?', [challengeId]);
  const photos = await db.query('SELECT * FROM photos_archive WHERE challenge_id = ? ORDER BY day', [challengeId]);
  
  return {
    history: history.values?.[0],
    stats: stats.values?.[0],
    photos: photos.values || [],
  };
};

export const closeDatabase = async (): Promise<void> => {
  if (db && isNative()) {
    await db.close();
    await sqlite.closeConnection('75hard', false);
    db = null;
  }
};

// ============================================
// DEBUG TOOLS - For testing purposes
// ============================================

// Add 1 day with random completion
export const debugAddDay = async (): Promise<void> => {
  const allProgress = await getAllProgress();
  const nextDay = allProgress.length + 1;
  if (nextDay > 75) return;
  
  const date = new Date();
  date.setDate(date.getDate() + allProgress.length);
  
  const newDay: DayProgress = {
    day: nextDay,
    date: date.toISOString().split('T')[0],
    workout1: Math.random() > 0.3 ? 1 : 0,
    workout2: Math.random() > 0.4 ? 1 : 0,
    diet: Math.random() > 0.2 ? 1 : 0,
    water: Math.floor(Math.random() * 5 * 10) / 10,
    reading: Math.random() > 0.3 ? 1 : 0,
    photo: Math.random() > 0.5 ? 1 : 0,
    completed: 0,
  };
  
  const isCompleted = newDay.workout1 && newDay.workout2 && newDay.diet && 
                      newDay.water >= 3.78 && newDay.reading && newDay.photo;
  newDay.completed = isCompleted ? 1 : 0;
  
  if (!isNative()) {
    mockStorage.progress.push(newDay);
  } else {
    const db = await getDB();
    await db.run(
      'INSERT INTO progress (day, date, workout1, workout2, diet, water, reading, photo, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [newDay.day, newDay.date, newDay.workout1, newDay.workout2, newDay.diet, newDay.water, newDay.reading, newDay.photo, newDay.completed]
    );
  }
};

// Complete 3 weeks (21 days) instantly
export const debugCompleteThreeWeeks = async (): Promise<void> => {
  const allProgress = await getAllProgress();
  const startDay = allProgress.length + 1;
  
  for (let i = 0; i < 21; i++) {
    const day = startDay + i;
    if (day > 75) break;
    
    const date = new Date();
    date.setDate(date.getDate() - (21 - i));
    
    const completedDay: DayProgress = {
      day,
      date: date.toISOString().split('T')[0],
      workout1: 1,
      workout2: 1,
      diet: 1,
      water: 3.8 + Math.random() * 0.5,
      reading: 1,
      photo: 1,
      completed: 1,
    };
    
    if (!isNative()) {
      const existing = mockStorage.progress.find(p => p.day === day);
      if (existing) {
        Object.assign(existing, completedDay);
      } else {
        mockStorage.progress.push(completedDay);
      }
    } else {
      const db = await getDB();
      await db.run(
        'INSERT OR REPLACE INTO progress (day, date, workout1, workout2, diet, water, reading, photo, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [completedDay.day, completedDay.date, completedDay.workout1, completedDay.workout2, completedDay.diet, completedDay.water, completedDay.reading, completedDay.photo, completedDay.completed]
      );
    }
  }
};

// Complete all tasks for today
export const debugCompleteToday = async (): Promise<void> => {
  const today = await getOrCreateTodayProgress();
  const completed: DayProgress = {
    ...today,
    workout1: 1,
    workout2: 1,
    diet: 1,
    water: 3.8,
    reading: 1,
    photo: 1,
    completed: 1,
  };
  await updateProgress(completed);
};

// Complete entire 75 days (cheat mode)
export const debugCompleteAll = async (): Promise<void> => {
  for (let day = 1; day <= 75; day++) {
    const date = new Date();
    date.setDate(date.getDate() - (75 - day));
    
    const completedDay: DayProgress = {
      day,
      date: date.toISOString().split('T')[0],
      workout1: 1,
      workout2: 1,
      diet: 1,
      water: 3.8 + Math.random() * 0.5,
      reading: 1,
      photo: 1,
      completed: 1,
    };
    
    if (!isNative()) {
      const existing = mockStorage.progress.find(p => p.day === day);
      if (existing) {
        Object.assign(existing, completedDay);
      } else {
        mockStorage.progress.push(completedDay);
      }
    } else {
      const db = await getDB();
      await db.run(
        'INSERT OR REPLACE INTO progress (day, date, workout1, workout2, diet, water, reading, photo, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [completedDay.day, completedDay.date, completedDay.workout1, completedDay.workout2, completedDay.diet, completedDay.water, completedDay.reading, completedDay.photo, completedDay.completed]
      );
    }
  }
  
  // Unlock all badges
  const badges = await getAllBadges();
  for (const badge of badges) {
    await unlockBadge(badge.id);
  }
};

// Generate random history (mixed completion)
export const debugGenerateRandomHistory = async (days: number = 30): Promise<void> => {
  for (let i = 1; i <= days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (days - i));
    
    const randomDay: DayProgress = {
      day: i,
      date: date.toISOString().split('T')[0],
      workout1: Math.random() > 0.4 ? 1 : 0,
      workout2: Math.random() > 0.5 ? 1 : 0,
      diet: Math.random() > 0.3 ? 1 : 0,
      water: Math.floor(Math.random() * 5 * 10) / 10,
      reading: Math.random() > 0.4 ? 1 : 0,
      photo: Math.random() > 0.6 ? 1 : 0,
      completed: 0,
    };
    
    if (Math.random() > 0.6) {
      randomDay.workout1 = 1;
      randomDay.workout2 = 1;
      randomDay.diet = 1;
      randomDay.water = 3.8;
      randomDay.reading = 1;
      randomDay.photo = 1;
      randomDay.completed = 1;
    }
    
    if (!isNative()) {
      const existing = mockStorage.progress.find(p => p.day === i);
      if (existing) {
        Object.assign(existing, randomDay);
      } else {
        mockStorage.progress.push(randomDay);
      }
    } else {
      const db = await getDB();
      await db.run(
        'INSERT OR REPLACE INTO progress (day, date, workout1, workout2, diet, water, reading, photo, completed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [randomDay.day, randomDay.date, randomDay.workout1, randomDay.workout2, randomDay.diet, randomDay.water, randomDay.reading, randomDay.photo, randomDay.completed]
      );
    }
  }
};

// Debug: Unlock a specific badge
export const debugUnlockBadge = async (badgeId: string): Promise<void> => {
  await unlockBadge(badgeId);
};

// Debug: Get user stats
export const debugGetUserStats = async (): Promise<UserStats> => {
  return await calculateUserStats();
};
