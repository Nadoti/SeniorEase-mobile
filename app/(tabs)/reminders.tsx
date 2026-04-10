import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import { type ReminderFrequency } from '@/src/entities/reminder/model/types';
import { ReminderCard } from '@/src/entities/reminder/ui/ReminderCard';
import { useReminders } from '@/src/features/manage-reminders/model/useReminders';
import { Button, Card, Heading, RadioCard, Text } from '@/src/shared/ui';
import { Bell, Calendar, CalendarDays, Check, Hash, Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RemindersScreen() {
  const { theme } = useTheme();
  const { spacing, fontSize } = useAccessibility();
  const { reminders, addReminder, toggleReminder, deleteReminder } = useReminders();

  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('08:00');
  const [frequency, setFrequency] = useState<ReminderFrequency>('daily');

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert('Atenção', 'Por favor, digite um título para o lembrete.');
      return;
    }

    addReminder({
      title: title.trim(),
      time,
      frequency,
      enabled: true,
    });

    setTitle('');
    setTime('08:00');
    setFrequency('daily');
    setShowForm(false);

    Alert.alert('Lembrete criado!', 'Seu lembrete foi adicionado com sucesso.');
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
        contentContainerStyle={{ padding: spacing('lg') }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing('xs') }}>
          <Bell color={theme.primary} size={28} style={{ marginRight: spacing('sm') }} />
          <Heading level={1}>Lembretes</Heading>
        </View>
        <Text variant="body" color={theme.textSecondary} style={{ marginBottom: spacing('lg') }}>
          Configure lembretes com linguagem clara e horários fixos.
        </Text>

        <Button
          title="Novo Lembrete"
          variant="primary"
          icon={<Plus color="#fff" size={20} />}
          fullWidth
          onPress={() => setShowForm(!showForm)}
          style={{ marginBottom: spacing('lg') }}
        />

        {showForm && (
          <Card variant="outlined" style={{ marginBottom: spacing('lg') }}>
            <Heading level={3} style={{ marginBottom: spacing('md') }}>
              Criar novo lembrete
            </Heading>

            <Text variant="label" style={{ marginBottom: spacing('xs') }}>
              O que você quer lembrar? *
            </Text>
            <TextInput
              style={inputStyle}
              value={title}
              onChangeText={setTitle}
              placeholder="Ex: Tomar remédio"
              placeholderTextColor={theme.textDisabled}
              accessible
              accessibilityLabel="Título do lembrete"
            />

            <Text variant="label" style={{ marginTop: spacing('md'), marginBottom: spacing('xs') }}>
              Horário
            </Text>
            <TextInput
              style={inputStyle}
              value={time}
              onChangeText={setTime}
              placeholder="08:00"
              placeholderTextColor={theme.textDisabled}
              keyboardType="numbers-and-punctuation"
              accessible
              accessibilityLabel="Horário do lembrete"
              accessibilityHint="Digite no formato hora dois pontos minutos"
            />

            <Text variant="label" style={{ marginTop: spacing('md'), marginBottom: spacing('sm') }}>
              Com que frequência?
            </Text>
            <View style={{ gap: spacing('xs') }}>
              <RadioCard
                label="Uma vez"
                description="Lembrar apenas uma vez"
                selected={frequency === 'once'}
                onPress={() => setFrequency('once')}
                icon={<Hash color={theme.primary} size={24} />}
              />
              <RadioCard
                label="Todo dia"
                description="Lembrar todos os dias"
                selected={frequency === 'daily'}
                onPress={() => setFrequency('daily')}
                icon={<Calendar color={theme.primary} size={24} />}
              />
              <RadioCard
                label="Toda semana"
                description="Lembrar uma vez por semana"
                selected={frequency === 'weekly'}
                onPress={() => setFrequency('weekly')}
                icon={<CalendarDays color={theme.primary} size={24} />}
              />
            </View>

            <View style={[styles.formActions, { marginTop: spacing('md'), gap: spacing('sm') }]}>
              <Button
                title="Cancelar"
                variant="ghost"
                onPress={() => setShowForm(false)}
              />
              <Button
                title="Criar Lembrete"
                icon={<Check color="#fff" size={20} />}
                variant="primary"
                onPress={handleAdd}
              />
            </View>
          </Card>
        )}

        {reminders.length === 0 ? (
          <Card variant="filled" style={{ alignItems: 'center', paddingVertical: spacing('xl') }}>
            <Bell color={theme.icon} size={48} />
            <Text variant="subtitle" align="center" style={{ marginTop: spacing('sm') }}>
              Nenhum lembrete
            </Text>
            <Text variant="body" color={theme.textSecondary} align="center" style={{ marginTop: spacing('xs') }}>
              Crie um lembrete para não esquecer nada importante.
            </Text>
          </Card>
        ) : (
          reminders.map((reminder) => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onToggle={() => toggleReminder(reminder.id)}
              onPress={() => {
                Alert.alert(
                  reminder.title,
                  `Horário: ${reminder.time}\nFrequência: ${reminder.frequency === 'daily' ? 'Todo dia' : reminder.frequency === 'weekly' ? 'Toda semana' : 'Uma vez'}`,
                  [
                    { text: 'Fechar', style: 'cancel' },
                    {
                      text: 'Excluir',
                      style: 'destructive',
                      onPress: () => deleteReminder(reminder.id),
                    },
                  ]
                );
              }}
            />
          ))
        )}
      </ScrollView>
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
