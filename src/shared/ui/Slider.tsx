import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import * as Haptics from 'expo-haptics';
import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';
import { Text } from './Text';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onValueChange: (value: number) => void;
  valueLabel?: (value: number) => string;
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onValueChange,
  valueLabel,
}: SliderProps) {
  const { theme } = useTheme();
  const { spacing, reinforcedFeedback } = useAccessibility();

  const trackWidth = useSharedValue(0);
  const progress = Math.max(0, Math.min(1, (value - min) / (max - min)));

  const handleLayout = useCallback(
    (e: any) => {
      trackWidth.value = e.nativeEvent.layout.width;
    },
    [trackWidth]
  );

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      'worklet';
    })
    .onEnd(() => {
    });

  const displayValue = valueLabel ? valueLabel(value) : `${value}`;

  const increment = () => {
    const newVal = Math.min(max, value + step);
    if (newVal !== value) {
      if (reinforcedFeedback) Haptics.selectionAsync();
      onValueChange(newVal);
    }
  };

  const decrement = () => {
    const newVal = Math.max(min, value - step);
    if (newVal !== value) {
      if (reinforcedFeedback) Haptics.selectionAsync();
      onValueChange(newVal);
    }
  };

  return (
    <View
      style={[styles.container, { paddingVertical: spacing('sm') }]}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={`${label}: ${displayValue}`}
      accessibilityActions={[
        { name: 'increment', label: 'Aumentar' },
        { name: 'decrement', label: 'Diminuir' },
      ]}
      onAccessibilityAction={(event) => {
        switch (event.nativeEvent.actionName) {
          case 'increment':
            increment();
            break;
          case 'decrement':
            decrement();
            break;
        }
      }}
    >
      <View style={styles.header}>
        <Text variant="body" weight="medium">{label}</Text>
        <View style={[styles.valueBadge, { backgroundColor: theme.primaryContainer }]}>
          <Text variant="label" color={theme.primary}>{displayValue}</Text>
        </View>
      </View>

      <View style={styles.sliderRow}>
        {}
        <View
          style={[styles.stepButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
          onTouchEnd={decrement}
          accessible
          accessibilityRole="button"
          accessibilityLabel={`Diminuir ${label}`}
        >
          <Text variant="title" weight="bold" color={theme.primary}>−</Text>
        </View>

        {}
        <View
          style={[styles.track, { backgroundColor: theme.border }]}
          onLayout={handleLayout}
        >
          <View
            style={[
              styles.fill,
              {
                backgroundColor: theme.primary,
                width: `${progress * 100}%`,
              },
            ]}
          />
          <View
            style={[
              styles.thumb,
              {
                left: `${progress * 100}%`,
                backgroundColor: theme.primary,
                borderColor: theme.surfaceElevated,
              },
            ]}
          />
        </View>

        {}
        <View
          style={[styles.stepButton, { backgroundColor: theme.surface, borderColor: theme.border }]}
          onTouchEnd={increment}
          accessible
          accessibilityRole="button"
          accessibilityLabel={`Aumentar ${label}`}
        >
          <Text variant="title" weight="bold" color={theme.primary}>+</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  valueBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepButton: {
    width: touchableMinSize,
    height: touchableMinSize,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    position: 'relative',
    justifyContent: 'center',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
  thumb: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    marginLeft: -12,
    top: -8,
  },
});
