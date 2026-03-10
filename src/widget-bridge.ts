/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Preferences } from '@capacitor/preferences';
import { DayProgress } from './types';

export const updateWidgetData = async (progress: DayProgress | null, streak: number = 0) => {
  if (!progress) return;
  
  const completedCount = 
    (progress.workout1 ? 1 : 0) +
    (progress.workout2 ? 1 : 0) +
    (progress.diet ? 1 : 0) +
    (progress.water >= 3.78 ? 1 : 0) +
    (progress.reading ? 1 : 0) +
    (progress.photo ? 1 : 0);
  
  // Save to SharedPreferences for widget access
  await Preferences.set({ key: 'currentDay', value: String(progress.day) });
  await Preferences.set({ key: 'completedTasks', value: String(completedCount) });
  await Preferences.set({ key: 'streak', value: String(streak) });
  await Preferences.set({ key: 'task_0', value: String(progress.workout1 === 1) });
  await Preferences.set({ key: 'task_1', value: String(progress.workout2 === 1) });
  await Preferences.set({ key: 'task_2', value: String(progress.diet === 1) });
  await Preferences.set({ key: 'task_3', value: String(progress.water >= 3.78) });
  await Preferences.set({ key: 'task_4', value: String(progress.reading === 1) });
  await Preferences.set({ key: 'task_5', value: String(progress.photo === 1) });
  
  // Trigger widget update on Android
  if ((window as any).androidBridge?.updateWidget) {
    (window as any).androidBridge.updateWidget();
  }
};
