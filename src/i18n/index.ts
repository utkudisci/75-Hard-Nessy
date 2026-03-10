/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback } from 'react';
import { en } from './en';
import { tr } from './tr';
import type { Language } from '../types';

const translations = {
  en,
  tr,
};

export type Translations = typeof en;

export const useTranslation = (language: Language) => {
  const t = useCallback(
    (key: string): string => {
      const keys = key.split('.');
      let value: any = translations[language];
      
      for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
          value = value[k];
        } else {
          // Fallback to English if key not found
          let fallback: any = translations.en;
          for (const fk of keys) {
            if (fallback && typeof fallback === 'object' && fk in fallback) {
              fallback = fallback[fk];
            } else {
              return key; // Return key if not found in fallback
            }
          }
          return typeof fallback === 'string' ? fallback : key;
        }
      }
      
      return typeof value === 'string' ? value : key;
    },
    [language]
  );

  return { t };
};

export { en, tr };
