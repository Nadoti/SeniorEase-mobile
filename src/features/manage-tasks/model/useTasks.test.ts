import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useTasks } from './useTasks';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('useTasks Hook', () => {
  it('adds a new task properly', async () => {
    const { result } = renderHook(() => useTasks());

    await waitFor(() => expect(result.current.isLoaded).toBe(true));

    act(() => {
      result.current.addTask({
        title: 'Nova Tarefa de Teste',
        description: 'Mock Description',
        priority: 'medium',
        steps: [],
      });
    });

    const tasks = result.current.pendingTasks;
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].title).toBe('Nova Tarefa de Teste');
  });

  it('toggles step completion', async () => {
    const { result } = renderHook(() => useTasks());

    await waitFor(() => expect(result.current.isLoaded).toBe(true));

    act(() => {
      result.current.addTask({
        title: 'Tarefa com Passo',
        description: 'Test',
        priority: 'low',
        steps: [{ id: '1', title: 'Passo 1', completed: false }],
      });
    });

    const taskId = result.current.pendingTasks[0].id;

    act(() => {
      result.current.toggleStep(taskId, '1');
    });

    expect(result.current.completedTasks[0].steps[0].completed).toBe(true);
  });
});
