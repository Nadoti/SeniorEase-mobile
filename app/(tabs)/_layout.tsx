import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { touchableMinSize } from '@/src/core/styles/tokens';
import { Tabs } from 'expo-router';
import { Bell, ClipboardList, Home, Settings } from 'lucide-react-native';

export default function TabLayout() {
  const { theme } = useTheme();
  const { fontSize } = useAccessibility();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.tabBar,
          borderTopColor: theme.tabBarBorder,
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 12,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.icon,
        tabBarLabelStyle: {
          fontSize: fontSize('xs'),
          fontWeight: '600',
        },
        tabBarItemStyle: {
          minHeight: touchableMinSize,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          tabBarAccessibilityLabel: 'Tela Inicial',
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: 'Tarefas',
          tabBarIcon: ({ color, size }) => <ClipboardList color={color} size={size} />,
          tabBarAccessibilityLabel: 'Organizador de Tarefas',
        }}
      />
      <Tabs.Screen
        name="reminders"
        options={{
          title: 'Lembretes',
          tabBarIcon: ({ color, size }) => <Bell color={color} size={size} />,
          tabBarAccessibilityLabel: 'Lembretes',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} />,
          tabBarAccessibilityLabel: 'Configurações e Personalização',
        }}
      />
    </Tabs>
  );
}
