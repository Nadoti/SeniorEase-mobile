import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, type ViewStyle } from 'react-native';
import { Text } from './Text';

interface IconButtonProps {
  icon: string;
  onPress: () => void;
  accessibilityLabel: string;
  size?: 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  color?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = 'md',
  variant = 'default',
  color,
  disabled = false,
  style,
}: IconButtonProps) {
  const { theme } = useTheme();
  const { reinforcedFeedback } = useAccessibility();

  const buttonSize = size === 'lg' ? 56 : touchableMinSize;

  const handlePress = () => {
    if (reinforcedFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  const getColors = () => {
    switch (variant) {
      case 'filled':
        return { bg: theme.primaryContainer, iconColor: color ?? theme.primary };
      case 'outline':
        return { bg: 'transparent', iconColor: color ?? theme.icon };
      default:
        return { bg: 'transparent', iconColor: color ?? theme.icon };
    }
  };

  const colors = getColors();

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessible
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        {
          width: buttonSize,
          height: buttonSize,
          borderRadius: borderRadius.full,
          backgroundColor: pressed ? theme.primaryContainer : colors.bg,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: theme.border,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <Text variant={size === 'lg' ? 'title' : 'subtitle'} color={colors.iconColor}>
        {icon}
      </Text>
    </Pressable>
  );
}
