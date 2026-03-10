/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor } from '@capacitor/core';
import { NotificationType } from '@capacitor/haptics';

// Preload audio elements for better performance
const fireAudio = new Audio('/Assets/fire.mp3');
const waterAudio = new Audio('/Assets/water.mp3');

// Simple beep/ding sound using Web Audio API (for task completion)
const createDingSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
  oscillator.frequency.exponentialRampToValueAtTime(1046.5, audioContext.currentTime + 0.1); // C6
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
};

// Haptic feedback using Capacitor Haptics
const triggerHaptic = async (type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error') => {
  if (!Capacitor.isNativePlatform()) return;
  
  try {
    const { Haptics } = await import('@capacitor/haptics');
    
    switch (type) {
      case 'light':
      case 'medium':
      case 'heavy':
        await Haptics.impact({ style: type.toUpperCase() as any });
        break;
      case 'success':
        await Haptics.notification({ type: NotificationType.Success });
        break;
      case 'warning':
        await Haptics.notification({ type: NotificationType.Warning });
        break;
      case 'error':
        await Haptics.notification({ type: NotificationType.Error });
        break;
    }
  } catch (e) {
    // Haptics not available
  }
};

export const playTaskSound = async () => {
  createDingSound();
  await triggerHaptic('light');
};

export const playWaterSound = async () => {
  try {
    waterAudio.currentTime = 0;
    await waterAudio.play();
  } catch (e) {
    console.log('Water sound play failed:', e);
  }
  await triggerHaptic('medium');
};

export const playCompletionSound = async () => {
  try {
    fireAudio.currentTime = 0;
    await fireAudio.play();
  } catch (e) {
    console.log('Fire sound play failed:', e);
  }
  await triggerHaptic('success');
};

export const triggerHapticFeedback = triggerHaptic;
