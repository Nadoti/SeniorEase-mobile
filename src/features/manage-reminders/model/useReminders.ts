import { type Reminder } from '@/src/entities/reminder/model/types';
import { haptic } from '@/src/shared/lib/haptics';
import { getStoredItem, setStoredItem } from '@/src/shared/lib/storage';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = '@seniorease/reminders';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    getStoredItem<Reminder[]>(STORAGE_KEY, []).then((stored) => {
      setReminders(stored);
      setIsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    setStoredItem(STORAGE_KEY, reminders);
  }, [reminders, isLoaded]);

  const addReminder = useCallback((reminder: Omit<Reminder, 'id' | 'createdAt'>) => {
    const newReminder: Reminder = {
      ...reminder,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setReminders((prev) => [newReminder, ...prev]);
    haptic.success();
    return newReminder;
  }, []);

  const updateReminder = useCallback((id: string, updates: Partial<Reminder>) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  }, []);

  const deleteReminder = useCallback((id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
    haptic.medium();
  }, []);

  const toggleReminder = useCallback((id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
    haptic.selection();
  }, []);

  const activeReminders = reminders.filter((r) => r.enabled);

  return {
    reminders,
    activeReminders,
    isLoaded,
    addReminder,
    updateReminder,
    deleteReminder,
    toggleReminder,
  };
}
