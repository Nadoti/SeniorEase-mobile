import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { AccessibilityProvider } from '@/src/core/providers/AccessibilityProvider';
import { ThemeProvider, useTheme } from '@/src/core/providers/ThemeProvider';
import { UserProvider, useUser } from '@/src/core/providers/UserProvider';
import { useCustomFonts } from '@/src/shared/lib/fonts';
import { ColorFilterOverlay } from '@/src/shared/ui/ColorFilterOverlay';

function AuthGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoaded } = useUser();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/signin' as any);
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(tabs)' as any);
    }
  }, [isAuthenticated, isLoaded, segments]);

  if (!isLoaded) {
    return null;
  }

  return <>{children}</>;
}

function InnerLayout() {
  const { isDark } = useTheme();

  return (
    <AuthGate>
      <ColorFilterOverlay>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(auth)" />
        </Stack>
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </ColorFilterOverlay>
    </AuthGate>
  );
}

export default function RootLayout() {
  const fontsLoaded = useCustomFonts();

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAFA' }}>
        <ActivityIndicator size="large" color="#1E88E5" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AccessibilityProvider>
        <ThemeProvider>
          <UserProvider>
            <InnerLayout />
          </UserProvider>
        </ThemeProvider>
      </AccessibilityProvider>
    </GestureHandlerRootView>
  );
}
