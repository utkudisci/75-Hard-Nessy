/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DayProgress {
  day: number;
  date: string;
  workout1: number;
  workout2: number;
  diet: number;
  water: number;
  reading: number;
  photo: number;
  completed: number;
}

export type TaskKey = keyof Omit<DayProgress, 'day' | 'date' | 'completed'>;

export interface Task {
  id: TaskKey;
  label: string;
  description: string;
  icon: string;
}

export interface PhotoNote {
  day: number;
  photo_path: string;
  note: string;
  created_at: string;
}

// Badge Types
export type BadgeCategory = 'milestone' | 'streak' | 'task' | 'challenge' | 'failure' | 'special' | 'secret';

export type BadgeConditionType = 
  | 'days_completed'      // Number of days completed
  | 'streak'              // Consecutive days completed
  | 'total_water'         // Total water consumed (liters)
  | 'single_day_water'    // Water in a single day
  | 'total_workouts'      // Total workouts completed
  | 'reading_days'        // Days with reading completed
  | 'photos_taken'        // Total progress photos
  | 'diet_days'           // Days with diet completed
  | 'attempt_count'       // Number of challenge attempts
  | 'challenge_completed' // Challenge completion
  | 'reset_count'         // Number of resets
  | 'early_fail'          // Failed within first X days
  | 'fail_at_day'         // Failed at specific day
  | 'fail_at_day_range'   // Failed within day range
  | 'consecutive_fail_days' // Missed X days in a row
  | 'perfect_days'        // Days with all tasks completed
  | 'late_completion'     // Completed after midnight
  | 'early_start'         // Started before 6 AM
  | 'weekend_complete'    // Completed full weekend
  | 'double_workout_day'  // Both workouts in one day
  | 'outdoor_workout_streak' // Consecutive outdoor workouts
  | 'perfect_diet_streak' // Consecutive diet days
  | 'all_tasks_before_noon' // All tasks before 12 PM
  | 'comeback_after_fail' // 7 days after reset
  | 'save_streak_last_minute' // Completed just before midnight
  | 'complete_after_multiple_fails'; // Complete after X attempts

export interface BadgeDefinition {
  id: string;
  category: BadgeCategory;
  conditionType: BadgeConditionType;
  threshold: number;
  thresholdMin?: number;  // For range conditions
  thresholdMax?: number;  // For range conditions
  title: string;
  description: string;
  icon: string;
  isSecret?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  category: BadgeCategory;
  icon: string;
  unlocked_at?: string;
  isSecret?: boolean;
}

export interface BadgeProgress {
  badgeId: string;
  progress: number;
  target: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface ChallengeHistory {
  id: number;
  attempt_number: number;
  start_date: string;
  end_date?: string;
  completed_days: number;
  total_days: number;
  status: 'completed' | 'abandoned';
  final_day: number;
  created_at: string;
  // Joined fields from attempt_stats
  total_water?: number;
  avg_completion_rate?: number;
  badges_earned?: number;
  longest_streak?: number;
  photos_taken?: number;
}

export interface AttemptStats {
  id: number;
  challenge_id: number;
  total_water: number;
  avg_completion_rate: number;
  badges_earned: number;
  longest_streak: number;
  photos_taken: number;
  workouts_completed: number;
  pages_read: number;
}

export interface ArchivedPhoto {
  id: number;
  challenge_id: number;
  day: number;
  photo_path: string;
  note: string;
  created_at: string;
}

export interface NotificationSchedule {
  id: number;
  title: string;
  body: string;
  hour: number;
  minute: number;
  repeats: boolean;
}

export interface NotificationSettings {
  enabled: boolean;
  workout1Enabled: boolean;
  workout1Time: string;
  workout2Enabled: boolean;
  workout2Time: string;
  waterEnabled: boolean;
  waterReminderInterval: number;
  readingEnabled: boolean;
  readingTime: string;
  lastCallEnabled: boolean;
  lastCallTime: string;
}

export type Language = 'en' | 'tr';

export interface AppSettings {
  notifications: NotificationSettings;
  theme: 'dark' | 'light' | 'auto';
  soundEnabled: boolean;
  hapticEnabled: boolean;
  language: Language;
}

// Stats for badge calculations
export interface UserStats {
  completedDays: number;
  totalWater: number;
  currentStreak: number;
  longestStreak: number;
  totalWorkouts: number;
  readingDays: number;
  photosTaken: number;
  dietDays: number;
  perfectDays: number;
  attemptCount: number;
  resetCount: number;
  outdoorWorkoutStreak: number;
  dietStreak: number;
}
