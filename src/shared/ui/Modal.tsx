import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius } from '@/src/core/styles/tokens';
import React from 'react';
import {
  Pressable,
  Modal as RNModal,
  StyleSheet,
  View
} from 'react-native';
import { Heading } from './Heading';
import { IconButton } from './IconButton';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ visible, onClose, title, children }: ModalProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={[styles.overlay, { backgroundColor: theme.overlay }]}
        onPress={onClose}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Fechar modal"
      >
        <Pressable
          style={[
            styles.content,
            {
              backgroundColor: theme.surfaceElevated,
              padding: spacing('lg'),
              margin: spacing('lg'),
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.header}>
            <Heading level={2}>{title}</Heading>
            <IconButton
              icon="✕"
              onPress={onClose}
              accessibilityLabel="Fechar"
              size="md"
            />
          </View>
          <View style={{ marginTop: spacing('md') }}>
            {children}
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 500,
    borderRadius: borderRadius.xl,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
