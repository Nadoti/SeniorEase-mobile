import { type Task, type TaskStatus } from '@/src/entities/task/model/types';
import { haptic } from '@/src/shared/lib/haptics';
import { getStoredItem, setStoredItem } from '@/src/shared/lib/storage';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

const STORAGE_KEY = '@seniorease/tasks';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    getStoredItem<Task[]>(STORAGE_KEY, []).then((stored) => {
      setTasks(stored);
      setIsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    setStoredItem(STORAGE_KEY, tasks);
  }, [tasks, isLoaded]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'status' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: generateId(),
      status: 'pending',
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
    haptic.success();
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    haptic.medium();
  }, []);

  const toggleStep = useCallback((taskId: string, stepId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const newSteps = task.steps.map((s) =>
          s.id === stepId ? { ...s, completed: !s.completed } : s
        );
        const allCompleted = newSteps.every((s) => s.completed);

        if (allCompleted && task.status !== 'completed') {
          haptic.success();
          Alert.alert(
            '🎉 Parabéns!',
            `Você concluiu a tarefa "${task.title}"! Excelente trabalho!`,
            [{ text: 'Obrigado!', style: 'default' }]
          );
        } else {
          haptic.selection();
        }

        return {
          ...task,
          steps: newSteps,
          status: allCompleted ? 'completed' as TaskStatus : 'in_progress' as TaskStatus,
          completedAt: allCompleted ? new Date().toISOString() : undefined,
        };
      })
    );
  }, []);

  const pendingTasks = tasks.filter((t) => t.status !== 'completed');
  const completedTasks = tasks.filter((t) => t.status === 'completed');

  return {
    tasks,
    pendingTasks,
    completedTasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    toggleStep,
  };
}
