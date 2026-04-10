import { useAccessibility, type ColorFilterMode } from '@/src/core/providers/AccessibilityProvider';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const COLOR_FILTERS: Record<ColorFilterMode, string> = {
  none: 'transparent',
  protanopia: 'rgba(150, 120, 50, 0.08)',
  deuteranopia: 'rgba(120, 150, 50, 0.08)',
  tritanopia: 'rgba(50, 120, 150, 0.08)',
  achromatopsia: 'rgba(128, 128, 128, 0.15)',
};

export function ColorFilterOverlay({ children }: { children: React.ReactNode }) {
  const { colorFilter } = useAccessibility();

  const overlayColor = COLOR_FILTERS[colorFilter];

  return (
    <View style={styles.container}>
      {children}
      {overlayColor && (
        <View
          style={[styles.overlay, { backgroundColor: overlayColor }]}
          pointerEvents="none"
          accessible={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
  },
});
