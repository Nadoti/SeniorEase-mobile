import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import {
  borderRadius,
  elevation,
  touchableMinSize,
} from '@/src/core/styles/tokens';
import * as Haptics from 'expo-haptics';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  type PressableProps,
  type ViewStyle,
} from 'react-native';
import { Text } from './Text';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  requireConfirmation?: boolean;
  confirmMessage?: string;
  style?: ViewStyle;
}

export function Button({
  title,
  variant = 'primary',
  size = 'lg',
  loading = false,
  icon,
  fullWidth = false,
  requireConfirmation = false,
  confirmMessage,
  onPress,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const { theme } = useTheme();
  const { spacing, confirmActions, reinforcedFeedback } = useAccessibility();

  const handlePress = useCallback(
    (e: any) => {
      if (loading || disabled) return;

      if (reinforcedFeedback) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      if (requireConfirmation || (confirmActions && variant === 'danger')) {
        Alert.alert(
          'Confirmar ação',
          confirmMessage ?? `Tem certeza que deseja ${title.toLowerCase()}?`,
          [
            { text: 'Cancelar', style: 'cancel' },
            {
              text: 'Confirmar',
              onPress: () => onPress?.(e),
              style: variant === 'danger' ? 'destructive' : 'default',
            },
          ]
        );
        return;
      }

      onPress?.(e);
    },
    [loading, disabled, reinforcedFeedback, requireConfirmation, confirmActions, variant, confirmMessage, title, onPress]
  );

  const getColors = () => {
    switch (variant) {
      case 'primary':
        return { bg: theme.primary, text: '#FFFFFF', border: 'transparent' };
      case 'secondary':
        return { bg: theme.primaryContainer, text: theme.primary, border: 'transparent' };
      case 'outline':
        return { bg: 'transparent', text: theme.primary, border: theme.primary };
      case 'ghost':
        return { bg: 'transparent', text: theme.primary, border: 'transparent' };
      case 'danger':
        return { bg: theme.error, text: '#FFFFFF', border: 'transparent' };
    }
  };

  const colors = getColors();
  const padH = size === 'lg' ? spacing('lg') : spacing('md');
  const padV = size === 'lg' ? spacing('md') : spacing('sm');

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessible
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      accessibilityHint={
        requireConfirmation ? 'Vai pedir confirmação antes de executar' : undefined
      }
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: pressed
            ? variant === 'ghost' || variant === 'outline'
              ? theme.primaryContainer
              : colors.bg
            : colors.bg,
          borderColor: colors.border,
          paddingHorizontal: padH,
          paddingVertical: padV,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          minHeight: touchableMinSize,
          alignSelf: fullWidth ? 'stretch' : 'auto',
          ...elevation.sm,
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={colors.text} size="small" />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text
            variant="label"
            weight="semibold"
            color={colors.text}
            style={icon ? { marginLeft: spacing('xs') } : undefined}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
});
