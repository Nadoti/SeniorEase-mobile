import {
  fontSizeScale,
  spacingScale,
  type FontSizeKey,
  type FontSizeLevel,
  type SpacingKey,
} from '@/src/core/styles/tokens';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ColorFilterMode = 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';
export type FontFamily = 'System' | 'Inter' | 'Roboto' | 'OpenDyslexic';
export type FontWeightLevel = 'light' | 'regular' | 'medium' | 'bold';
export type LineHeightLevel = 'compact' | 'normal' | 'relaxed';
export type LetterSpacingLevel = 'tight' | 'normal' | 'wide';

export const fontWeightValues: Record<FontWeightLevel, string> = {
  light: '300',
  regular: '400',
  medium: '500',
  bold: '700',
};

export const lineHeightMultipliers: Record<LineHeightLevel, number> = {
  compact: 1.2,
  normal: 1.5,
  relaxed: 1.8,
};

export const letterSpacingValues: Record<LetterSpacingLevel, number> = {
  tight: -0.3,
  normal: 0,
  wide: 1.2,
};

export interface AccessibilityPreferences {
  fontSizeLevel: FontSizeLevel;
  fontFamily: FontFamily;
  fontWeightLevel: FontWeightLevel;
  lineHeightLevel: LineHeightLevel;
  letterSpacingLevel: LetterSpacingLevel;
  colorFilter: ColorFilterMode;
  confirmActions: boolean;
  reinforcedFeedback: boolean;
  reducedAnimations: boolean;
}

export interface AccessibilityContextType extends AccessibilityPreferences {
  fontSize: (key: FontSizeKey) => number;
  spacing: (key: SpacingKey) => number;
  setFontSizeLevel: (level: FontSizeLevel) => void;
  setFontFamily: (family: FontFamily) => void;
  setFontWeightLevel: (level: FontWeightLevel) => void;
  setLineHeightLevel: (level: LineHeightLevel) => void;
  setLetterSpacingLevel: (level: LetterSpacingLevel) => void;
  setColorFilter: (filter: ColorFilterMode) => void;
  setConfirmActions: (value: boolean) => void;
  setReinforcedFeedback: (value: boolean) => void;
  setReducedAnimations: (value: boolean) => void;
  resetToDefaults: () => void;
  isLoaded: boolean;
}

const STORAGE_KEY = '@seniorease/accessibility-prefs';

const defaultPrefs: AccessibilityPreferences = {
  fontSizeLevel: 'medium',
  fontFamily: 'System',
  fontWeightLevel: 'regular',
  lineHeightLevel: 'normal',
  letterSpacingLevel: 'normal',
  colorFilter: 'none',
  confirmActions: true,
  reinforcedFeedback: true,
  reducedAnimations: false,
};

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

export function useAccessibility(): AccessibilityContextType {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return ctx;
}

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<AccessibilityPreferences>(defaultPrefs);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored) as Partial<AccessibilityPreferences>;
          setPrefs((prev) => ({ ...prev, ...parsed }));
        }
      } catch (e) {
        console.warn('[AccessibilityProvider] Erro ao carregar preferências:', e);
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)).catch((e) =>
      console.warn('[AccessibilityProvider] Erro ao salvar preferências:', e)
    );
  }, [prefs, isLoaded]);

  const updatePref = useCallback(
    <K extends keyof AccessibilityPreferences>(key: K, value: AccessibilityPreferences[K]) => {
      setPrefs((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const fontSize = useCallback(
    (key: FontSizeKey) => fontSizeScale[prefs.fontSizeLevel][key],
    [prefs.fontSizeLevel]
  );

  const spacing = useCallback(
    (key: SpacingKey) => spacingScale['normal'][key],
    []
  );

  const resetToDefaults = useCallback(() => {
    setPrefs(defaultPrefs);
  }, []);

  const value: AccessibilityContextType = {
    ...prefs,
    fontSize,
    spacing,
    isLoaded,
    setFontSizeLevel: (v) => updatePref('fontSizeLevel', v),
    setFontFamily: (v) => updatePref('fontFamily', v),
    setFontWeightLevel: (v) => updatePref('fontWeightLevel', v),
    setLineHeightLevel: (v) => updatePref('lineHeightLevel', v),
    setLetterSpacingLevel: (v) => updatePref('letterSpacingLevel', v),
    setColorFilter: (v) => updatePref('colorFilter', v),
    setConfirmActions: (v) => updatePref('confirmActions', v),
    setReinforcedFeedback: (v) => updatePref('reinforcedFeedback', v),
    setReducedAnimations: (v) => updatePref('reducedAnimations', v),
    resetToDefaults,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}
