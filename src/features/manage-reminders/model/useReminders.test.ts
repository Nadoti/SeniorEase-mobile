import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useReminders } from './useReminders';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
}));

describe('useReminders Hook', () => {
  it('adds a new reminder properly', async () => {
    const { result } = renderHook(() => useReminders());
    await waitFor(() => expect(result.current.isLoaded).toBe(true));

    act(() => {
      result.current.addReminder({
        title: 'Remédio Teste',
        time: '08:00',
        frequency: 'daily',
        enabled: true,
      });
    });

    const active = result.current.activeReminders;
    expect(active.length).toBe(1);
    expect(active[0].title).toBe('Remédio Teste');
  });

  it('toggles a reminder status', async () => {
    const { result } = renderHook(() => useReminders());
    await waitFor(() => expect(result.current.isLoaded).toBe(true));

    act(() => {
      result.current.addReminder({
        title: 'Lembrete de Água',
        time: '12:00',
        frequency: 'weekly',
        enabled: true,
      });
    });

    const reminderId = result.current.reminders[0].id;

    act(() => {
      result.current.toggleReminder(reminderId);
    });

    expect(result.current.reminders[0].enabled).toBe(false);
    expect(result.current.activeReminders.length).toBe(0);
  });

  it('deletes a reminder', async () => {
    const { result } = renderHook(() => useReminders());
    await waitFor(() => expect(result.current.isLoaded).toBe(true));

    act(() => {
      result.current.addReminder({
        title: 'Delete me',
        time: '18:00',
        frequency: 'once',
        enabled: true,
      });
    });

    expect(result.current.reminders.length).toBe(1);
    const reminderId = result.current.reminders[0].id;

    act(() => {
      result.current.deleteReminder(reminderId);
    });

    expect(result.current.reminders.length).toBe(0);
  });
});
