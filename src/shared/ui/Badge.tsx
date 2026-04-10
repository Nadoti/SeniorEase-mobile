import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius } from '@/src/core/styles/tokens';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
}

export function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  const getColors = () => {
    switch (variant) {
      case 'success':
        return { bg: theme.successContainer, text: theme.success };
      case 'warning':
        return { bg: theme.warningContainer, text: theme.warning };
      case 'error':
        return { bg: theme.errorContainer, text: theme.error };
      case 'info':
        return { bg: theme.infoContainer, text: theme.info };
      default:
        return { bg: theme.surface, text: theme.textSecondary };
    }
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bg,
          paddingHorizontal: spacing('sm'),
          paddingVertical: spacing('xs'),
        },
      ]}
      accessible
      accessibilityRole="text"
      accessibilityLabel={label}
    >
      <Text variant="caption" weight="semibold" color={colors.text}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
});
