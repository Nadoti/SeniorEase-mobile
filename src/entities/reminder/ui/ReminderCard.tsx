import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { Badge, Card, Switch, Text } from '@/src/shared/ui';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { type Reminder, frequencyLabels } from '../model/types';

interface ReminderCardProps {
  reminder: Reminder;
  onPress?: () => void;
  onToggle?: (enabled: boolean) => void;
}

export function ReminderCard({ reminder, onPress, onToggle }: ReminderCardProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  return (
    <Pressable
      onPress={onPress}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`Lembrete: ${reminder.title}. ${reminder.time}. ${frequencyLabels[reminder.frequency]}. ${reminder.enabled ? 'Ativo' : 'Desativado'}.`}
      accessibilityHint="Toque para editar"
    >
      <Card variant="elevated" style={{ marginBottom: spacing('sm') }}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text variant="subtitle" weight="semibold">{reminder.title}</Text>
            {reminder.description && (
              <Text variant="body" color={theme.textSecondary} style={{ marginTop: 2 }}>
                {reminder.description}
              </Text>
            )}
          </View>
        </View>

        <View style={[styles.footer, { marginTop: spacing('sm') }]}>
          <View style={styles.info}>
            <Text variant="title" weight="bold" color={theme.primary}>
              🕐 {reminder.time}
            </Text>
            <Badge label={frequencyLabels[reminder.frequency]} variant="info" />
          </View>

          {onToggle && (
            <Switch
              label=""
              value={reminder.enabled}
              onValueChange={onToggle}
            />
          )}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
