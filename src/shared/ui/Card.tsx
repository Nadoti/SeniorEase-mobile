import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, elevation } from '@/src/core/styles/tokens';
import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  variant?: 'elevated' | 'outlined' | 'filled';
}

export function Card({ variant = 'elevated', style, children, ...rest }: CardProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  const getStyle = () => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: theme.surfaceElevated,
          borderWidth: 0,
          ...elevation.md,
        };
      case 'outlined':
        return {
          backgroundColor: theme.surface,
          borderWidth: 1.5,
          borderColor: theme.border,
        };
      case 'filled':
        return {
          backgroundColor: theme.surface,
          borderWidth: 0,
        };
    }
  };

  return (
    <View
      style={[
        styles.base,
        {
          padding: spacing('md'),
          borderRadius: borderRadius.lg,
        },
        getStyle(),
        style,
      ]}
      accessible
      accessibilityRole="summary"
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
