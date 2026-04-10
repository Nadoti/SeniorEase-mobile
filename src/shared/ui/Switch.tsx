import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { touchableMinSize } from '@/src/core/styles/tokens';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Switch as RNSwitch, StyleSheet, View } from 'react-native';
import { Text } from './Text';

interface SwitchProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export function Switch({ label, description, value, onValueChange, disabled }: SwitchProps) {
  const { theme } = useTheme();
  const { spacing, reinforcedFeedback } = useAccessibility();

  const handleChange = (newValue: boolean) => {
    if (reinforcedFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onValueChange(newValue);
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingVertical: spacing('sm'),
          minHeight: touchableMinSize,
        },
      ]}
      accessible
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityHint={description}
      accessibilityState={{ checked: value, disabled }}
    >
      <View style={styles.textContainer}>
        <Text variant="body" weight="medium">{label}</Text>
        {description && (
          <Text variant="caption" color={theme.textSecondary}>
            {description}
          </Text>
        )}
      </View>
      <RNSwitch
        value={value}
        onValueChange={handleChange}
        disabled={disabled}
        trackColor={{
          false: theme.border,
          true: theme.primary,
        }}
        thumbColor={value ? '#FFFFFF' : theme.textDisabled}
        ios_backgroundColor={theme.border}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: 16,
  },
});
