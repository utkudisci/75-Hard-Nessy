/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Preferences } from '@capacitor/preferences';
import { AppSettings } from './types';

const DEFAULT_SETTINGS: AppSettings = {
  notifications: {
    enabled: true,
    workout1Enabled: true,
    workout1Time: '07:00',
    workout2Enabled: true,
    workout2Time: '17:00',
    waterEnabled: true,
    waterReminderInterval: 2,
    readingEnabled: true,
    readingTime: '20:00',
    lastCallEnabled: true,
    lastCallTime: '21:30',
  },
  theme: 'dark',
  soundEnabled: true,
  hapticEnabled: true,
  language: 'tr', // Default to Turkish
};

export const getSettings = async (): Promise<AppSettings> => {
  try {
    const { value } = await Preferences.get({ key: 'app_settings' });
    if (value) {
      const parsed = JSON.parse(value);
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
  return DEFAULT_SETTINGS;
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    await Preferences.set({
      key: 'app_settings',
      value: JSON.stringify(settings),
    });
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const updateNotificationSettings = async (
  updates: Partial<AppSettings['notifications']>
): Promise<void> => {
  const settings = await getSettings();
  settings.notifications = { ...settings.notifications, ...updates };
  await saveSettings(settings);
};
