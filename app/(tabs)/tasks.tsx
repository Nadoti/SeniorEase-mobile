import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import { type Task, type TaskPriority } from '@/src/entities/task/model/types';
import { TaskCard } from '@/src/entities/task/ui/TaskCard';
import { useTasks } from '@/src/features/manage-tasks/model/useTasks';
import { Button, Card, Heading, Modal, Separator, Text } from '@/src/shared/ui';
import { useRouter } from 'expo-router';
import { BookOpen, ClipboardList, Plus, Trash2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TasksScreen() {
  const { theme } = useTheme();
  const { spacing, fontSize } = useAccessibility();
  const { pendingTasks, addTask, toggleStep, deleteTask } = useTasks();
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleAddTask = () => {
    if (!title.trim()) {
      Alert.alert('Atenção', 'Por favor, digite um título para a tarefa.');
      return;
    }

    addTask({
      title: title.trim(),
      description: description.trim(),
      priority: 'medium' as TaskPriority,
      steps: [
        { id: '1', title: 'Começar a atividade', completed: false },
        { id: '2', title: 'Executar as etapas', completed: false },
        { id: '3', title: 'Finalizar e revisar', completed: false },
      ],
    });

    setTitle('');
    setDescription('');
    setShowForm(false);

    Alert.alert('✅ Tarefa criada!', 'Sua tarefa foi adicionada com sucesso.');
  };

  const inputStyle = {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    padding: spacing('md'),
    fontSize: fontSize('base'),
    color: theme.text,
    minHeight: touchableMinSize,
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: spacing('lg'), paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing('xs') }}>
          <ClipboardList color={theme.primary} size={28} style={{ marginRight: spacing('sm') }} />
          <Heading level={1}>Minhas Tarefas</Heading>
        </View>
        <Text variant="body" color={theme.textSecondary} style={{ marginBottom: spacing('lg') }}>
          Organize suas atividades com etapas simples.
        </Text>

        <View style={{ flexDirection: 'row', gap: spacing('sm'), marginBottom: spacing('lg') }}>
          <Button
            title="Nova Tarefa"
            icon={<Plus color="#fff" size={20} />}
            variant="primary"
            onPress={() => setShowForm(!showForm)}
            style={{ flex: 1 }}
          />
          <Button
            title="Histórico"
            icon={<BookOpen color={theme.primary} size={20} />}
            variant="outline"
            onPress={() => router.push('/history')}
          />
        </View>

        {showForm && (
          <Card variant="outlined" style={{ marginBottom: spacing('lg') }}>
            <Heading level={3} style={{ marginBottom: spacing('md') }}>
              Criar nova tarefa
            </Heading>

            <Text variant="label" style={{ marginBottom: spacing('xs') }}>
              Título da tarefa *
            </Text>
            <TextInput
              style={inputStyle}
              value={title}
              onChangeText={setTitle}
              placeholder="Ex: Estudar para a prova"
              placeholderTextColor={theme.textDisabled}
              accessible
              accessibilityLabel="Título da tarefa"
              accessibilityHint="Digite o nome da tarefa"
            />

            <Text variant="label" style={{ marginTop: spacing('md'), marginBottom: spacing('xs') }}>
              Descrição (opcional)
            </Text>
            <TextInput
              style={[inputStyle, { minHeight: 80, textAlignVertical: 'top' }]}
              value={description}
              onChangeText={setDescription}
              placeholder="Descreva o que precisa fazer..."
              placeholderTextColor={theme.textDisabled}
              multiline
              accessible
              accessibilityLabel="Descrição da tarefa"
            />

            <View style={[styles.formActions, { marginTop: spacing('md'), gap: spacing('sm') }]}>
              <Button
                title="Cancelar"
                variant="ghost"
                onPress={() => setShowForm(false)}
              />
              <Button
                title="✅ Criar Tarefa"
                variant="primary"
                onPress={handleAddTask}
              />
            </View>
          </Card>
        )}

        {pendingTasks.length === 0 ? (
          <Card variant="filled" style={{ alignItems: 'center', paddingVertical: spacing('xl') }}>
            <ClipboardList color={theme.icon} size={48} />
            <Text variant="subtitle" align="center" style={{ marginTop: spacing('sm') }}>
              Nenhuma tarefa pendente
            </Text>
            <Text variant="body" color={theme.textSecondary} align="center" style={{ marginTop: spacing('xs') }}>
              Crie sua primeira tarefa tocando no botão acima.
            </Text>
          </Card>
        ) : (
          pendingTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onPress={() => setSelectedTask(task)}
            />
          ))
        )}
      </ScrollView>

      {selectedTask && (
        <Modal
          visible={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          title={selectedTask.title}
        >
          <Text variant="body" color={theme.textSecondary}>
            {selectedTask.description || 'Sem descrição.'}
          </Text>

          <Separator spacing="md" />

          <Heading level={3} style={{ marginBottom: spacing('sm') }}>
            Etapas
          </Heading>

          {selectedTask.steps.map((step, index) => (
            <Button
              key={step.id}
              title={`${step.completed ? '✅' : '⬜'} ${index + 1}. ${step.title}`}
              variant={step.completed ? 'secondary' : 'outline'}
              fullWidth
              style={{ marginBottom: spacing('xs') }}
              onPress={() => {
                toggleStep(selectedTask.id, step.id);
                setSelectedTask((prev) => {
                  if (!prev) return null;
                  const newSteps = prev.steps.map((s) =>
                    s.id === step.id ? { ...s, completed: !s.completed } : s
                  );
                  return { ...prev, steps: newSteps };
                });
              }}
            />
          ))}

          <Separator spacing="md" />

          <Button
            title="Excluir Tarefa"
            icon={<Trash2 color="#fff" size={20} />}
            variant="danger"
            fullWidth
            requireConfirmation
            confirmMessage={`Tem certeza que deseja excluir a tarefa "${selectedTask.title}"? Esta ação não pode ser desfeita.`}
            onPress={() => {
              deleteTask(selectedTask.id);
              setSelectedTask(null);
            }}
          />
        </Modal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
