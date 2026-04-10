import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import React from 'react';
import { View, type ViewProps } from 'react-native';

interface SeparatorProps extends ViewProps {
  spacing?: 'sm' | 'md' | 'lg';
}

export function Separator({ spacing: spacingSize = 'md', style, ...rest }: SeparatorProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: theme.border,
          marginVertical: spacing(spacingSize === 'sm' ? 'xs' : spacingSize === 'md' ? 'sm' : 'md'),
        },
        style,
      ]}
      accessible={false}
      {...rest}
    />
  );
}
