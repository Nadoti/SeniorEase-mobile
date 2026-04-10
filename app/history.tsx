import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { TaskCard } from '@/src/entities/task/ui/TaskCard';
import { useTasks } from '@/src/features/manage-tasks/model/useTasks';
import { Button, Card, Heading, Text } from '@/src/shared/ui';
import { useRouter } from 'expo-router';
import { ArrowLeft, BookOpen, Star, Trophy } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();
  const { completedTasks } = useTasks();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing('lg') }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing('md') }}>
          <Button
            title=""
            icon={<ArrowLeft color={theme.text} size={24} />}
            variant="ghost"
            onPress={() => router.back()}
            style={{ paddingHorizontal: spacing('sm'), paddingVertical: spacing('sm'), marginRight: spacing('sm') }}
          />
          <BookOpen color={theme.primary} size={28} style={{ marginRight: spacing('sm') }} />
          <Heading level={1}>Histórico</Heading>
        </View>

        <Text variant="body" color={theme.textSecondary} style={{ marginBottom: spacing('lg') }}>
          Veja tudo que você já realizou. Parabéns pelo seu progresso!
        </Text>

        {completedTasks.length === 0 ? (
          <Card variant="filled" style={{ alignItems: 'center', paddingVertical: spacing('xl') }}>
            <Star color={theme.icon} size={48} />
            <Text variant="subtitle" align="center" style={{ marginTop: spacing('sm') }}>
              Nenhuma atividade concluída ainda
            </Text>
            <Text variant="body" color={theme.textSecondary} align="center" style={{ marginTop: spacing('xs') }}>
              Suas tarefas completadas aparecerão aqui. Continue assim!
            </Text>
          </Card>
        ) : (
          <>
            <Card variant="filled" style={{ backgroundColor: theme.successContainer, marginBottom: spacing('lg') }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: spacing('xs') }}>
                <Trophy color={theme.success} size={24} style={{ marginRight: spacing('xs') }} />
                <Text variant="title" weight="bold" color={theme.success} align="center">
                  {completedTasks.length} {completedTasks.length === 1 ? 'tarefa concluída' : 'tarefas concluídas'}!
                </Text>
              </View>
              <Text variant="body" color={theme.success} align="center">
                Você está indo muito bem! Continue assim.
              </Text>
            </Card>

            {completedTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
});
