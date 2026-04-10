import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';

interface RadioCardProps {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
}

export function RadioCard({ label, description, selected, onPress, icon }: RadioCardProps) {
  const { theme } = useTheme();
  const { spacing, reinforcedFeedback } = useAccessibility();

  const handlePress = () => {
    if (reinforcedFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      accessible
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: selected ? theme.primaryContainer : theme.surface,
          borderColor: selected ? theme.primary : theme.border,
          padding: spacing('md'),
          opacity: pressed ? 0.85 : 1,
          minHeight: touchableMinSize,
        },
      ]}
    >
      {icon && (
        <View style={{ marginBottom: spacing('xs') }}>
          {icon}
        </View>
      )}
      <Text variant="body" weight={selected ? 'semibold' : 'regular'}>
        {label}
      </Text>
      {description && (
        <Text variant="caption" color={theme.textSecondary} style={{ marginTop: 4 }}>
          {description}
        </Text>
      )}

      { }
      <View style={[styles.radio, { borderColor: selected ? theme.primary : theme.border }]}>
        {selected && <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderRadius: borderRadius.lg,
    position: 'relative',
  },
  radio: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
