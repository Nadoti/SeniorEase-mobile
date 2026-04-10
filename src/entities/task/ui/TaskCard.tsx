import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { Badge, Card, Text } from '@/src/shared/ui';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { type Task, priorityLabels, statusLabels } from '../model/types';

interface TaskCardProps {
  task: Task;
  onPress?: () => void;
}

const statusVariant = {
  pending: 'warning' as const,
  in_progress: 'info' as const,
  completed: 'success' as const,
};

const priorityVariant = {
  low: 'neutral' as const,
  medium: 'warning' as const,
  high: 'error' as const,
};

export function TaskCard({ task, onPress }: TaskCardProps) {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();

  const completedSteps = task.steps.filter((s) => s.completed).length;
  const totalSteps = task.steps.length;
  const progress = totalSteps > 0 ? completedSteps / totalSteps : 0;

  return (
    <Pressable
      onPress={onPress}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`Tarefa: ${task.title}. ${statusLabels[task.status]}. ${completedSteps} de ${totalSteps} etapas concluídas.`}
      accessibilityHint="Toque para ver detalhes"
    >
      <Card variant="elevated" style={{ marginBottom: spacing('sm') }}>
        <View style={styles.header}>
          <Text variant="subtitle" weight="semibold" style={{ flex: 1 }}>
            {task.title}
          </Text>
          <Badge label={statusLabels[task.status]} variant={statusVariant[task.status]} />
        </View>

        {task.description ? (
          <Text variant="body" color={theme.textSecondary} style={{ marginTop: spacing('xs') }}>
            {task.description}
          </Text>
        ) : null}

        {totalSteps > 0 && (
          <View style={{ marginTop: spacing('sm') }}>
            <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: task.status === 'completed' ? theme.success : theme.primary,
                    width: `${progress * 100}%`,
                  },
                ]}
              />
            </View>
            <Text variant="caption" color={theme.textSecondary} style={{ marginTop: 4 }}>
              {completedSteps} de {totalSteps} etapas
            </Text>
          </View>
        )}

        <View style={[styles.footer, { marginTop: spacing('xs') }]}>
          <Badge label={priorityLabels[task.priority]} variant={priorityVariant[task.priority]} />
          {task.dueDate && (
            <Text variant="caption" color={theme.textSecondary}>
              📅 {task.dueDate}
            </Text>
          )}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
