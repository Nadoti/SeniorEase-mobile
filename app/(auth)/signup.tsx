import { useAccessibility } from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize } from '@/src/core/styles/tokens';
import { useSignUp } from '@/src/features/auth/model/useSignUp';
import { Button, Card, Heading, Text } from '@/src/shared/ui';
import { useRouter } from 'expo-router';
import { Lock, Mail, User } from 'lucide-react-native';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SignUpScreen() {
  const { theme } = useTheme();
  const { spacing, fontSize } = useAccessibility();
  const {
    name, setName,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    loading, handleSignUp
  } = useSignUp();
  const router = useRouter();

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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.content, { padding: spacing('lg') }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Heading level={1} style={{ fontSize: fontSize('xxl') * 1.2 }}>
              <Text color={theme.primary} weight="bold" style={{ fontSize: fontSize('xxl') * 1.2 }}>S</Text>
              enior
              <Text color={theme.primary} weight="bold" style={{ fontSize: fontSize('xxl') * 1.2 }}>E</Text>
              ase
            </Heading>
            <Heading level={2} style={{ marginTop: spacing('md') }}>
              Criar Conta
            </Heading>
            <Text variant="body" color={theme.textSecondary} align="center" style={{ marginTop: spacing('xs') }}>
              Preencha seus dados para começar.
            </Text>
          </View>

          <Card variant="outlined" style={{ marginTop: spacing('xl') }}>
            <View style={{ marginBottom: spacing('md') }}>
              <View style={styles.labelRow}>
                <User color={theme.primary} size={18} />
                <Text variant="label" style={{ marginLeft: 8 }}>Nome</Text>
              </View>
              <TextInput
                style={inputStyle}
                value={name}
                onChangeText={setName}
                placeholder="Seu nome completo"
                placeholderTextColor={theme.textDisabled}
                autoComplete="name"
                accessible
                accessibilityLabel="Nome"
              />
            </View>

            <View style={{ marginBottom: spacing('md') }}>
              <View style={styles.labelRow}>
                <Mail color={theme.primary} size={18} />
                <Text variant="label" style={{ marginLeft: 8 }}>E-mail</Text>
              </View>
              <TextInput
                style={inputStyle}
                value={email}
                onChangeText={setEmail}
                placeholder="seu@email.com"
                placeholderTextColor={theme.textDisabled}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                accessible
                accessibilityLabel="E-mail"
              />
            </View>

            <View style={{ marginBottom: spacing('md') }}>
              <View style={styles.labelRow}>
                <Lock color={theme.primary} size={18} />
                <Text variant="label" style={{ marginLeft: 8 }}>Senha</Text>
              </View>
              <TextInput
                style={inputStyle}
                value={password}
                onChangeText={setPassword}
                placeholder="Mínimo 4 caracteres"
                placeholderTextColor={theme.textDisabled}
                secureTextEntry
                autoComplete="new-password"
                accessible
                accessibilityLabel="Senha"
              />
            </View>

            <View style={{ marginBottom: spacing('lg') }}>
              <View style={styles.labelRow}>
                <Lock color={theme.primary} size={18} />
                <Text variant="label" style={{ marginLeft: 8 }}>Confirmar Senha</Text>
              </View>
              <TextInput
                style={inputStyle}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Repita a senha"
                placeholderTextColor={theme.textDisabled}
                secureTextEntry
                accessible
                accessibilityLabel="Confirmar senha"
              />
            </View>

            <Button
              title={loading ? 'Criando...' : 'Criar Conta'}
              variant="primary"
              fullWidth
              onPress={handleSignUp}
            />
          </Card>

          <View style={[styles.footer, { marginTop: spacing('xl') }]}>
            <Text variant="body" color={theme.textSecondary}>
              Já tem uma conta?
            </Text>
            <Button
              title="Entrar"
              variant="ghost"
              onPress={() => router.back()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  footer: {
    alignItems: 'center',
  },
});
