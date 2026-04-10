import {
  fontWeightValues,
  letterSpacingValues,
  lineHeightMultipliers,
  useAccessibility,
} from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { fontWeight, type FontSizeKey } from '@/src/core/styles/tokens';
import { fontFamilyMap } from '@/src/shared/lib/fonts';
import React from 'react';
import { Text as RNText, StyleSheet, type TextProps as RNTextProps } from 'react-native';

export interface TextProps extends RNTextProps {
  variant?: 'body' | 'caption' | 'label' | 'subtitle' | 'title' | 'largeTitle';
  weight?: keyof typeof fontWeight;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

const variantMap: Record<NonNullable<TextProps['variant']>, { sizeKey: FontSizeKey; weight: keyof typeof fontWeight }> = {
  caption: { sizeKey: 'xs', weight: 'regular' },
  label: { sizeKey: 'sm', weight: 'medium' },
  body: { sizeKey: 'base', weight: 'regular' },
  subtitle: { sizeKey: 'md', weight: 'semibold' },
  title: { sizeKey: 'lg', weight: 'bold' },
  largeTitle: { sizeKey: 'xl', weight: 'bold' },
};

const weightToFontMapKey: Record<string, keyof typeof fontFamilyMap['System']> = {
  '300': 'regular',
  '400': 'regular',
  '500': 'medium',
  '600': 'semibold',
  '700': 'bold',
};

export function Text({
  variant = 'body',
  weight: weightOverride,
  color,
  align,
  style,
  children,
  ...rest
}: TextProps) {
  const { theme } = useTheme();
  const {
    fontSize,
    fontFamily: selectedFamily,
    fontWeightLevel,
    lineHeightLevel,
    letterSpacingLevel,
  } = useAccessibility();

  const config = variantMap[variant];
  const flatStyle = StyleSheet.flatten(style || {});
  const size = flatStyle.fontSize ?? fontSize(config.sizeKey);

  const baseWeight = fontWeight[weightOverride ?? config.weight];
  const userWeightNum = parseInt(fontWeightValues[fontWeightLevel], 10);
  const baseWeightNum = parseInt(baseWeight, 10);
  const resolvedWeightNum = Math.min(900, Math.max(100, baseWeightNum + (userWeightNum - 400)));
  const resolvedWeight = String(resolvedWeightNum) as any;

  const lineHeight = size * lineHeightMultipliers[lineHeightLevel];
  const letterSpacing = letterSpacingValues[letterSpacingLevel];

  const fontMapKey = weightToFontMapKey[resolvedWeight] || weightToFontMapKey[baseWeight] || 'regular';
  const resolvedFontFamily = fontFamilyMap[selectedFamily][fontMapKey];
  const isSystem = resolvedFontFamily === 'System';

  return (
    <RNText
      style={[
        {
          fontSize: size,
          fontWeight: isSystem ? resolvedWeight : undefined,
          fontFamily: isSystem ? undefined : resolvedFontFamily,
          lineHeight,
          letterSpacing,
          color: color ?? theme.text,
          textAlign: align,
        },
        style,
      ]}
      accessible
      accessibilityRole="text"
      {...rest}
    >
      {children}
    </RNText>
  );
}
