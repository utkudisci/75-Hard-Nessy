/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LocalNotifications } from '@capacitor/local-notifications';
import { DayProgress, NotificationSettings } from './types';

export const initNotifications = async () => {
  const { display } = await LocalNotifications.checkPermissions();
  if (display !== 'granted') {
    await LocalNotifications.requestPermissions();
  }
};

export const scheduleReminderNotifications = async (settings?: NotificationSettings) => {
  // Clear existing notifications
  await LocalNotifications.cancel({ notifications: [] });
  
  if (!settings?.enabled) return;
  
  const notifications = [];
  let idCounter = 1;
  
  // Workout 1 reminder
  if (settings.workout1Enabled) {
    const [workout1Hour, workout1Min] = (settings.workout1Time || '07:00').split(':').map(Number);
    notifications.push({
      id: idCounter++,
      title: '💪 Workout Time!',
      body: 'Start your day with the first 45-minute workout.',
      schedule: { on: { hour: workout1Hour, minute: workout1Min }, allowWhileIdle: true },
    });
  }
  
  // Water reminders based on interval
  if (settings.waterEnabled) {
    const interval = settings.waterReminderInterval || 2;
    for (let hour = 9; hour < 21; hour += interval) {
      notifications.push({
        id: 100 + hour,
        title: '💧 Hydration Check',
        body: 'Keep drinking water! Goal: 3.78L today.',
        schedule: { on: { hour, minute: 0 }, allowWhileIdle: true },
      });
    }
  }
  
  // Workout 2 reminder
  if (settings.workout2Enabled) {
    const [workout2Hour, workout2Min] = (settings.workout2Time || '17:00').split(':').map(Number);
    notifications.push({
      id: idCounter++,
      title: '🏃‍♂️ Second Workout',
      body: 'Time for your outdoor workout!',
      schedule: { on: { hour: workout2Hour, minute: workout2Min }, allowWhileIdle: true },
    });
  }
  
  // Reading reminder
  if (settings.readingEnabled) {
    const [readingHour, readingMin] = (settings.readingTime || '20:00').split(':').map(Number);
    notifications.push({
      id: idCounter++,
      title: '📖 Read 10 Pages',
      body: 'Don\'t forget your daily reading!',
      schedule: { on: { hour: readingHour, minute: readingMin }, allowWhileIdle: true },
    });
  }
  
  if (notifications.length > 0) {
    await LocalNotifications.schedule({ notifications });
  }
};

export const scheduleLastCallNotification = async (
  todayProgress: DayProgress,
  settings?: NotificationSettings
) => {
  if (!settings?.enabled || !settings.lastCallEnabled) return;
  
  const [hour, minute] = (settings.lastCallTime || '21:30').split(':').map(Number);
  
  const incompleteTasks = [];
  if (!todayProgress.workout1) incompleteTasks.push('Workout 1');
  if (!todayProgress.workout2) incompleteTasks.push('Workout 2');
  if (!todayProgress.diet) incompleteTasks.push('Diet');
  if (todayProgress.water < 3.78) incompleteTasks.push('Water');
  if (!todayProgress.reading) incompleteTasks.push('Reading');
  if (!todayProgress.photo) incompleteTasks.push('Progress Photo');
  
  if (incompleteTasks.length === 0) return;
  
  const taskList = incompleteTasks.join(', ');
  
  await LocalNotifications.schedule({
    notifications: [{
      id: 99,
      title: '⏰ Final Call!',
      body: `Complete these tasks: ${taskList}`,
      schedule: { on: { hour, minute }, allowWhileIdle: true },
    }]
  });
};

export const scheduleStreakNotification = async (streak: number, settings?: NotificationSettings) => {
  if (!settings?.enabled || streak < 2) return;
  
  await LocalNotifications.schedule({
    notifications: [{
      id: 100,
      title: `🔥 ${streak} Day Streak!`,
      body: 'You\'re on fire! Don\'t break your streak today.',
      schedule: { on: { hour: 9, minute: 0 }, allowWhileIdle: true },
    }]
  });
};

export const sendBadgeUnlockedNotification = async (badgeTitle: string) => {
  await LocalNotifications.schedule({
    notifications: [{
      id: 200 + Math.floor(Math.random() * 1000),
      title: '🏆 Badge Unlocked!',
      body: `Congratulations! You earned: ${badgeTitle}`,
      schedule: { at: new Date(Date.now() + 1000) },
    }]
  });
};

export const cancelAllNotifications = async () => {
  await LocalNotifications.cancel({ notifications: [] });
};

export const checkNotificationPermission = async (): Promise<boolean> => {
  const { display } = await LocalNotifications.checkPermissions();
  return display === 'granted';
};
