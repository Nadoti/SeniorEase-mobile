export type ReminderFrequency = 'once' | 'daily' | 'weekly';

export interface Reminder {
  id: string;
  title: string;
  description?: string;
  time: string;
  frequency: ReminderFrequency;
  enabled: boolean;
  createdAt: string;
}

export const frequencyLabels: Record<ReminderFrequency, string> = {
  once: 'Uma vez',
  daily: 'Diário',
  weekly: 'Semanal',
};
