import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { useReminders } from '@/src/features/manage-reminders/model/useReminders';
import { useTasks } from '@/src/features/manage-tasks/model/useTasks';
import { Button, Card, Heading, Separator, Text } from '@/src/shared/ui';
import { useRouter } from 'expo-router';
import { Lightbulb } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function HomeScreen() {
  const { theme } = useTheme();
  const { spacing } = useAccessibility();
  const { pendingTasks, completedTasks } = useTasks();
  const { activeReminders } = useReminders();
  const router = useRouter();

  const navigate = (path: string) => router.push(path as any);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing('lg') }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ marginBottom: spacing('lg') }}>
          <Heading level={1}>
            {getGreeting()}!
          </Heading>
          <Text variant="body" color={theme.textSecondary} style={{ marginTop: spacing('xs') }}>
            Que bom ter você aqui. Veja o resumo do seu dia.
          </Text>
        </View>

        <View style={[styles.statsGrid, { gap: spacing('sm') }]}>
          <Pressable
            style={{ flex: 1 }}
            onPress={() => navigate('/(tabs)/tasks')}
            accessible
            accessibilityRole="button"
            accessibilityLabel={`${pendingTasks.length} tarefas pendentes. Toque para ver.`}
          >
            <Card variant="filled" style={{ backgroundColor: theme.primaryContainer }}>
              <Text variant="largeTitle" weight="bold" color={theme.primary} align="center">
                {pendingTasks.length}
              </Text>
              <Text variant="label" color={theme.primary} align="center">
                Tarefas{'\n'}pendentes
              </Text>
            </Card>
          </Pressable>

          <Pressable
            style={{ flex: 1 }}
            onPress={() => navigate('/history')}
            accessible
            accessibilityRole="button"
            accessibilityLabel={`${completedTasks.length} tarefas concluídas. Toque para ver histórico.`}
          >
            <Card variant="filled" style={{ backgroundColor: theme.successContainer }}>
              <Text variant="largeTitle" weight="bold" color={theme.success} align="center">
                {completedTasks.length}
              </Text>
              <Text variant="label" color={theme.success} align="center">
                Tarefas{'\n'}concluídas
              </Text>
            </Card>
          </Pressable>

          <Pressable
            style={{ flex: 1 }}
            onPress={() => navigate('/(tabs)/reminders')}
            accessible
            accessibilityRole="button"
            accessibilityLabel={`${activeReminders.length} lembretes ativos. Toque para ver.`}
          >
            <Card variant="filled" style={{ backgroundColor: theme.infoContainer }}>
              <Text variant="largeTitle" weight="bold" color={theme.info} align="center">
                {activeReminders.length}
              </Text>
              <Text variant="label" color={theme.info} align="center">
                Lembretes{'\n'}ativos
              </Text>
            </Card>
          </Pressable>
        </View>

        <Separator spacing="lg" />

        <Heading level={2} style={{ marginBottom: spacing('md') }}>
          Ações Rápidas
        </Heading>

        <View style={{ gap: spacing('sm') }}>
          <Button
            title="Nova Tarefa"
            variant="primary"
            fullWidth
            onPress={() => navigate('/(tabs)/tasks')}
            accessibilityHint="Ir para a tela de criação de tarefas"
          />
          <Button
            title="Novo Lembrete"
            variant="secondary"
            fullWidth
            onPress={() => navigate('/(tabs)/reminders')}
            accessibilityHint="Ir para a tela de criação de lembretes"
          />
          <Button
            title="Personalizar"
            variant="outline"
            fullWidth
            onPress={() => navigate('/(tabs)/settings')}
            accessibilityHint="Ir para as configurações de acessibilidade"
          />
        </View>

        <Separator spacing="lg" />

        <Card variant="outlined">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Lightbulb color={theme.warning} size={20} />
            <Text variant="subtitle" weight="semibold">Dica</Text>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginTop: spacing('xs') }}>
            Você pode ajustar o tamanho das letras e as cores em{' '}
            <Text variant="body" weight="semibold" color={theme.primary}>
              Ajustes
            </Text>
            {' '}para melhorar sua experiência.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
  },
});
