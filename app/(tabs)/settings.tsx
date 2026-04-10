import {
  useAccessibility,
  type ColorFilterMode,
  type FontFamily,
  type FontWeightLevel,
  type LetterSpacingLevel,
  type LineHeightLevel,
} from '@/src/core/providers/AccessibilityProvider';
import { useTheme } from '@/src/core/providers/ThemeProvider';
import { borderRadius, touchableMinSize, type FontSizeLevel } from '@/src/core/styles/tokens';
import { useProfile } from '@/src/features/customize-experience/model/useProfile';
import {
  Avatar,
  Button,
  Card,
  Heading,
  RadioCard,
  Separator,
  Switch,
  Text
} from '@/src/shared/ui';
import {
  ALargeSmall,
  Bold,
  MoveHorizontal,
  MoveVertical,
  Palette,
  Settings,
  Sun,
  Type,
  User as UserIcon
} from 'lucide-react-native';
import React from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const fontSizeLevels: { key: FontSizeLevel; label: string; description: string }[] = [
  { key: 'small', label: 'Pequeno', description: 'Tamanho padrão' },
  { key: 'medium', label: 'Médio', description: 'Recomendado' },
  { key: 'large', label: 'Grande', description: 'Texto maior' },
  { key: 'extraLarge', label: 'Muito Grande', description: 'Máxima legibilidade' },
];

const fontFamilies: { key: FontFamily; label: string; description: string }[] = [
  { key: 'System', label: 'Sistema', description: 'Fonte padrão do seu celular' },
  { key: 'Inter', label: 'Inter', description: 'Moderna e altamente legível' },
  { key: 'Roboto', label: 'Roboto', description: 'Clara e amigável' },
  { key: 'OpenDyslexic', label: 'OpenDyslexic', description: 'Projetada para facilitar a leitura' },
];

const fontWeightLevels: { key: FontWeightLevel; label: string; description: string }[] = [
  { key: 'light', label: 'Leve', description: 'Traços mais finos' },
  { key: 'regular', label: 'Regular', description: 'Peso padrão' },
  { key: 'medium', label: 'Médio', description: 'Um pouco mais grosso' },
  { key: 'bold', label: 'Negrito', description: 'Traços mais grossos para destaque' },
];

const lineHeightLevels: { key: LineHeightLevel; label: string; description: string }[] = [
  { key: 'compact', label: 'Compacto', description: 'Linhas mais juntas' },
  { key: 'normal', label: 'Normal', description: 'Espaçamento padrão' },
  { key: 'relaxed', label: 'Espaçoso', description: 'Mais espaço entre linhas' },
];

const letterSpacingLevels: { key: LetterSpacingLevel; label: string; description: string }[] = [
  { key: 'tight', label: 'Apertado', description: 'Letras mais juntas' },
  { key: 'normal', label: 'Normal', description: 'Espaçamento padrão' },
  { key: 'wide', label: 'Espaçado', description: 'Mais espaço entre letras' },
];

const colorFilters: { key: ColorFilterMode; label: string; description: string }[] = [
  { key: 'none', label: 'Nenhum', description: 'Cores originais sem filtro' },
  { key: 'protanopia', label: 'Protanopia', description: 'Dificuldade com vermelho' },
  { key: 'deuteranopia', label: 'Deuteranopia', description: 'Dificuldade com verde' },
  { key: 'tritanopia', label: 'Tritanopia', description: 'Dificuldade com azul' },
  { key: 'achromatopsia', label: 'Acromatopsia', description: 'Visão monocromática' },
];

export default function SettingsScreen() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const a11y = useAccessibility();
  const {
    user,
    name,
    setName,
    isEditing,
    setIsEditing,
    handleSaveName,
    cancelEditing,
    signOut
  } = useProfile();

  const inputStyle = {
    backgroundColor: theme.surface,
    borderColor: theme.border,
    borderWidth: 1.5,
    borderRadius: borderRadius.md,
    padding: a11y.spacing('md'),
    fontSize: a11y.fontSize('base'),
    color: theme.text,
    minHeight: touchableMinSize,
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={{ padding: a11y.spacing('lg') }}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.profileHeader, { marginBottom: a11y.spacing('lg') }]}>
          <Avatar name={user?.name || 'U'} size="lg" />
          <View style={{ marginLeft: a11y.spacing('md'), flex: 1 }}>
            <Heading level={1}>{user?.name || 'Usuário'}</Heading>
            <Text variant="body" color={theme.textSecondary}>
              {user?.email}
            </Text>
          </View>
        </View>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <UserIcon color={theme.primary} size={22} />
            <Heading level={3}>Meu Perfil</Heading>
          </View>

          {isEditing ? (
            <View style={{ gap: a11y.spacing('md'), marginTop: a11y.spacing('xs') }}>
              <TextInput
                style={inputStyle}
                value={name}
                onChangeText={setName}
                placeholder="Seu nome"
                placeholderTextColor={theme.textDisabled}
                autoComplete="name"
              />
              <View style={{ flexDirection: 'row', gap: a11y.spacing('sm') }}>
                <Button
                  title="Cancelar"
                  variant="ghost"
                  onPress={cancelEditing}
                  style={{ flex: 1 }}
                />
                <Button
                  title="Salvar"
                  variant="primary"
                  onPress={handleSaveName}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: a11y.spacing('xs') }}>
              <View>
                <Text variant="label" color={theme.textSecondary}>Nome de exibição</Text>
                <Text variant="body" weight="medium">{user?.name}</Text>
              </View>
              <Button
                title="Editar"
                variant="outline"
                onPress={() => setIsEditing(true)}
              />
            </View>
          )}
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <ALargeSmall color={theme.primary} size={22} />
            <Heading level={3}>Tamanho da Fonte</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Escolha o tamanho das letras que é mais confortável para você.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {fontSizeLevels.map((level) => (
              <RadioCard
                key={level.key}
                label={level.label}
                description={level.description}
                selected={a11y.fontSizeLevel === level.key}
                onPress={() => a11y.setFontSizeLevel(level.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <Type color={theme.primary} size={22} />
            <Heading level={3}>Tipo de Letra</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Escolha o tipo de letra que facilita sua leitura.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {fontFamilies.map((font) => (
              <RadioCard
                key={font.key}
                label={font.label}
                description={font.description}
                selected={a11y.fontFamily === font.key}
                onPress={() => a11y.setFontFamily(font.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <Bold color={theme.primary} size={22} />
            <Heading level={3}>Peso da Fonte</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Ajuste a espessura dos traços das letras.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {fontWeightLevels.map((level) => (
              <RadioCard
                key={level.key}
                label={level.label}
                description={level.description}
                selected={a11y.fontWeightLevel === level.key}
                onPress={() => a11y.setFontWeightLevel(level.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <MoveVertical color={theme.primary} size={22} />
            <Heading level={3}>Altura da Linha</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Controle o espaço entre as linhas de texto.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {lineHeightLevels.map((level) => (
              <RadioCard
                key={level.key}
                label={level.label}
                description={level.description}
                selected={a11y.lineHeightLevel === level.key}
                onPress={() => a11y.setLineHeightLevel(level.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <MoveHorizontal color={theme.primary} size={22} />
            <Heading level={3}>Espaçamento de Letras</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Ajuste a distância entre cada letra.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {letterSpacingLevels.map((level) => (
              <RadioCard
                key={level.key}
                label={level.label}
                description={level.description}
                selected={a11y.letterSpacingLevel === level.key}
                onPress={() => a11y.setLetterSpacingLevel(level.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <Palette color={theme.primary} size={22} />
            <Heading level={3}>Filtros de Cor</Heading>
          </View>
          <Text variant="body" color={theme.textSecondary} style={{ marginBottom: a11y.spacing('md') }}>
            Se você tem dificuldade para diferenciar cores, selecione o filtro adequado.
          </Text>
          <View style={{ gap: a11y.spacing('xs') }}>
            {colorFilters.map((filter) => (
              <RadioCard
                key={filter.key}
                label={filter.label}
                description={filter.description}
                selected={a11y.colorFilter === filter.key}
                onPress={() => a11y.setColorFilter(filter.key)}
              />
            ))}
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <Sun color={theme.primary} size={22} />
            <Heading level={3}>Aparência</Heading>
          </View>
          <View style={{ gap: a11y.spacing('xs') }}>
            <RadioCard
              label="Claro"
              description="Fundo branco com texto escuro"
              selected={themeMode === 'light'}
              onPress={() => setThemeMode('light')}
            />
            <RadioCard
              label="Escuro"
              description="Fundo escuro com texto claro"
              selected={themeMode === 'dark'}
              onPress={() => setThemeMode('dark')}
            />
            <RadioCard
              label="Automático"
              description="Segue a configuração do celular"
              selected={themeMode === 'system'}
              onPress={() => setThemeMode('system')}
            />
          </View>
        </Card>

        <Card variant="outlined" style={{ marginBottom: a11y.spacing('md') }}>
          <View style={styles.sectionHeader}>
            <Settings color={theme.primary} size={22} />
            <Heading level={3}>Preferências</Heading>
          </View>

          <Switch
            label="Confirmação extra"
            description="Pedir confirmação antes de ações importantes"
            value={a11y.confirmActions}
            onValueChange={a11y.setConfirmActions}
          />

          <Separator spacing="sm" />

          <Switch
            label="Feedback reforçado"
            description="Vibração e sons ao realizar ações"
            value={a11y.reinforcedFeedback}
            onValueChange={a11y.setReinforcedFeedback}
          />

          <Separator spacing="sm" />

          <Switch
            label="Reduzir animações"
            description="Desativar animações para uma experiência mais simples"
            value={a11y.reducedAnimations}
            onValueChange={a11y.setReducedAnimations}
          />
        </Card>

        <View style={{ gap: a11y.spacing('sm'), marginBottom: a11y.spacing('xl') }}>
          <Button
            title="Restaurar Padrões"
            variant="outline"
            fullWidth
            requireConfirmation
            confirmMessage="Tem certeza? Todas as suas configurações de personalização serão redefinidas para os valores padrão."
            onPress={() => {
              a11y.resetToDefaults();
              setThemeMode('system');
              Alert.alert('Pronto!', 'As configurações foram restauradas ao padrão.');
            }}
          />

          <Button
            title="Sair da Conta"
            variant="ghost"
            fullWidth
            onPress={signOut}
          />
        </View>

        <View style={{ height: a11y.spacing('xxl') }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
});
