import {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
} from '@expo-google-fonts/roboto';
import { useFonts as useExpoFonts } from 'expo-font';

import type { FontFamily } from '@/src/core/providers/AccessibilityProvider';

export const fontFamilyMap: Record<FontFamily, {
  regular: string;
  medium: string;
  semibold: string;
  bold: string;
}> = {
  System: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
  Inter: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
  Roboto: {
    regular: 'Roboto_400Regular',
    medium: 'Roboto_500Medium',
    semibold: 'Roboto_700Bold',
    bold: 'Roboto_700Bold',
  },
  OpenDyslexic: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
};

export function useCustomFonts() {
  const [fontsLoaded] = useExpoFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  return fontsLoaded;
}
