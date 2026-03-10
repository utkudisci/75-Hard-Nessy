/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Task, Language, BadgeDefinition, BadgeCategory, BadgeConditionType } from "./types";

// Task IDs for reference
export const TASK_IDS = {
  workout1: "workout1",
  workout2: "workout2",
  diet: "diet",
  water: "water",
  reading: "reading",
  photo: "photo",
} as const;

// Get tasks with translations
export const getTasks = (language: Language = 'en'): Task[] => {
  const isTR = language === 'tr';
  
  return [
    {
      id: "workout1",
      label: isTR ? "Antrenman 1" : "Workout 1",
      description: isTR ? "45 dakika (Kapalı veya Açık)" : "45 minutes (Indoor or Outdoor)",
      icon: "Dumbbell",
    },
    {
      id: "workout2",
      label: isTR ? "Antrenman 2" : "Workout 2",
      description: isTR ? "45 dakika (Açık Havada Olmalı)" : "45 minutes (Must be Outdoor)",
      icon: "Trees",
    },
    {
      id: "diet",
      label: isTR ? "Diyet" : "Follow Diet",
      description: isTR ? "Hile yok" : "No cheat meals",
      icon: "Utensils",
    },
    {
      id: "water",
      label: isTR ? "Su Tüketimi" : "Water Intake",
      description: isTR ? "Hedef: 3.78 Litre (1 Galon)" : "Goal: 3.78 Liters (1 Gallon)",
      icon: "Droplets",
    },
    {
      id: "reading",
      label: isTR ? "10 Sayfa Oku" : "Read 10 Pages",
      description: isTR ? "Kurgu Dışı / Kişisel Gelişim" : "Non-fiction / Self-growth",
      icon: "BookOpen",
    },
    {
      id: "photo",
      label: isTR ? "İlerleme Fotoğrafı" : "Progress Photo",
      description: isTR ? "Günlük görsel kontrol" : "Daily visual check",
      icon: "Camera",
    },
  ];
};

// Default tasks (English) for backward compatibility
export const TASKS: Task[] = getTasks('en');

// Badge Category Colors
export const BADGE_CATEGORY_COLORS: Record<BadgeCategory, { bg: string; border: string; text: string; icon: string }> = {
  milestone: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', icon: 'text-emerald-500' },
  streak: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', icon: 'text-orange-500' },
  task: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', icon: 'text-blue-500' },
  challenge: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', icon: 'text-purple-500' },
  failure: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', icon: 'text-red-500' },
  special: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: 'text-amber-500' },
  secret: { bg: 'bg-pink-500/10', border: 'border-pink-500/30', text: 'text-pink-400', icon: 'text-pink-500' },
};

// ============================================
// 50+ BADGE DEFINITIONS
// ============================================

export const getBadgeDefinitions = (language: Language = 'en'): BadgeDefinition[] => {
  const isTR = language === 'tr';

  const badges: BadgeDefinition[] = [
    // ========================================
    // MILESTONE BADGES - Day Based (11 badges)
    // ========================================
    {
      id: 'day_1',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 1,
      title: isTR ? 'İlk Adım' : 'First Step',
      description: isTR ? 'İlk günü tamamla' : 'Complete your first day',
      icon: 'Footprints',
    },
    {
      id: 'day_3',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 3,
      title: isTR ? 'Başlangıç' : 'Starter',
      description: isTR ? '3 günü tamamla' : 'Complete 3 days',
      icon: 'Zap',
    },
    {
      id: 'day_5',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 5,
      title: isTR ? 'İlerleyen' : 'Progress',
      description: isTR ? '5 günü tamamla' : 'Complete 5 days',
      icon: 'TrendingUp',
    },
    {
      id: 'day_7',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 7,
      title: isTR ? 'Bir Hafta' : 'One Week',
      description: isTR ? 'İlk haftayı tamamla' : 'Complete your first week',
      icon: 'Calendar',
    },
    {
      id: 'day_10',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 10,
      title: isTR ? 'Kararlı' : 'Committed',
      description: isTR ? '10 günü tamamla' : 'Complete 10 days',
      icon: 'Target',
    },
    {
      id: 'day_14',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 14,
      title: isTR ? 'İki Hafta' : 'Two Weeks',
      description: isTR ? 'İki haftayı tamamla' : 'Complete two weeks',
      icon: 'CalendarDays',
    },
    {
      id: 'day_21',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 21,
      title: isTR ? 'Alışkanlık' : 'Habit Formed',
      description: isTR ? '21 günü tamamla - Alışkanlık oluştu!' : 'Complete 21 days - Habit formed!',
      icon: 'Repeat',
    },
    {
      id: 'day_30',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 30,
      title: isTR ? 'Dayanıklı' : 'Resilient',
      description: isTR ? '30 günü tamamla - Bir ay!' : 'Complete 30 days - One month!',
      icon: 'Shield',
    },
    {
      id: 'day_45',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 45,
      title: isTR ? 'Savaşçı' : 'Warrior',
      description: isTR ? '45 günü tamamla - Yolun yarısı!' : 'Complete 45 days - Halfway there!',
      icon: 'Swords',
    },
    {
      id: 'day_60',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 60,
      title: isTR ? 'Efsane' : 'Legend',
      description: isTR ? '60 günü tamamla' : 'Complete 60 days',
      icon: 'Crown',
    },
    {
      id: 'day_75',
      category: 'milestone',
      conditionType: 'days_completed',
      threshold: 75,
      title: isTR ? '75 HARD Şampiyonu' : '75 HARD Champion',
      description: isTR ? 'Tüm mücadeleyi tamamla! Sen bir efsanesin!' : 'Complete the entire challenge! You are a legend!',
      icon: 'Trophy',
    },

    // ========================================
    // STREAK BADGES - Consecutive Days (8 badges)
    // ========================================
    {
      id: 'streak_3',
      category: 'streak',
      conditionType: 'streak',
      threshold: 3,
      title: isTR ? 'Ateş Başladı' : 'Fire Started',
      description: isTR ? '3 gün üst üste tamamla' : 'Complete 3 days in a row',
      icon: 'Flame',
    },
    {
      id: 'streak_7',
      category: 'streak',
      conditionType: 'streak',
      threshold: 7,
      title: isTR ? 'Haftalık Seri' : 'Weekly Streak',
      description: isTR ? '7 gün üst üste tamamla' : 'Complete 7 days in a row',
      icon: 'Flame',
    },
    {
      id: 'streak_14',
      category: 'streak',
      conditionType: 'streak',
      threshold: 14,
      title: isTR ? 'İki Haftalık Seri' : 'Two Week Streak',
      description: isTR ? '14 gün üst üste tamamla' : 'Complete 14 days in a row',
      icon: 'Flame',
    },
    {
      id: 'streak_21',
      category: 'streak',
      conditionType: 'streak',
      threshold: 21,
      title: isTR ? 'İstikrar' : 'Consistency',
      description: isTR ? '21 gün üst üste tamamla' : 'Complete 21 days in a row',
      icon: 'Flame',
    },
    {
      id: 'streak_30',
      category: 'streak',
      conditionType: 'streak',
      threshold: 30,
      title: isTR ? 'Aylık Seri' : 'Monthly Streak',
      description: isTR ? '30 gün üst üste tamamla' : 'Complete 30 days in a row',
      icon: 'Sun',
    },
    {
      id: 'streak_45',
      category: 'streak',
      conditionType: 'streak',
      threshold: 45,
      title: isTR ? 'Yarı Yolda Seri' : 'Halfway Streak',
      description: isTR ? '45 gün üst üste tamamla' : 'Complete 45 days in a row',
      icon: 'SunDim',
    },
    {
      id: 'streak_60',
      category: 'streak',
      conditionType: 'streak',
      threshold: 60,
      title: isTR ? 'Uzun Seri' : 'Long Streak',
      description: isTR ? '60 gün üst üste tamamla' : 'Complete 60 days in a row',
      icon: 'SunMedium',
    },
    {
      id: 'streak_75',
      category: 'streak',
      conditionType: 'streak',
      threshold: 75,
      title: isTR ? 'Mükemmel Seri' : 'Perfect Streak',
      description: isTR ? '75 gün üst üste tamamla - Pes etmeden!' : 'Complete all 75 days in a row without failing',
      icon: 'Sun',
    },

    // ========================================
    // TASK MASTER BADGES - Task Based (14 badges)
    // ========================================
    // Water Badges
    {
      id: 'water_50',
      category: 'task',
      conditionType: 'total_water',
      threshold: 50,
      title: isTR ? 'Su Tüketicisi' : 'Water Consumer',
      description: isTR ? 'Toplam 50 litre su iç' : 'Drink 50 liters of water total',
      icon: 'Droplets',
    },
    {
      id: 'water_100',
      category: 'task',
      conditionType: 'total_water',
      threshold: 100,
      title: isTR ? 'Su Uzmanı' : 'Water Expert',
      description: isTR ? 'Toplam 100 litre su iç' : 'Drink 100 liters of water total',
      icon: 'Droplets',
    },
    {
      id: 'water_200',
      category: 'task',
      conditionType: 'total_water',
      threshold: 200,
      title: isTR ? 'Su Canavarı' : 'Water Monster',
      description: isTR ? 'Toplam 200 litre su iç' : 'Drink 200 liters of water total',
      icon: 'Waves',
    },
    {
      id: 'water_day_4l',
      category: 'task',
      conditionType: 'single_day_water',
      threshold: 4,
      title: isTR ? 'Su Şampiyonu' : 'Water Champion',
      description: isTR ? 'Tek günde 4+ litre su iç' : 'Drink 4+ liters in a single day',
      icon: 'GlassWater',
    },
    // Workout Badges
    {
      id: 'workout_50',
      category: 'task',
      conditionType: 'total_workouts',
      threshold: 50,
      title: isTR ? 'Egzersiz Tutkunu' : 'Workout Enthusiast',
      description: isTR ? '50 egzersiz tamamla' : 'Complete 50 workouts',
      icon: 'Dumbbell',
    },
    {
      id: 'workout_100',
      category: 'task',
      conditionType: 'total_workouts',
      threshold: 100,
      title: isTR ? 'Egzersiz Ustası' : 'Workout Master',
      description: isTR ? '100 egzersiz tamamla' : 'Complete 100 workouts',
      icon: 'Dumbbell',
    },
    {
      id: 'workout_150',
      category: 'task',
      conditionType: 'total_workouts',
      threshold: 150,
      title: isTR ? 'Egzersiz Makinesi' : 'Workout Machine',
      description: isTR ? '150 egzersiz tamamla' : 'Complete 150 workouts',
      icon: 'Weight',
    },
    // Reading Badges
    {
      id: 'reading_7',
      category: 'task',
      conditionType: 'reading_days',
      threshold: 7,
      title: isTR ? 'Okuyucu' : 'Reader',
      description: isTR ? '7 gün kitap oku' : 'Read for 7 days',
      icon: 'BookOpen',
    },
    {
      id: 'reading_30',
      category: 'task',
      conditionType: 'reading_days',
      threshold: 30,
      title: isTR ? 'Kitap Kurdu' : 'Bookworm',
      description: isTR ? '30 gün kitap oku' : 'Read for 30 days',
      icon: 'BookMarked',
    },
    {
      id: 'reading_75',
      category: 'task',
      conditionType: 'reading_days',
      threshold: 75,
      title: isTR ? 'Bilge' : 'Scholar',
      description: isTR ? 'Tüm 75 gün kitap oku' : 'Read all 75 days',
      icon: 'GraduationCap',
    },
    // Photo Badges
    {
      id: 'photo_7',
      category: 'task',
      conditionType: 'photos_taken',
      threshold: 7,
      title: isTR ? 'Fotoğrafçı' : 'Photographer',
      description: isTR ? '7 ilerleme fotoğrafı çek' : 'Take 7 progress photos',
      icon: 'Camera',
    },
    {
      id: 'photo_30',
      category: 'task',
      conditionType: 'photos_taken',
      threshold: 30,
      title: isTR ? 'Görsel Belgeci' : 'Visual Documenter',
      description: isTR ? '30 ilerleme fotoğrafı çek' : 'Take 30 progress photos',
      icon: 'Camera',
    },
    {
      id: 'photo_75',
      category: 'task',
      conditionType: 'photos_taken',
      threshold: 75,
      title: isTR ? 'Dönüşüm Uzmanı' : 'Transformation Expert',
      description: isTR ? 'Tüm 75 gün fotoğraf çek' : 'Take all 75 progress photos',
      icon: 'ScanFace',
    },
    // Diet Badges
    {
      id: 'diet_30',
      category: 'task',
      conditionType: 'diet_days',
      threshold: 30,
      title: isTR ? 'Diyet Disiplini' : 'Diet Discipline',
      description: isTR ? '30 gün diyetine sadık kal' : 'Stick to your diet for 30 days',
      icon: 'Apple',
    },

    // ========================================
    // CHALLENGE BADGES (5 badges)
    // ========================================
    {
      id: 'challenge_first',
      category: 'challenge',
      conditionType: 'attempt_count',
      threshold: 1,
      title: isTR ? 'İlk Deneme' : 'First Attempt',
      description: isTR ? 'İlk 75 Hard mücadelene başla' : 'Start your first 75 Hard challenge',
      icon: 'Flag',
    },
    {
      id: 'challenge_complete',
      category: 'challenge',
      conditionType: 'challenge_completed',
      threshold: 1,
      title: isTR ? 'Mücadele Tamamlandı' : 'Challenge Complete',
      description: isTR ? 'İlk 75 Hard mücadeleni tamamla' : 'Complete your first 75 Hard challenge',
      icon: 'Medal',
    },
    {
      id: 'challenge_second',
      category: 'challenge',
      conditionType: 'attempt_count',
      threshold: 2,
      title: isTR ? 'Tekrar Dene' : 'Try Again',
      description: isTR ? 'İkinci denemeni başlat' : 'Start your second attempt',
      icon: 'RefreshCw',
    },
    {
      id: 'challenge_third',
      category: 'challenge',
      conditionType: 'attempt_count',
      threshold: 3,
      title: isTR ? 'Israrcı Ol' : 'Persistent',
      description: isTR ? 'Üçüncü denemeni başlat - Pes etme!' : 'Start your third attempt - Never give up!',
      icon: 'BatteryCharging',
    },
    {
      id: 'challenge_veteran',
      category: 'challenge',
      conditionType: 'attempt_count',
      threshold: 5,
      title: isTR ? '75 Hard Veteran' : '75 Hard Veteran',
      description: isTR ? '5 deneme yap - Gerçek bir savaşçısın!' : 'Make 5 attempts - You are a true warrior!',
      icon: 'Award',
    },

    // ========================================
    // FAILURE/SILVER LINING BADGES (6 badges)
    // ========================================
    {
      id: 'fail_first',
      category: 'failure',
      conditionType: 'reset_count',
      threshold: 1,
      title: isTR ? 'Yeniden Başla' : 'Start Over',
      description: isTR ? 'İlk resetini yap - Her son yeni bir başlangıçtır' : 'Make your first reset - Every end is a new beginning',
      icon: 'RotateCcw',
    },
    {
      id: 'fail_early_3',
      category: 'failure',
      conditionType: 'early_fail',
      threshold: 3,
      title: isTR ? 'Erken Pes Etme' : 'Early Quitter',
      description: isTR ? 'İlk 3 gün içinde resetle' : 'Reset within the first 3 days',
      icon: 'AlertCircle',
    },
    {
      id: 'fail_week1',
      category: 'failure',
      conditionType: 'fail_at_day',
      threshold: 7,
      title: isTR ? 'Zor Başlangıç' : 'Tough Start',
      description: isTR ? 'İlk haftada resetle' : 'Reset during the first week',
      icon: 'CloudRain',
    },
    {
      id: 'fail_halfway',
      category: 'failure',
      conditionType: 'fail_at_day_range',
      threshold: 0,
      thresholdMin: 30,
      thresholdMax: 45,
      title: isTR ? 'Yarıda Kaldı' : 'Halfway Gone',
      description: isTR ? '30-45 gün arasında resetle - Çok yaklaşmıştın!' : 'Reset between days 30-45 - You were so close!',
      icon: 'CloudLightning',
    },
    {
      id: 'fail_late',
      category: 'failure',
      conditionType: 'fail_at_day',
      threshold: 60,
      title: isTR ? 'Son Günlere Kala' : 'So Close',
      description: isTR ? '60+ günde resetle - Ağlayabilirsin!' : 'Reset after day 60 - You can cry!',
      icon: 'CloudRainWind',
    },
    {
      id: 'fail_3_strikes',
      category: 'failure',
      conditionType: 'consecutive_fail_days',
      threshold: 3,
      title: isTR ? 'Üç Gün Kayıp' : 'Three Day Slip',
      description: isTR ? 'Üst üste 3 günü kaçır' : 'Miss 3 days in a row',
      icon: 'MinusCircle',
    },

    // ========================================
    // SPECIAL BADGES (8 badges)
    // ========================================
    {
      id: 'special_perfect_day',
      category: 'special',
      conditionType: 'perfect_days',
      threshold: 1,
      title: isTR ? 'Mükemmel Gün' : 'Perfect Day',
      description: isTR ? 'Tüm görevleri tek günde tamamla' : 'Complete all tasks in a single day',
      icon: 'Star',
    },
    {
      id: 'special_perfect_week',
      category: 'special',
      conditionType: 'perfect_days',
      threshold: 7,
      title: isTR ? 'Mükemmel Hafta' : 'Perfect Week',
      description: isTR ? '7 mükemmel gün tamamla' : 'Complete 7 perfect days',
      icon: 'Sparkles',
    },
    {
      id: 'special_night_owl',
      category: 'special',
      conditionType: 'late_completion',
      threshold: 1,
      title: isTR ? 'Gece Kuşu' : 'Night Owl',
      description: isTR ? 'Gece yarısından sonra görev tamamla' : 'Complete tasks after midnight',
      icon: 'Moon',
    },
    {
      id: 'special_early_bird',
      category: 'special',
      conditionType: 'early_start',
      threshold: 1,
      title: isTR ? 'Erken Kuş' : 'Early Bird',
      description: isTR ? 'Sabah 6\'dan önce ilk görevini tamamla' : 'Complete first task before 6 AM',
      icon: 'Sunrise',
    },
    {
      id: 'special_weekend_warrior',
      category: 'special',
      conditionType: 'weekend_complete',
      threshold: 1,
      title: isTR ? 'Hafta Sonu Savaşçısı' : 'Weekend Warrior',
      description: isTR ? 'Bir hafta sonunu tamamla (Cumartesi + Pazar)' : 'Complete a full weekend (Saturday + Sunday)',
      icon: 'Mountain',
    },
    {
      id: 'special_double_workout',
      category: 'special',
      conditionType: 'double_workout_day',
      threshold: 1,
      title: isTR ? 'Çifte Egzersiz' : 'Double Workout',
      description: isTR ? 'Bir günde her iki egzersizi de yap' : 'Do both workouts in one day',
      icon: 'Activity',
    },
    {
      id: 'special_outdoor_lover',
      category: 'special',
      conditionType: 'outdoor_workout_streak',
      threshold: 7,
      title: isTR ? 'Açık Hava Aşığı' : 'Outdoor Lover',
      description: isTR ? '7 gün üst üste açık hava egzersizi yap' : 'Do outdoor workout 7 days in a row',
      icon: 'TreePine',
    },
    {
      id: 'special_diet_perfect',
      category: 'special',
      conditionType: 'perfect_diet_streak',
      threshold: 14,
      title: isTR ? 'Diyet Kahramanı' : 'Diet Hero',
      description: isTR ? '14 gün üst üste kusursuz diyet' : '14 days of perfect diet streak',
      icon: 'Salad',
    },

    // ========================================
    // SECRET BADGES - Hidden achievements (5 badges)
    // ========================================
    {
      id: 'secret_all_in',
      category: 'secret',
      conditionType: 'all_tasks_before_noon',
      threshold: 1,
      title: isTR ? '???: Tam Gaz' : '???: All In',
      description: isTR ? 'Tüm görevleri öğleden önce tamamla' : 'Complete all tasks before noon',
      icon: 'HelpCircle',
      isSecret: true,
    },
    {
      id: 'secret_comeback',
      category: 'secret',
      conditionType: 'comeback_after_fail',
      threshold: 1,
      title: isTR ? '???: Geri Dönüş' : '???: Comeback',
      description: isTR ? 'Resetledikten sonra 7 gün üst üste tamamla' : 'Complete 7 days in a row after a reset',
      icon: 'HelpCircle',
      isSecret: true,
    },
    {
      id: 'secret_water_monster',
      category: 'secret',
      conditionType: 'single_day_water',
      threshold: 5,
      title: isTR ? '???: Su Canavarı' : '???: Water Beast',
      description: isTR ? 'Bir günde 5+ litre su iç' : 'Drink 5+ liters in a single day',
      icon: 'HelpCircle',
      isSecret: true,
    },
    {
      id: 'secret_streak_saver',
      category: 'secret',
      conditionType: 'save_streak_last_minute',
      threshold: 1,
      title: isTR ? '???: Son Anda' : '???: Last Minute',
      description: isTR ? '23:59\'dan önce tüm görevleri tamamla' : 'Complete all tasks before 23:59',
      icon: 'HelpCircle',
      isSecret: true,
    },
    {
      id: 'secret_phoenix',
      category: 'secret',
      conditionType: 'complete_after_multiple_fails',
      threshold: 3,
      title: isTR ? '???: Anka Kuşu' : '???: Phoenix',
      description: isTR ? '3+ denemeden sonra 75 Hard tamamla' : 'Complete 75 Hard after 3+ attempts',
      icon: 'HelpCircle',
      isSecret: true,
    },
  ];

  return badges;
};

// Total badge count: 57 badges
export const TOTAL_BADGE_COUNT = 57;
